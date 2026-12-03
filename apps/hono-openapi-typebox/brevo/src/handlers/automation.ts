import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorModelSchema,
  AutomationWorkflowDefinitionSchema,
  AutomationWorkflowEditableSchema,
  AutomationWorkflowMetricsSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const automationHandler = new Hono()
  .get(
    '/automation/catalog',
    describeRoute({
      operationId: 'getAutomationCatalog',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      triggers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            type: Type.Optional(
                              Type.String({
                                description: 'The trigger type, as used in `triggers[].type`',
                              }),
                            ),
                            category: Type.Optional(
                              Type.String({
                                description:
                                  'Category of the type, as accepted by the `category` parameter',
                                examples: ['contacts'],
                              }),
                            ),
                            description: Type.Optional(Type.String()),
                            event_names: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  'custom_event only. The custom events the account already receives; `event_name` must be one of them.',
                              }),
                            ),
                            readiness: Type.Optional(
                              Type.String({
                                description:
                                  'no_event_yet for order_created or cart_updated when eCommerce is active but the account has not received such an event yet; the automation starts with the first one. Absent otherwise.',
                              }),
                            ),
                          }),
                          { description: 'Trigger types this account can use' },
                        ),
                      ),
                      unavailable_triggers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            type: Type.Optional(Type.String({ description: 'The trigger type' })),
                            category: Type.Optional(
                              Type.String({
                                description:
                                  'Category of the type, as accepted by the `category` parameter',
                                examples: ['contacts'],
                              }),
                            ),
                            requires: Type.Optional(
                              Type.String({
                                description: 'What is missing, for example ecommerce_activation',
                              }),
                            ),
                            message: Type.Optional(
                              Type.String({
                                description:
                                  'What must be set up in Brevo before the trigger can be used.',
                              }),
                            ),
                          }),
                          {
                            description:
                              'Triggers this account cannot use yet, with what they need. Always present (empty when none).',
                          },
                        ),
                      ),
                      steps: Type.Optional(
                        Type.Array(
                          Type.Object({
                            type: Type.Optional(
                              Type.String({
                                description: 'The step type, as used in `steps[].type`',
                              }),
                            ),
                            category: Type.Optional(
                              Type.String({
                                description:
                                  'Category of the type, as accepted by the `category` parameter',
                                examples: ['contacts'],
                              }),
                            ),
                            description: Type.Optional(Type.String()),
                            unavailable_fields: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  'Fields of this step that are not enabled for this account and are refused with `not_available`, for example ["auth", "headers"] on call_webhook when webhook authentication is not enabled. Absent when every field is available.',
                              }),
                            ),
                          }),
                          { description: 'Step types this account can use' },
                        ),
                      ),
                    },
                    {
                      description:
                        'The trigger types and step types this account can use, each with its name and a short description.',
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Types available to this account',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            '`category` is not one of the listed values (code `bad_request`, message `unknown category "..."` listing the valid values).',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to read automations: the OAuth token lacks the `automation:read` scope, or the API key is restricted.',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'A lookup the catalog needs is unavailable. Try again later.',
        },
      },
      summary: 'List automation trigger and step types',
      description:
        'Returns the trigger types and step types your account can use in an automation workflow, each with a short description.\n\nOnly the types listed are accepted by `POST /automation/workflows`: a type that is missing is not available for your account (plan or setup). The API supports these triggers: `added_to_lists`, `removed_from_lists`, `order_created`, `cart_updated`, `custom_event`, `contact_match_one_segment`, `anniversary`, `page_visited` and `manual_trigger`; and these steps: `send_email`, `time_delay`, `add_to_list`, `remove_from_list`, `update_contact_attribute`, `call_webhook`, `send_sms`, `delete_contact`, `blocklist_contact`, `start_another_workflow`, `go_to_step` and `percentage_split`. Steps run one after the other; a `percentage_split` divides contacts between paths and a `go_to_step` jumps back to an earlier step. Conditions and other splits (if/else, wait until an event) can only be set in the Brevo automation editor.\n\nA step can list `unavailable_fields`: fields not enabled for your account, refused when sent (for example `auth` and `headers` of `call_webhook` when webhook authentication is not enabled). `order_created` and `cart_updated` need eCommerce enabled for the account: until it is, they are returned in `unavailable_triggers` with a `message` saying what to set up in Brevo.\n\nUse `category` to list one category only, for example `contacts`, `ecommerce` or `messaging`. Each returned type also has its `category`.\n',
      tags: ['Automation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          category: Type.Optional(
            Type.Union([
              Type.Literal('contacts'),
              Type.Literal('messaging'),
              Type.Literal('forms'),
              Type.Literal('ecommerce'),
              Type.Literal('email'),
              Type.Literal('whatsapp'),
              Type.Literal('webhooks'),
              Type.Literal('automations'),
              Type.Literal('conversations'),
              Type.Literal('wallet'),
              Type.Literal('deals'),
              Type.Literal('meetings'),
              Type.Literal('quote'),
              Type.Literal('loyalty'),
              Type.Literal('phone'),
              Type.Literal('website'),
              Type.Literal('payment'),
              Type.Literal('push'),
              Type.Literal('product'),
              Type.Literal('custom'),
              Type.Literal('conditions'),
              Type.Literal('crm'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/catalog/:type/schema',
    describeRoute({
      operationId: 'getAutomationStepSchema',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    title: 'send_email',
                    description:
                      'Sends an email. The template is copied for this automation, so later edits to the source template do not change it.',
                    'x-kind': 'step',
                    type: 'object',
                    properties: {
                      type: { type: 'string', const: 'send_email' },
                      id: { type: 'string', pattern: '^[A-Za-z0-9_-]{1,32}$' },
                      next: { type: ['string', 'null'] },
                      send_email: {
                        type: 'object',
                        properties: {
                          template_id: {
                            type: 'integer',
                            minimum: 1,
                            'x-lookup': '`GET /smtp/templates`',
                          },
                        },
                        required: ['template_id'],
                        additionalProperties: false,
                      },
                    },
                    required: ['type', 'id', 'send_email', 'next'],
                    additionalProperties: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      title: Type.Optional(Type.String({ description: 'The type name' })),
                      description: Type.Optional(
                        Type.String({ description: 'What the trigger or step does' }),
                      ),
                      'x-kind': Type.Optional(
                        Type.Union([Type.Literal('trigger'), Type.Literal('step')], {
                          description: 'trigger or step',
                        }),
                      ),
                      type: Type.Optional(Type.String({ description: 'Always object' })),
                      properties: Type.Optional(
                        Type.Any({
                          description: 'The fields of the trigger or step object, as JSON Schema',
                        }),
                      ),
                      required: Type.Optional(
                        Type.Array(Type.String(), { description: 'Fields that must be sent' }),
                      ),
                      additionalProperties: Type.Optional(
                        Type.Boolean({ description: 'Always false. Unknown fields are refused.' }),
                      ),
                    },
                    {
                      description:
                        'JSON Schema of one trigger object (for `triggers[]`) or one step object (for `steps[]`), with `title` (the type), `description`, `x-kind` (`trigger` or `step`), `properties`, `required` and `additionalProperties: false`. A field with `x-lookup` takes an ID from another resource; the value names that lookup (see the operation description).\n',
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Schema of the type',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to read automations: the OAuth token lacks the `automation:read` scope, or the API key is restricted.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Unknown trigger or step type',
        },
      },
      summary: 'Get the fields of a trigger or step type',
      description:
        'Returns the JSON Schema of one trigger type or step type listed by `GET /automation/catalog`: its fields, which ones are required and their allowed values.\n\nFor a trigger, the fields go next to `type` in the trigger object. For a step, they go in an object named after the step type, for example `{"id": "mail", "type": "send_email", "send_email": {"template_id": 12}, "next": null}`.\n\nA field with `x-lookup` takes an ID from another resource. The value names that lookup: `lists_get_lists` is `GET /contacts/lists`, `segments_get_segments` is `GET /contacts/segments`, `attributes_get_attributes` is `GET /contacts/attributes`, `templates_get_smtp_templates` is `GET /smtp/templates`, `transac_templates_get_sms_templates` is `GET /transactionalSMS/templates`, `senders_get_senders` is `GET /senders` and `automation_list_workflows` is `GET /automation/workflows`.\n',
      tags: ['Automation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ type: Type.String({ pattern: '^[a-z][a-z0-9_]{0,63}$' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/workflows',
    describeRoute({
      operationId: 'listWorkflows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    total_workflows_count: 2,
                    workflows: [
                      { id: 1302, name: 'Welcome series v2', status: 'inactive' },
                      { id: 1271, name: 'Welcome series', status: 'active' },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total_workflows_count: Type.Optional(
                      Type.Integer({
                        description:
                          'Number of automations that match the filters, whatever `limit` and `offset`',
                      }),
                    ),
                    workflows: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.Integer({
                              description:
                                'ID of the automation, for `GET /automation/workflows/{workflowId}` and `PUT /automation/workflows/{workflowId}`',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'Name of the automation, as shown in Brevo',
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({
                              description:
                                'active, pause, or inactive (a draft or a stopped automation)',
                            }),
                          ),
                        }),
                        { description: 'The matching automations, newest first' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The matching automations',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'A query parameter is unknown, given twice, or out of range',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to read automations: the OAuth token lacks the `automation:read` scope, or the API key is restricted.',
        },
      },
      summary: 'List automation workflows',
      description:
        "Returns the account's automation workflows with their ID, name and status, newest first. Filter by part of the name with `name` and by status with `status`. At most `limit` workflows are returned (50 by default); when `total_workflows_count` is larger, page with `offset`.\n",
      tags: ['Automation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('pause'), Type.Literal('inactive')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          triggerTypes: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/workflows',
    describeRoute({
      operationId: 'createWorkflow',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          'ID of the new automation. The draft is listed in Brevo under Automations.',
                      }),
                    ),
                    status: Type.Optional(
                      Type.String({
                        description:
                          'Status of the new automation. Always a draft (inactive) until it is activated.',
                      }),
                    ),
                    warnings: Type.Optional(
                      Type.Array(
                        Type.Object({
                          path: Type.Optional(
                            Type.String({
                              description:
                                'Where the problem is, for example steps[1].send_email.template_id or triggers[0]',
                            }),
                          ),
                          code: Type.Optional(
                            Type.String({
                              description:
                                'template_inactive, template_no_sender, reentry_recommended, event_data_unavailable, list_name_replaced, segment_name_replaced, unicode_needed or us_compliance_off',
                            }),
                          ),
                          message: Type.Optional(
                            Type.String({
                              description: 'What the warning means and how to resolve it',
                            }),
                          ),
                          template_id: Type.Optional(
                            Type.Integer({
                              description: 'The template concerned (template warnings only)',
                            }),
                          ),
                        }),
                        {
                          description:
                            "Problems that do not block the draft but should be resolved before activating it, the same as validate returns, for example an email template that is inactive or has no sender, a recurring trigger without re-entry, or a list name replaced by the account's.",
                        },
                      ),
                    ),
                    definition: Type.Optional(AutomationWorkflowDefinitionSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Draft created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ErrorModelSchema,
                    Type.Object({
                      errors: Type.Optional(
                        Type.Array(
                          Type.Object({
                            path: Type.Optional(Type.String()),
                            code: Type.Optional(Type.String()),
                            message: Type.Optional(Type.String()),
                          }),
                          {
                            description:
                              'Every problem found, each with the JSON `path` in the request (for example steps[2].time_delay.duration), a `code` and a `message`. Nothing was created.',
                          },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description:
            'The workflow is not valid. Nothing was created. Fix every item of `errors` and send the request again.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to create automations: the OAuth token lacks the `automation:write` scope, the user lacks the automation permission, or the API key is restricted.',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'An email template could not be copied for the automation (code `failed_dependency`). Nothing was created.',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'A lookup or a write was unavailable. Nothing was created. Try again later.',
        },
      },
      summary: 'Create an automation workflow',
      description:
        "Creates a whole automation workflow (triggers and steps) as a draft, in one call. The workflow is never activated by this call: activate it with `PUT /automation/workflows/{workflowId}/status`.\n\nGet the available types from `GET /automation/catalog` and the fields of each type from `GET /automation/catalog/{type}/schema`. IDs of lists, segments, attributes, templates and senders come from `GET /contacts/lists`, `GET /contacts/segments`, `GET /contacts/attributes`, `GET /smtp/templates` and `GET /senders`. To check a body without creating anything, send it to `POST /automation/workflows/validate`.\n\nWhen the body is not valid, nothing is created and the 400 lists every problem with its JSON path. Each `send_email` template is copied for the workflow. The response has the new workflow's ID, the same `warnings` as validation (for example `list_name_replaced`, `reentry_recommended` or `event_data_unavailable`), and its `definition` as `GET /automation/workflows/{workflowId}` returns it.\n",
      tags: ['Automation'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            maxLength: 255,
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            examples: ['Welcome series'],
          }),
          description: Type.Optional(
            Type.String({
              description: 'Optional internal description of the automation',
              examples: ['Welcomes new newsletter subscribers'],
            }),
          ),
          reentry: Type.Optional(
            Type.Object(
              {
                allowed: Type.Optional(
                  Type.Boolean({
                    description:
                      'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
                  }),
                ),
                delay: Type.Optional(
                  Type.String({
                    description:
                      'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
                  }),
                ),
              },
              {
                description:
                  'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
              },
            ),
          ),
          triggers: Type.Array(
            Type.Object(
              {
                type: Type.Union(
                  [
                    Type.Literal('added_to_lists'),
                    Type.Literal('order_created'),
                    Type.Literal('cart_updated'),
                    Type.Literal('custom_event'),
                    Type.Literal('contact_match_one_segment'),
                    Type.Literal('anniversary'),
                    Type.Literal('page_visited'),
                    Type.Literal('removed_from_lists'),
                    Type.Literal('manual_trigger'),
                  ],
                  { description: 'Trigger type, as listed by `GET /automation/catalog`' },
                ),
                lists: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({ minimum: 1, description: 'List ID' }),
                      name: Type.String({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                    }),
                    {
                      description:
                        'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                    },
                  ),
                ),
                event_name: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                  }),
                ),
                segment: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Integer({ minimum: 1, description: 'Segment ID' }),
                      name: Type.String({ description: 'Segment name' }),
                    },
                    {
                      description:
                        'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                    },
                  ),
                ),
                schedule: Type.Optional(
                  Type.Any({
                    description:
                      'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                  }),
                ),
                attribute: Type.Optional(
                  Type.String({
                    description:
                      "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                  }),
                ),
                when: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('same_day'),
                      Type.Literal('before_the_date'),
                      Type.Literal('after_the_date'),
                    ],
                    {
                      description:
                        'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                    },
                  ),
                ),
                offset: Type.Optional(
                  Type.Object(
                    {
                      duration: Type.Integer({
                        minimum: 1,
                        description: 'How many units before or after the date',
                      }),
                      unit: Type.Union(
                        [Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
                        { description: 'Unit of duration' },
                      ),
                    },
                    {
                      description:
                        'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 1,
              maxItems: 3,
              description:
                'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
            },
          ),
          steps: Type.Array(
            Type.Object(
              {
                id: Type.String({
                  pattern: '^[A-Za-z0-9_-]{1,32}$',
                  description:
                    'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs.',
                  examples: ['mail'],
                }),
                type: Type.Union(
                  [
                    Type.Literal('send_email'),
                    Type.Literal('time_delay'),
                    Type.Literal('add_to_list'),
                    Type.Literal('remove_from_list'),
                    Type.Literal('update_contact_attribute'),
                    Type.Literal('call_webhook'),
                    Type.Literal('send_sms'),
                    Type.Literal('delete_contact'),
                    Type.Literal('blocklist_contact'),
                    Type.Literal('start_another_workflow'),
                    Type.Literal('go_to_step'),
                    Type.Literal('percentage_split'),
                  ],
                  { description: 'Step type, as listed by `GET /automation/catalog`' },
                ),
                next: Type.Union([
                  Type.String({
                    description:
                      'The id of the step that runs after this one, or null for the last step. Always send it.',
                  }),
                  Type.Null(),
                ]),
                send_email: Type.Optional(
                  Type.Any({
                    description:
                      'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                  }),
                ),
                time_delay: Type.Optional(
                  Type.Any({
                    description:
                      'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                  }),
                ),
                add_to_list: Type.Optional(
                  Type.Any({
                    description:
                      'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                remove_from_list: Type.Optional(
                  Type.Any({
                    description:
                      'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                update_contact_attribute: Type.Optional(
                  Type.Any({
                    description:
                      'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                  }),
                ),
                call_webhook: Type.Optional(
                  Type.Any({
                    description:
                      'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                  }),
                ),
                send_sms: Type.Optional(
                  Type.Any({
                    description:
                      'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                  }),
                ),
                delete_contact: Type.Optional(
                  Type.Any({
                    description:
                      'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                  }),
                ),
                blocklist_contact: Type.Optional(
                  Type.Any({
                    description:
                      'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                  }),
                ),
                start_another_workflow: Type.Optional(
                  Type.Any({
                    description:
                      'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                  }),
                ),
                go_to_step: Type.Optional(
                  Type.Any({
                    description:
                      'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                  }),
                ),
                percentage_split: Type.Optional(
                  Type.Any({
                    description:
                      'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 1,
              maxItems: 50,
              description:
                'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/workflows/validate',
    describeRoute({
      operationId: 'validateWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    valid: false,
                    errors: [
                      {
                        path: 'steps[1].time_delay.duration',
                        code: 'invalid_value',
                        message:
                          'duration "2 days" is not an ISO 8601 duration such as P2D, PT2H30M, P1M or P2W',
                      },
                    ],
                    warnings: [],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    valid: Type.Optional(
                      Type.Boolean({
                        description:
                          'True when `POST /automation/workflows` would accept this body',
                      }),
                    ),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          path: Type.Optional(Type.String()),
                          code: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                        {
                          description:
                            'Every problem found, each with the JSON `path` in the request (for example steps[2].time_delay.duration), a `code` (required, invalid_value, invalid_graph, unknown_field (a key the request does not have; `version` or `confirm_contact_exit` without `workflow_id` means an update body: validate it with `workflow_id`), unknown_step, unsupported_type, restricted_by_plan, not_available, event_not_found, template_not_found; with `workflow_id` also version_required, version_conflict, unsupported_workflow, unknown_step_id, unknown_trigger_id, unsupported_setting and contacts_would_exit) and a `message`. Empty when valid.\n',
                        },
                      ),
                    ),
                    warnings: Type.Optional(
                      Type.Array(
                        Type.Object({
                          path: Type.Optional(Type.String()),
                          code: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                          template_id: Type.Optional(Type.Integer()),
                        }),
                        {
                          description:
                            "Problems that do not block the draft but should be resolved before activating it, each with `path`, `code` and `message`: template_inactive and template_no_sender (with `template_id`; a template made with `POST /smtp/templates` sends from the sender of its `senderId`, so pass an active sender from `GET /senders` when you make one), reentry_recommended (path triggers[i]) for an order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger when `reentry` is not allowed, because each contact will then run the workflow at most once, ever; list_name_replaced and segment_name_replaced (a list or segment name differs from the account's; the account's name is stored); unicode_needed (SMS content with characters outside the GSM 7-bit alphabet and unicode false); us_compliance_off (organisation_prefix or unsubscribe_instructions sent with manage_us_compliance false; they are not stored); event_data_unavailable (a call_webhook include_event_data, or SMS content with `{{ params.* }}` and no event_data, when not every trigger is an event: the event variables stay empty).\n",
                        },
                      ),
                    ),
                    definition: Type.Optional(AutomationWorkflowDefinitionSchema),
                    changes: Type.Optional(
                      Type.Any({
                        description:
                          'With `workflow_id` only. What the edit would do, as `PUT /automation/workflows/{workflowId}` returns it (workflow name_changed, description_changed and reentry_changed; triggers and steps kept, changed, added, replaced, removed, moved, where moved is a subset of kept; templates copied and kept)',
                      }),
                    ),
                    impact: Type.Optional(
                      Type.Any({
                        description:
                          'With `workflow_id` only. `{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts waiting on steps the edit removes from an active or paused automation; they would leave it',
                      }),
                    ),
                    current_version: Type.Optional(
                      Type.String({
                        description:
                          "With `workflow_id`, always (valid or not). The automation's stored version, the one to send as `version` to `PUT /automation/workflows/{workflowId}`; when it differs from the `version` you sent, the answer has a version_conflict error.",
                      }),
                    ),
                    unsupported: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'With `workflow_id`, on an unsupported_workflow error only. The parts the public API cannot express, each `{kind (trigger, step, condition or workflow, as for more than 3 entry triggers), id, type, reason}`; the automation can only be edited in the Brevo editor.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Validation result. A 200 does not mean valid; read `valid`.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The body is not JSON (malformed, empty or truncated) or has data after the JSON value; a `next` is not a whole number, a text label or null, or an id or `next` is above 2147483647; or `workflow_id` is not a positive integer. Unknown fields and values of the wrong JSON type are not a 400: they come back as `unknown_field` and `invalid_value` errors of a 200 with `valid: false`.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to create automations: the OAuth token lacks the `automation:write` scope, the user lacks the automation permission, or the API key is restricted.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No automation with this `workflow_id` in the account',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'A lookup the validation needs is unavailable. Try again later.',
        },
      },
      summary: 'Validate an automation workflow',
      description:
        'Checks a whole automation workflow, the same body as `POST /automation/workflows`, against your account, without creating or changing anything. A 200 does not mean the workflow is valid: read `valid`. Unknown fields and values of the wrong JSON type are reported there too, as `unknown_field` and `invalid_value` errors.\n\nThe response lists every problem with its JSON path and a `code`: a wrong or missing field, an unknown template, list, segment, attribute or custom event (`template_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `event_not_found`), a type your plan does not include (`restricted_by_plan`), a field not enabled for your account (`not_available`), steps that do not form valid paths (`invalid_graph`), or a `start_another_workflow` target that does not exist (`workflow_not_found`, `workflow_step_not_found`). It also lists warnings that do not block, each with a `message`, for example `reentry_recommended` (a recurring trigger without `reentry` allowed runs each contact through the workflow at most once), `destination_inactive` (a `start_another_workflow` target that is not active), `loop_without_delay` (a `go_to_step` loop with no `time_delay`), `list_name_replaced`, `segment_name_replaced`, `unicode_needed`, `us_compliance_off` and `event_data_unavailable`.\n\nWith `workflow_id`, the body is checked as an edit of that workflow, exactly as `PUT /automation/workflows/{workflowId}` would apply it: send `version` and the integer IDs of the triggers and steps the edit keeps. A label written as a whole number, such as "3", is not a label: it is the id 3, so it names the existing trigger or step 3 (refused with `unknown_trigger_id` or `unknown_step_id` when there is none). Give new triggers and steps labels that contain a letter. The response then adds `changes`, `impact` (contacts waiting on steps the edit removes) and `current_version`, and a refusal of the edit (`version_conflict`, `unsupported_workflow`, `contacts_would_exit`) is returned as an error of a `valid: false` response. Without `workflow_id`, `version` and `confirm_contact_exit` are refused.\n',
      tags: ['Automation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workflow_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            maxLength: 255,
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            examples: ['Welcome series'],
          }),
          description: Type.Optional(
            Type.String({
              description: 'Optional internal description of the automation',
              examples: ['Welcomes new newsletter subscribers'],
            }),
          ),
          reentry: Type.Optional(
            Type.Object(
              {
                allowed: Type.Optional(
                  Type.Boolean({
                    description:
                      'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
                  }),
                ),
                delay: Type.Optional(
                  Type.String({
                    description:
                      'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
                  }),
                ),
              },
              {
                description:
                  'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
              },
            ),
          ),
          triggers: Type.Array(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union([Type.Integer(), Type.String()], {
                    description:
                      'Only with `workflow_id` (a dry run of an edit). The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. With `workflow_id`, a label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
                    examples: [1],
                  }),
                ),
                type: Type.Union(
                  [
                    Type.Literal('added_to_lists'),
                    Type.Literal('order_created'),
                    Type.Literal('cart_updated'),
                    Type.Literal('custom_event'),
                    Type.Literal('contact_match_one_segment'),
                    Type.Literal('anniversary'),
                    Type.Literal('page_visited'),
                    Type.Literal('removed_from_lists'),
                    Type.Literal('manual_trigger'),
                  ],
                  { description: 'Trigger type, as listed by `GET /automation/catalog`' },
                ),
                lists: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({ minimum: 1, description: 'List ID' }),
                      name: Type.String({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                    }),
                    {
                      description:
                        'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                    },
                  ),
                ),
                event_name: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                  }),
                ),
                segment: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Integer({ minimum: 1, description: 'Segment ID' }),
                      name: Type.String({ description: 'Segment name' }),
                    },
                    {
                      description:
                        'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                    },
                  ),
                ),
                schedule: Type.Optional(
                  Type.Any({
                    description:
                      'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                  }),
                ),
                attribute: Type.Optional(
                  Type.String({
                    description:
                      "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                  }),
                ),
                when: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('same_day'),
                      Type.Literal('before_the_date'),
                      Type.Literal('after_the_date'),
                    ],
                    {
                      description:
                        'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                    },
                  ),
                ),
                offset: Type.Optional(
                  Type.Object(
                    {
                      duration: Type.Integer({
                        minimum: 1,
                        description: 'How many units before or after the date',
                      }),
                      unit: Type.Union(
                        [Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
                        { description: 'Unit of duration' },
                      ),
                    },
                    {
                      description:
                        'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 1,
              maxItems: 3,
              description:
                'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
            },
          ),
          steps: Type.Array(
            Type.Object(
              {
                id: Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs. With `workflow_id` (a dry run of an edit), the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label adds a new step. With `workflow_id`, a label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3 of `workflow_id`, or is refused with `unknown_step_id` when the workflow has no step 3.',
                  examples: ['mail'],
                }),
                type: Type.Union(
                  [
                    Type.Literal('send_email'),
                    Type.Literal('time_delay'),
                    Type.Literal('add_to_list'),
                    Type.Literal('remove_from_list'),
                    Type.Literal('update_contact_attribute'),
                    Type.Literal('call_webhook'),
                    Type.Literal('send_sms'),
                    Type.Literal('delete_contact'),
                    Type.Literal('blocklist_contact'),
                    Type.Literal('start_another_workflow'),
                    Type.Literal('go_to_step'),
                    Type.Literal('percentage_split'),
                  ],
                  { description: 'Step type, as listed by `GET /automation/catalog`' },
                ),
                next: Type.Union(
                  [
                    Type.Union([Type.Integer(), Type.Null()]),
                    Type.Union([Type.String(), Type.Null()]),
                  ],
                  {
                    description:
                      'The id or label of the step that runs after this one, or null for the last step. Always send it. With `workflow_id`, an integer refers to an existing step.',
                  },
                ),
                send_email: Type.Optional(
                  Type.Any({
                    description:
                      'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                  }),
                ),
                time_delay: Type.Optional(
                  Type.Any({
                    description:
                      'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                  }),
                ),
                add_to_list: Type.Optional(
                  Type.Any({
                    description:
                      'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                remove_from_list: Type.Optional(
                  Type.Any({
                    description:
                      'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                update_contact_attribute: Type.Optional(
                  Type.Any({
                    description:
                      'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                  }),
                ),
                call_webhook: Type.Optional(
                  Type.Any({
                    description:
                      'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                  }),
                ),
                send_sms: Type.Optional(
                  Type.Any({
                    description:
                      'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                  }),
                ),
                delete_contact: Type.Optional(
                  Type.Any({
                    description:
                      'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                  }),
                ),
                blocklist_contact: Type.Optional(
                  Type.Any({
                    description:
                      'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                  }),
                ),
                start_another_workflow: Type.Optional(
                  Type.Any({
                    description:
                      'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                  }),
                ),
                go_to_step: Type.Optional(
                  Type.Any({
                    description:
                      'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                  }),
                ),
                percentage_split: Type.Optional(
                  Type.Any({
                    description:
                      'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 1,
              maxItems: 50,
              description:
                'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
            },
          ),
          version: Type.Optional(
            Type.String({
              description:
                'Only with `workflow_id`, and then required. The `version` that `GET /automation/workflows/{workflowId}` returned. Refused without `workflow_id`.',
            }),
          ),
          confirm_contact_exit: Type.Optional(
            Type.Boolean({
              description:
                'Only with `workflow_id`. True to accept that the contacts waiting on the removed steps leave the automation. Refused without `workflow_id`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/workflows/:workflowId',
    describeRoute({
      operationId: 'getWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    AutomationWorkflowDefinitionSchema,
                    AutomationWorkflowEditableSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'The workflow; with `format=request`, as an editable body',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to read automations: the OAuth token lacks the `automation:read` scope, or the API key is restricted.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No automation with this ID in the account',
        },
      },
      summary: 'Get an automation workflow',
      description:
        "Returns how an automation workflow is built: its name, status, `editor_url` (the link that opens it in the Brevo automation editor), re-entry, and its triggers and steps in order, with their settings under the same names as `POST /automation/workflows` takes. It also returns `version`, which `PUT /automation/workflows/{workflowId}` needs.\n\nStep IDs are the ones Brevo assigned, not the labels sent at creation. Secrets are never returned: webhook `auth` and `headers` are left out, and a webhook `url` reads back as its origin only (`https://host`), because its path and query can hold a secret. Settings that are not stored are left out, and a trigger with `incomplete: true` (a custom event with no event picked, or a list trigger with no list) starts nothing. A `go_to_step` reads back with `next: null` and `go_to_step.step`; a `start_another_workflow` with the target's `workflow_name` and `step_name`; a `percentage_split` as `split.variants` and as `percentage_split`. Each email step's `message` has the `template_name` and `subject` of the email it sends.\n\nTo edit a workflow, call this with `format=request`: `request` is the body to edit and send to `PUT /automation/workflows/{workflowId}`, with the integer IDs of the existing triggers and steps.\n\nThe read view also returns steps set in the Brevo editor that the API cannot create, such as conditions and WhatsApp messages; their `type` is listed in the schema.\n",
      tags: ['Automation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workflowId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ format: Type.Optional(Type.Literal('request')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/workflows/:workflowId',
    describeRoute({
      operationId: 'updateWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer({ description: 'ID of the automation' })),
                    status: Type.Optional(
                      Type.String({
                        description: 'Status of the automation, unchanged by the edit',
                      }),
                    ),
                    version: Type.Optional(
                      Type.String({
                        description:
                          'The new version, the one `GET /automation/workflows/{workflowId}` now returns; send it with the next edit',
                      }),
                    ),
                    warnings: Type.Optional(
                      Type.Array(
                        Type.Object({
                          path: Type.Optional(Type.String()),
                          code: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                          template_id: Type.Optional(Type.Integer()),
                        }),
                        {
                          description:
                            'Problems that do not block, each with `path`, `code`, `message` and, for template warnings, `template_id`. The codes of validation with `workflow_id`, plus: `template_already_copied` (a step kept its copy of a template, so later edits of the source are not used); `contacts_may_exit` (steps of an active or paused workflow were removed, returned even when no contact was waiting on them); `restricted_by_plan`, `not_available`, `event_not_found`, `list_not_found`, `segment_not_found`, `attribute_not_found`, `workflow_not_found` and `workflow_step_not_found` on a trigger or step the edit kept unchanged (create would refuse them); and `propagation_incomplete` (the change is saved but may take up to an hour to reach running contacts; sending the same edit again repairs it).',
                        },
                      ),
                    ),
                    changes: Type.Optional(
                      Type.Any({
                        description:
                          'What the edit did: `workflow` `{"name_changed", "description_changed", "reentry_changed"}`; `triggers` and `steps` each `{"kept", "changed", "added" [{ref, id, type}], "replaced" [{old_id, old_type, id, type}], "removed", "moved"}` (`moved` is a subset of `kept`: kept nodes now at another place in the chain); and `templates` `{"copied" [{step_id, source_template_id, template_id}], "kept" [{step_id, template_id}]}`',
                      }),
                    ),
                    impact: Type.Optional(
                      Type.Any({
                        description:
                          '`{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`: the contacts that were waiting on removed steps of an active or paused automation',
                      }),
                    ),
                    definition: Type.Optional(AutomationWorkflowDefinitionSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Automation updated',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ErrorModelSchema,
                    Type.Object({
                      errors: Type.Optional(
                        Type.Array(
                          Type.Object({
                            path: Type.Optional(Type.String()),
                            code: Type.Optional(Type.String()),
                            message: Type.Optional(Type.String()),
                          }),
                          {
                            description:
                              'Every problem found, each with the JSON `path` in the request, a `code` (the validate codes including unknown_field, plus version_required, unknown_step_id, unknown_trigger_id and unsupported_setting) and a `message`. Nothing was changed.',
                          },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description:
            'The edit is not valid. Nothing was changed. Fix every item of `errors` and send the request again.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to edit automations: the OAuth token lacks the `automation:write` scope, the user lacks the automation permission, or the API key is restricted.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No automation with this ID in the account',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ErrorModelSchema,
                    Type.Object({
                      current_version: Type.Optional(
                        Type.String({
                          description: "version_conflict only. The automation's current version.",
                        }),
                      ),
                      unsupported: Type.Optional(
                        Type.Array(Type.Any(), {
                          description:
                            'unsupported_workflow only. The parts the public API cannot express, each `{kind (trigger, step or workflow), id, type, reason}`.',
                        }),
                      ),
                      impact: Type.Optional(
                        Type.Any({
                          description:
                            'contacts_would_exit only. `{"waiting_contacts", "steps": [{id, type, waiting_contacts}]}`',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description:
            'Nothing was changed. `version_conflict`: the automation changed since it was read; read it again with `GET /automation/workflows/{workflowId}` format request and redo the edit on it. `unsupported_workflow`: it has parts the API cannot express; it can only be edited in the Brevo automation editor. `contacts_would_exit`: contacts wait on steps the edit removes; resend with `confirm_contact_exit: true` to accept that they leave the automation.',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'An email template could not be copied for the automation (code `failed_dependency`). Nothing was changed.',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'A lookup or a write was unavailable. Try again later.',
        },
      },
      summary: 'Update an automation workflow',
      description:
        'Replaces the definition of an existing automation workflow (a draft, an active or a paused one): its name, description, re-entry, triggers and steps. A `description` or `reentry` left out is removed. The status does not change: use `PUT /automation/workflows/{workflowId}/status` for that.\n\nStart from `GET /automation/workflows/{workflowId}?format=request`: its `request` is this body, with the `version` to send. The integer `id` of an existing trigger or step keeps it, and contacts waiting on a kept step stay on it; a text label, such as `reminder`, adds a new one; a stored trigger or step the body leaves out is removed. A label written as a whole number, such as "3", is not a label: it is the id 3, so it names the existing trigger or step 3 (refused with `unknown_trigger_id` or `unknown_step_id` when there is none). Give new triggers and steps labels that contain a letter. IDs are never reused, and a step whose type changes is replaced by a new step. A `send_email` step sent with the `template_id` it already uses keeps its copy of the template. A `call_webhook` step keeps its stored URL, auth and headers only when its `url` is sent back exactly as read (the origin); changing the URL of a webhook that has stored auth or headers without sending them again is refused with `unsupported_setting`.\n\nTo see what an edit would do without writing it, send the same body to `POST /automation/workflows/validate?workflow_id={workflowId}`.\n\nRefusals, with nothing changed: 409 `version_conflict` (the workflow changed since it was read: read it again and redo the edit), 409 `unsupported_workflow` (it has conditions or other parts the API cannot express, listed in `unsupported`: edit it in the Brevo automation editor), 409 `contacts_would_exit` (contacts wait on steps the edit removes from an active or paused workflow: send `confirm_contact_exit: true` to accept), and 400 with every problem and its path (`unknown_step_id`: an integer ID that is not a step of this workflow).\n',
      tags: ['Automation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workflowId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            maxLength: 255,
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            examples: ['Welcome series'],
          }),
          description: Type.Optional(
            Type.String({
              description:
                'Optional internal description of the automation. The edit is a full replace, so leaving it out removes the stored description; `GET /automation/workflows/{workflowId}` with `format` request includes it in `request` when the automation has one, so keep it to keep it.',
              examples: ['Welcomes new newsletter subscribers'],
            }),
          ),
          reentry: Type.Optional(
            Type.Object(
              {
                allowed: Type.Optional(
                  Type.Boolean({
                    description:
                      'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
                  }),
                ),
                delay: Type.Optional(
                  Type.String({
                    description:
                      'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
                  }),
                ),
              },
              {
                description:
                  'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
              },
            ),
          ),
          triggers: Type.Array(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union([Type.Integer(), Type.String()], {
                    description:
                      'Optional. The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. A label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
                    examples: [1],
                  }),
                ),
                type: Type.Union(
                  [
                    Type.Literal('added_to_lists'),
                    Type.Literal('order_created'),
                    Type.Literal('cart_updated'),
                    Type.Literal('custom_event'),
                    Type.Literal('contact_match_one_segment'),
                    Type.Literal('anniversary'),
                    Type.Literal('page_visited'),
                    Type.Literal('removed_from_lists'),
                    Type.Literal('manual_trigger'),
                  ],
                  { description: 'Trigger type, as listed by `GET /automation/catalog`' },
                ),
                lists: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({ minimum: 1, description: 'List ID' }),
                      name: Type.String({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                    }),
                    {
                      description:
                        'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                    },
                  ),
                ),
                event_name: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description:
                      'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                  }),
                ),
                segment: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Integer({ minimum: 1, description: 'Segment ID' }),
                      name: Type.String({ description: 'Segment name' }),
                    },
                    {
                      description:
                        'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                    },
                  ),
                ),
                schedule: Type.Optional(
                  Type.Any({
                    description:
                      'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                  }),
                ),
                attribute: Type.Optional(
                  Type.String({
                    description:
                      "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                  }),
                ),
                when: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('same_day'),
                      Type.Literal('before_the_date'),
                      Type.Literal('after_the_date'),
                    ],
                    {
                      description:
                        'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                    },
                  ),
                ),
                offset: Type.Optional(
                  Type.Object(
                    {
                      duration: Type.Integer({
                        minimum: 1,
                        description: 'How many units before or after the date',
                      }),
                      unit: Type.Union(
                        [Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
                        { description: 'Unit of duration' },
                      ),
                    },
                    {
                      description:
                        'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 1,
              maxItems: 3,
              description:
                'The whole new list of triggers, 1 to 3 trigger objects, each type at most once. A trigger with the integer `id` that `GET /automation/workflows/{workflowId}` returned keeps that trigger; a trigger without `id` (or with a text label) is new; a stored trigger the body leaves out is removed. Ids are never reused. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
            },
          ),
          steps: Type.Array(
            Type.Object(
              {
                id: Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'The integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label (1 to 32 letters, digits, _ or -) adds a new step. Unique in the request. A label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3, or is refused with `unknown_step_id` when the workflow has no step 3.',
                  examples: [3],
                }),
                type: Type.Union(
                  [
                    Type.Literal('send_email'),
                    Type.Literal('time_delay'),
                    Type.Literal('add_to_list'),
                    Type.Literal('remove_from_list'),
                    Type.Literal('update_contact_attribute'),
                    Type.Literal('call_webhook'),
                    Type.Literal('send_sms'),
                    Type.Literal('delete_contact'),
                    Type.Literal('blocklist_contact'),
                    Type.Literal('start_another_workflow'),
                    Type.Literal('go_to_step'),
                    Type.Literal('percentage_split'),
                  ],
                  { description: 'Step type, as listed by `GET /automation/catalog`' },
                ),
                next: Type.Union(
                  [
                    Type.Union([Type.Integer(), Type.Null()]),
                    Type.Union([Type.String(), Type.Null()]),
                  ],
                  {
                    description:
                      'The id (integer) or label (text) of the step that runs after this one, or null for the last step. Always send it.',
                  },
                ),
                send_email: Type.Optional(
                  Type.Any({
                    description:
                      'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                  }),
                ),
                time_delay: Type.Optional(
                  Type.Any({
                    description:
                      'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                  }),
                ),
                add_to_list: Type.Optional(
                  Type.Any({
                    description:
                      'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                remove_from_list: Type.Optional(
                  Type.Any({
                    description:
                      'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                update_contact_attribute: Type.Optional(
                  Type.Any({
                    description:
                      'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                  }),
                ),
                call_webhook: Type.Optional(
                  Type.Any({
                    description:
                      'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                  }),
                ),
                send_sms: Type.Optional(
                  Type.Any({
                    description:
                      'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                  }),
                ),
                delete_contact: Type.Optional(
                  Type.Any({
                    description:
                      'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                  }),
                ),
                blocklist_contact: Type.Optional(
                  Type.Any({
                    description:
                      'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                  }),
                ),
                start_another_workflow: Type.Optional(
                  Type.Any({
                    description:
                      'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                  }),
                ),
                go_to_step: Type.Optional(
                  Type.Any({
                    description:
                      'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                  }),
                ),
                percentage_split: Type.Optional(
                  Type.Any({
                    description:
                      'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 1,
              maxItems: 50,
              description:
                'The whole new chain of steps, 1 to 50 step objects: `{"id": <id or label>, "type": "<step type>", "<step type>": {<fields>}, "next": <id or label of the next step> or null}`. `id`: the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returned it, keeps that step and the contacts waiting on it; a text label (letters, digits, _ or -, such as "reminder") adds a new step; a stored step the body leaves out is removed, and contacts waiting on it leave the automation. Ids are never reused: a new step always gets a new id, and a step sent with another type than the stored one is replaced by a new step. A send_email step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) keeps its copy of the template; another template_id is copied again. Changing only the tags, frequency_cap, send_window, cc or bcc of a send_email step keeps its copy and updates those settings; this is refused (`unsupported_setting`) when the step\'s template is a saved template rather than the automation\'s own copy, or when it would overwrite a stored setting that `GET /automation/workflows/{workflowId}` does not return. A send_sms step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) also keeps its copy. Unique ids; a step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
            },
          ),
          version: Type.String({
            description:
              'Required. The `version` that `GET /automation/workflows/{workflowId}` returned for this automation (with `format` request it is also inside `request`). An automation changed since that read is refused with 409 `version_conflict`.',
            examples: ['v1.b8ae68c34cca6767f93e7a371b35a9ec'],
          }),
          confirm_contact_exit: Type.Optional(
            Type.Boolean({
              description:
                'Optional. True to accept that the contacts waiting on the steps this edit removes leave the automation (the count is in `impact` of a dry run). Without it, such an edit of an active or paused automation is refused with 409 `contacts_would_exit`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/workflows/:workflowId/metrics',
    describeRoute({
      operationId: 'getWorkflowMetrics',
      summary: 'Get the metrics of an automation workflow',
      description:
        'Returns the performance of one automation workflow over a date range: how many contacts started, finished or were suspended, how many are in it now, its conversions, and its message metrics per channel (email, SMS, WhatsApp, push). With `include=steps`, it also returns the contact count of every step and the message metrics of each message step.\n\nGive either `date_range`, or `from_date` and `to_date` together, or neither for all the data since the workflow was created. A metric that a channel does not report is `null`, never 0. Rates are fractions between 0 and 1, rounded to 4 decimals, and `null` when their denominator is 0.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AutomationWorkflowMetricsSchema)),
            },
          },
          description: "The workflow's metrics over the date range",
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'A query parameter is unknown, given twice or invalid: `date_range` combined with `from_date` or `to_date`, only one of `from_date` and `to_date`, a date in another format, or `from_date` after `to_date`.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to read automations: the OAuth token lacks the `automation:read` scope, or the API key is restricted.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No automation workflow with this ID in the account',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'A metrics source is unavailable. Try again later.',
        },
      },
      tags: ['Automation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workflowId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date_range: Type.Optional(
            Type.Union([
              Type.Literal('last_7_days'),
              Type.Literal('last_30_days'),
              Type.Literal('last_90_days'),
            ]),
          ),
          from_date: Type.Optional(Type.String()),
          to_date: Type.Optional(Type.String()),
          include: Type.Optional(Type.Literal('steps')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/workflows/:workflowId/status',
    describeRoute({
      operationId: 'updateWorkflowStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(
                      Type.Boolean({ description: 'True when the status changed' }),
                    ),
                    reason: Type.Optional(
                      Type.String({
                        description: 'Why the status was not changed, when it was not',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Status updated',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([ErrorModelSchema, Type.Object({ error: Type.String() })]),
                ),
              ),
            },
          },
          description:
            'The body is not `{"status": "active"}`, `{"status": "pause"}` or `{"status": "inactive"}`, or the change is not possible from the current status (code `invalid_state`, for example pausing a stopped or never-activated workflow). Other refusals currently come back as `{"error": "<text>"}` without `code` or `message`: activating a workflow with no complete trigger or no complete step, pausing a workflow that is already paused, or a failed lookup.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The API key or OAuth token is not allowed to activate automations: the OAuth token lacks the `automation:write` scope, the user lacks the automation permission, or the API key is restricted.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No automation workflow with this ID in the account (code `not_found`).',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'A previous status change of this workflow is still being applied (code `status_change_in_progress`). Retry after the `Retry-After` seconds.',
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ error: Type.String() }))),
            },
          },
          description:
            'The status change failed. Currently returned as `{"error": "<text>"}`. Try again later.',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'A lookup the request needs is unavailable. Try again later.',
        },
      },
      summary: 'Update the status of an automation workflow',
      description:
        'Activates (`active`), pauses (`pause`) or stops (`inactive`) an automation workflow.\n\n- `active` starts it for real contacts. Before activating, resolve the warnings returned when the workflow was created (for example an email template with no sender).\n- `pause` stops new contacts from entering. The contacts already in the workflow continue through it.\n- `inactive` stops the workflow, and every contact still in it leaves it. This cannot be undone for those contacts.\n\nA status change is applied asynchronously: while the previous one is still running, the request is refused with 409 `status_change_in_progress`; wait the `Retry-After` seconds and read the workflow to see its status.\n\nSome refusals currently come back as `{"error": "<text>"}`, without `code` and `message`: see the 400 and 500 responses.\n',
      tags: ['Automation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workflowId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            status: Type.Union(
              [Type.Literal('active'), Type.Literal('pause'), Type.Literal('inactive')],
              {
                description:
                  'active starts the automation for real contacts; pause stops new contacts from entering while the contacts already in it continue; inactive stops it, and every contact still in it leaves the automation',
              },
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
