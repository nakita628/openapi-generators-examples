import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TranslationSchema,
  FeedbackSchema,
  SourceProvidersResponseSchema,
  PartialRequestSchema,
  PreviewEmailLayoutRequestSchema,
  AssetUploadRequestSchema,
  ChannelProvidersResponseSchema,
  AuditLogSchema,
  MessageTypeRequestSchema,
  VariableRequestSchema,
  GoalAttachmentRequestSchema,
  GuideRequestSchema,
  WebhookSchema,
  ShowWorkflowResponseSchema,
  AudienceRequestSchema,
  WorkflowSchema,
  WarehouseSyncSchema,
  GoalResourceAttachmentSchema,
  WarehouseSchema,
  WarehouseSyncRunSchema,
  CreateEnvironmentRequestSchema,
  WarehouseSyncRequestSchema,
  RunWorkflowResponseSchema,
  PreviewPartialResponseSchema,
  ItemSchemaSchema,
  BroadcastSendRequestSchema,
  TagSchema,
  WarehouseSyncSettingsRequestSchema,
  PageInfoSchema,
  BranchSchema,
  SourceProviderResponseSchema,
  SourceRehearseRequestSchema,
  SourceRequestSchema,
  BroadcastRunResponseSchema,
  ChannelSchema,
  GuideActivationParamsSchema,
  PromoteGroupSchema,
  PreviewPartialRequestSchema,
  TagRequestSchema,
  WorkflowRequestSchema,
  BroadcastRequestSchema,
  CloneGoalRequestSchema,
  HeadlessAccountClaimRequestSchema,
  AssetCreateRequestSchema,
  SourceStatusResponseSchema,
  PreferenceCategorySchema,
  ReusableRequestSchema,
  RunWorkflowRequestSchema,
  ReusableRequestRequestSchema,
  MessageTypeSchema,
  FeedbackRequestSchema,
  BillingSummarySchema,
  PreviewTemplateResponseSchema,
  SourceLogsResponseSchema,
  SourceRehearseResponseSchema,
  CommitSchema,
  UpdateEnvironmentRequestSchema,
  SourceEventsResponseSchema,
  HeadlessAccountSchema,
  BroadcastSchema,
  EnvironmentDefaultsSchema,
  PreviewTemplateRequestSchema,
  BroadcastRunRequestSchema,
  EmailLayoutRequestSchema,
  PreviewEmailLayoutResponseSchema,
  ChannelProviderSchema,
  AssetUploadSchema,
  UpsertEnvironmentDefaultsRequestSchema,
  HeadlessAccountChallengeSchema,
  ChannelGroupSchema,
  ChannelGroupRequestSchema,
  PreviewWorkflowTemplateRequestSchema,
  TagsResponseSchema,
  SourcesResponseSchema,
  PartialSchema,
  HeadlessAccountStatusSchema,
  EmailLayoutSchema,
  GoalRequestSchema,
  PreviewWorkflowTemplateResponseSchema,
  WhoamiResponseSchema,
  TranslationRequestSchema,
  PreferenceCategoriesResponseSchema,
  HeadlessAccountClaimSchema,
  SourceSchema,
  EnvironmentSchema,
  GuideSchema,
  VariableSchema,
  GoalSchema,
  AssetSchema,
  AudienceSchema,
  MemberSchema,
  HeadlessAccountCreateRequestSchema,
  WebhookRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/variables/:key',
    describeRoute({
      description: 'Returns a single variable by key with per-environment value overrides.',
      operationId: 'getVariable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/variables/:key',
    describeRoute({
      description:
        'Creates or updates a variable by key, along with its per-environment overrides. On an update, any attribute or environment that is omitted or null is left unchanged, and an empty string unsets it. The response never includes the value of a secret variable.',
      operationId: 'upsertVariable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VariableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:key',
    describeRoute({
      description:
        'Deletes a variable and all of its environment overrides. When an environment is specified, only the override for that environment is cleared, so the default value applies there.',
      operationId: 'deleteVariable',
      responses: { '204': { content: { 'application/json': {} }, description: 'No Content' } },
      summary: 'Delete a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals',
    describeRoute({
      description: 'Returns a paginated list of goals for the given environment.',
      operationId: 'listGoals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(GoalSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Goal. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            condition: {
                              event: {
                                event_key: 'order.completed',
                                event_type: 'integration_source',
                                integration_source_key: 'stripe',
                                recipient_path: 'body.userId',
                              },
                              match_conditions: [
                                {
                                  conditions: [
                                    {
                                      argument: '100',
                                      operator: 'greater_than',
                                      variable: 'event.amount',
                                    },
                                  ],
                                  operator: 'and',
                                },
                              ],
                            },
                            created_at: '2024-06-01T00:00:00Z',
                            description: 'Tracks when a trial user converts to paid',
                            environment: 'development',
                            key: 'trial-conversion',
                            name: 'Trial Conversion',
                            sha: 'abc123def456',
                            updated_at: '2024-06-01T00:00:00Z',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List goals',
      tags: ['Goals'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_key',
    describeRoute({
      description: 'Retrieve a workflow by its key in a given environment.',
      operationId: 'getWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShowWorkflowResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key',
    describeRoute({
      description:
        "Updates a workflow of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ workflow: WorkflowSchema }).annotate({
                    description: 'Wraps the Workflow response under the `workflow` key.',
                    jsonSchemaExamples: [
                      {
                        workflow: {
                          active: false,
                          categories: ['marketing', 'black-friday'],
                          conditions: {
                            all: [
                              {
                                argument: 'admin',
                                operator: 'equal_to',
                                variable: 'recipient.role',
                              },
                            ],
                          },
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'This is a dummy workflow for demo purposes.',
                          environment: 'development',
                          key: 'december-16-demo',
                          name: 'december-16-demo',
                          settings: { override_preferences: true },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              channel_type: 'in_app_feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ data.onboarding_url }}',
                                markdown_body:
                                  'Hello **{{ recipient.name }}**. Click here to get started.',
                              },
                              type: 'channel',
                            },
                            {
                              ref: 'delay_1',
                              settings: { delay_for: { unit: 'hours', value: 1 } },
                              type: 'delay',
                            },
                            {
                              channel_key: 'postmark',
                              channel_type: 'email',
                              ref: 'email_1',
                              template: {
                                html_body:
                                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                                settings: { layout_key: 'default' },
                                subject: 'Welcome to {{ vars.app_name }}!',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          trigger_data_json_schema: {
                            properties: { onboarding_url: { type: 'string' } },
                            required: ['onboarding_url'],
                            type: 'object',
                          },
                          trigger_events: [
                            {
                              audience_action_type: 'member_added',
                              audience_key: 'pro-users',
                              type: 'audience',
                            },
                          ],
                          trigger_frequency: 'every_trigger',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowRequestSchema }).annotate({
          description: 'Wraps the WorkflowRequest request under the workflow key.',
          jsonSchemaExamples: [
            {
              workflow: {
                name: 'My Workflow',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    name: 'Channel 1',
                    ref: 'channel_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/:workflow_key',
    describeRoute({
      description:
        "Archives a workflow by key across all environments, not only the one in the request. The\ntoken needs the `workflows:manage` permission in every environment that holds a copy of the\nworkflow.\n\nArchiving renames the workflow's key in every environment, so a new workflow can use the key.\nThe archived workflow is deactivated and read-only. The response returns `result` with the\nvalue `success`, and the workflow with its archived key. Restore it with the unarchive\nendpoint, using its original key.\n\nReturns a 404 when no live workflow has the key, including when it's already archived.\n",
      operationId: 'archiveWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                    workflow: WorkflowSchema,
                  }).annotate({
                    description: 'The response from archiving a workflow.',
                    jsonSchemaExamples: [
                      {
                        result: 'success',
                        workflow: {
                          active: false,
                          categories: ['marketing', 'black-friday'],
                          conditions: {
                            all: [
                              {
                                argument: 'admin',
                                operator: 'equal_to',
                                variable: 'recipient.role',
                              },
                            ],
                          },
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'This is a dummy workflow for demo purposes.',
                          environment: 'development',
                          key: 'december-16-demo',
                          name: 'december-16-demo',
                          settings: { override_preferences: true },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              channel_type: 'in_app_feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ data.onboarding_url }}',
                                markdown_body:
                                  'Hello **{{ recipient.name }}**. Click here to get started.',
                              },
                              type: 'channel',
                            },
                            {
                              ref: 'delay_1',
                              settings: { delay_for: { unit: 'hours', value: 1 } },
                              type: 'delay',
                            },
                            {
                              channel_key: 'postmark',
                              channel_type: 'email',
                              ref: 'email_1',
                              template: {
                                html_body:
                                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                                settings: { layout_key: 'default' },
                                subject: 'Welcome to {{ vars.app_name }}!',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          trigger_data_json_schema: {
                            properties: { onboarding_url: { type: 'string' } },
                            required: ['onboarding_url'],
                            type: 'object',
                          },
                          trigger_events: [
                            {
                              audience_action_type: 'member_added',
                              audience_key: 'pro-users',
                              type: 'audience',
                            },
                          ],
                          trigger_frequency: 'every_trigger',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits/:id',
    describeRoute({
      description: 'Retrieve a single commit by its ID.',
      operationId: 'getCommit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommitSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a commit',
      tags: ['Commits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/status',
    describeRoute({
      description:
        'Returns source activity and workflow-trigger mappings that need action in the requested environment.',
      operationId: 'getSourceStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceStatusResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get source status',
      tags: ['Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/validate',
    describeRoute({
      description:
        'Validates a partial payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validatePartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ partial: PartialSchema }).annotate({
                    description: 'Wraps the Partial response under the `partial` key.',
                    jsonSchemaExamples: [
                      {
                        partial: {
                          content: '<p>Hello, world!</p>',
                          description: 'This is a test partial',
                          environment: 'development',
                          icon_name: 'icon-name',
                          input_schema: [
                            {
                              key: 'text_field',
                              label: 'My text field',
                              settings: {
                                description: 'A description of the text field',
                                max_length: 100,
                                min_length: 10,
                                required: true,
                              },
                              type: 'text',
                            },
                          ],
                          inserted_at: '2021-01-01T00:00:00Z',
                          key: 'my-partial',
                          name: 'My Partial',
                          type: 'html',
                          updated_at: '2021-01-01T00:00:00Z',
                          valid: true,
                          visual_block_enabled: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a partial',
      tags: ['Partials'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partial: PartialRequestSchema }).annotate({
          description: 'Wraps the PartialRequest request under the partial key.',
          jsonSchemaExamples: [
            {
              partial: {
                content: '<p>Hello, world!</p>',
                description: 'This is a test partial',
                input_schema: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                name: 'My Partial',
                type: 'html',
                visual_block_enabled: true,
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers',
    describeRoute({
      description:
        "Returns the providers available for creating channels, with the settings each provider takes.\nProviders that existing channels use but new channels can't are left out; get them with\n`getChannelProvider`. Settings marked `secret` are write-only: a channel's secret values are\nnever returned.\n\nSome providers require more settings depending on another setting's value, such as the\ncertificate or token fields for APNs' `auth_scheme`. Those are checked when the channel's\nsettings are saved.\n",
      operationId: 'listChannelProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelProvidersResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List channel providers',
      tags: ['Channels'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whoami',
    describeRoute({
      description:
        'Return information about the current calling scope. Will either be a service token or from an OAuth context.',
      operationId: 'getWhoami',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhoamiResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Verify scope',
      tags: ['Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources',
    describeRoute({
      description: 'Returns connected sources for the project.',
      operationId: 'listSources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourcesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List sources',
      tags: ['Sources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('environment_settings'))),
            ),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email_layouts/preview',
    describeRoute({
      description:
        'Renders an email layout preview, without requiring a layout to be persisted within Knock.\nThis is useful for previewing layouts in isolation, before saving them.\n',
      operationId: 'previewEmailLayout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreviewEmailLayoutResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Preview an email layout',
      tags: ['Email layouts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PreviewEmailLayoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/validate',
    describeRoute({
      description:
        'Validates a workflow payload without persisting it. Some read-only fields will be empty as they are generated by the system when persisted.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ workflow: WorkflowSchema }).annotate({
                    description: 'Wraps the Workflow response under the `workflow` key.',
                    jsonSchemaExamples: [
                      {
                        workflow: {
                          active: false,
                          categories: ['marketing', 'black-friday'],
                          conditions: {
                            all: [
                              {
                                argument: 'admin',
                                operator: 'equal_to',
                                variable: 'recipient.role',
                              },
                            ],
                          },
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'This is a dummy workflow for demo purposes.',
                          environment: 'development',
                          key: 'december-16-demo',
                          name: 'december-16-demo',
                          settings: { override_preferences: true },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              channel_type: 'in_app_feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ data.onboarding_url }}',
                                markdown_body:
                                  'Hello **{{ recipient.name }}**. Click here to get started.',
                              },
                              type: 'channel',
                            },
                            {
                              ref: 'delay_1',
                              settings: { delay_for: { unit: 'hours', value: 1 } },
                              type: 'delay',
                            },
                            {
                              channel_key: 'postmark',
                              channel_type: 'email',
                              ref: 'email_1',
                              template: {
                                html_body:
                                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                                settings: { layout_key: 'default' },
                                subject: 'Welcome to {{ vars.app_name }}!',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          trigger_data_json_schema: {
                            properties: { onboarding_url: { type: 'string' } },
                            required: ['onboarding_url'],
                            type: 'object',
                          },
                          trigger_events: [
                            {
                              audience_action_type: 'member_added',
                              audience_key: 'pro-users',
                              type: 'audience',
                            },
                          ],
                          trigger_frequency: 'every_trigger',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowRequestSchema }).annotate({
          description: 'Wraps the WorkflowRequest request under the workflow key.',
          jsonSchemaExamples: [
            {
              workflow: {
                name: 'My Workflow',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    name: 'Channel 1',
                    ref: 'channel_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types',
    describeRoute({
      description:
        'Returns a paginated list of message types. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
      operationId: 'listMessageTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(MessageTypeSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of MessageType. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            archived_at: null,
                            created_at: '2021-01-01T00:00:00Z',
                            deleted_at: null,
                            description: 'Email message type',
                            environment: 'development',
                            icon_name: 'email',
                            key: 'email',
                            name: 'Email',
                            owner: 'user',
                            preview: '<div>Hello, world!</div>',
                            semver: '1.0.0',
                            sha: '1234567890',
                            updated_at: '2021-01-01T00:00:00Z',
                            valid: true,
                            variants: [
                              {
                                fields: [
                                  {
                                    key: 'text_field',
                                    label: 'My text field',
                                    settings: {
                                      description: 'A description of the text field',
                                      max_length: 100,
                                      min_length: 10,
                                      required: true,
                                    },
                                    type: 'text',
                                  },
                                ],
                                key: 'default',
                                name: 'Default',
                              },
                            ],
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List message types',
      tags: ['Message types'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key',
    describeRoute({
      description: 'Retrieve a goal by its key in a given environment.',
      operationId: 'getGoal',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GoalSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a goal',
      tags: ['Goals'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key',
    describeRoute({
      description:
        'Updates a goal of a given key, or creates a new one if it does not yet exist. The goal is published immediately; this endpoint does not accept a commit parameter.',
      operationId: 'upsertGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ goal: GoalSchema }).annotate({
                    description: 'Wraps the Goal response under the `goal` key.',
                    jsonSchemaExamples: [
                      {
                        goal: {
                          condition: {
                            event: {
                              event_key: 'order.completed',
                              event_type: 'integration_source',
                              integration_source_key: 'stripe',
                              recipient_path: 'body.userId',
                            },
                            match_conditions: [
                              {
                                conditions: [
                                  {
                                    argument: '100',
                                    operator: 'greater_than',
                                    variable: 'event.amount',
                                  },
                                ],
                                operator: 'and',
                              },
                            ],
                          },
                          created_at: '2024-06-01T00:00:00Z',
                          description: 'Tracks when a trial user converts to paid',
                          environment: 'development',
                          key: 'trial-conversion',
                          name: 'Trial Conversion',
                          sha: 'abc123def456',
                          updated_at: '2024-06-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a goal',
      tags: ['Goals'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ goal: GoalRequestSchema }).annotate({
          description: 'Wraps the GoalRequest request under the goal key.',
          jsonSchemaExamples: [
            {
              goal: {
                condition: {
                  event: {
                    event_key: 'order.completed',
                    event_type: 'integration_source',
                    integration_source_key: 'stripe',
                    recipient_path: 'body.userId',
                  },
                  match_conditions: [
                    {
                      conditions: [
                        { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                      ],
                      operator: 'and',
                    },
                  ],
                },
                description: 'Tracks when a trial user converts to paid',
                name: 'Trial Conversion',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key',
    describeRoute({
      description:
        'Archives a given goal in this environment. Refuses if a workflow, guide, or broadcast in this environment is attached to the goal.',
      operationId: 'archiveGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from archiving a goal.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a goal',
      tags: ['Goals'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments',
    describeRoute({
      description: 'Returns a paginated list of visible environments in catalog order.',
      operationId: 'listEnvironments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(EnvironmentSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Environment. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            created_at: '2022-10-31T19:59:03Z',
                            deleted_at: null,
                            hide_pii_data: false,
                            label_color: '#000000',
                            last_commit_at: '2022-10-31T19:59:03Z',
                            name: 'Development',
                            order: 0,
                            owner: 'system',
                            slug: 'development',
                            updated_at: '2022-10-31T19:59:03Z',
                            visibility: 'visible',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List environments',
      tags: ['Environments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environments',
    describeRoute({
      description:
        "Creates an environment. The slug is derived from the `name`. Without `preceding_environment`, the environment is placed just before Production. Creating an environment also creates its public and secret API keys and copies the project's variables, channel and source settings, and preference center into it. Everything committed in the preceding environment is then promoted into it asynchronously, so its content may not be available as soon as this request returns. Requires environments to be enabled on the account.",
      operationId: 'createEnvironment',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvironmentSchema)) },
          },
          description: 'Created',
        },
      },
      summary: 'Create an environment',
      tags: ['Environments'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateEnvironmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:asset_id',
    describeRoute({
      description:
        'Archives a library or template image asset by id. The stored file remains at its URL. Other asset types, unknown ids, and already archived assets are not found. Assets are account-wide and do not require an environment parameter.',
      operationId: 'archiveAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from archiving an asset.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive an asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets',
    describeRoute({
      description:
        'Returns a paginated list of active account assets. Assets are account-wide and do not require an environment parameter.',
      operationId: 'listAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(AssetSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Asset. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            asset_type: 'library_asset',
                            created_at: '2021-01-01T00:00:00Z',
                            filename: 'logo.png',
                            id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
                            mime_type: 'image/png',
                            updated_at: '2021-01-01T00:00:00Z',
                            url: 'https://assets.example.com/acc_123/proj_123/asset.png',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List assets',
      tags: ['Assets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assets',
    describeRoute({
      description:
        'Records a library asset after the file has been uploaded to the key from an upload request. The asset is always a library asset. Assets are account-wide and do not require an environment parameter.',
      operationId: 'createAsset',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetSchema)) },
          },
          description: 'Created',
        },
      },
      summary: 'Create an asset',
      tags: ['Assets'],
    }),
    validator('json', Schema.toStandardSchemaV1(AssetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts/:broadcast_key',
    describeRoute({
      description: 'Get a broadcast by its key in a given environment.',
      operationId: 'getBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BroadcastSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key',
    describeRoute({
      description:
        'Updates a broadcast of a given key, or creates a new one if it does not yet exist.\n',
      operationId: 'upsertBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ broadcast: BroadcastSchema }).annotate({
                    description: 'Wraps the Broadcast response under the `broadcast` key.',
                    jsonSchemaExamples: [
                      {
                        broadcast: {
                          categories: ['marketing', 'promotions'],
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'Holiday promotion broadcast for December',
                          environment: 'development',
                          key: 'december-promotion',
                          name: 'December Promotion',
                          scheduled_at: null,
                          sent_at: null,
                          settings: { is_commercial: true, override_preferences: false },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          status: 'draft',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ vars.app_url }}',
                                markdown_body: 'Hello **{{ recipient.name }}**',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['in-review'],
                          target_audience_key: 'premium-users',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastRequestSchema }).annotate({
          description: 'Wraps the BroadcastRequest request under the broadcast key.',
          jsonSchemaExamples: [
            {
              broadcast: {
                categories: ['announcement'],
                description: 'A broadcast to all users',
                name: 'My Broadcast',
                settings: { is_commercial: true, override_preferences: false },
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    name: 'Channel 1',
                    ref: 'channel_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'all-users',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/broadcasts/:broadcast_key',
    describeRoute({
      description:
        "Archives a broadcast in a given environment. A broadcast lives in one environment, so no\nother environment is changed.\n\nArchiving renames the broadcast's key, so a new broadcast can use the key. It also cancels a\nscheduled send, returning the broadcast to draft, and detaches its goal. A sent broadcast can\nbe archived too. Restore it with the unarchive endpoint, using its original key.\n\nReturns a 404 when no live broadcast has the key, including when it's already archived.\n",
      operationId: 'archiveBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from archiving a broadcast.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/feedback',
    describeRoute({
      description:
        'Sends bugs, friction, and feature requests to the Knock team. Agents can use this to report issues they encounter while completing a task. Do not include secrets or personally identifiable information.',
      operationId: 'createFeedback',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ feedback: FeedbackSchema }).annotate({
                    description: 'Wraps the Feedback response under the `feedback` key.',
                    jsonSchemaExamples: [
                      {
                        feedback: {
                          created_at: '2021-01-01T00:00:00Z',
                          id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Send feedback',
      tags: ['Feedback'],
    }),
    validator('json', Schema.toStandardSchemaV1(FeedbackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/preview',
    describeRoute({
      description:
        'Renders a template preview, without requiring a template to be persisted within Knock.\nThis is useful for previewing templates in isolation, without the need to use a workflow.\n\nFor email templates, you can optionally specify a layout by key or provide inline layout content.\n',
      operationId: 'previewTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreviewTemplateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Preview a template',
      tags: ['Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PreviewTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/activate',
    describeRoute({
      description:
        'Activates (or deactivates) a guide in a given environment. You can either set the active status immediately or schedule it.\n\nNote: This immediately enables or disables a guide in a given environment without needing to go through environment promotion.\n',
      operationId: 'activateGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ guide: GuideSchema }).annotate({
                    description: 'Wraps the Guide response under the `guide` key.',
                    jsonSchemaExamples: [
                      {
                        guide: {
                          activation_url_patterns: [
                            { directive: 'allow', pathname: '/dashboard/*' },
                          ],
                          active: true,
                          archived_at: null,
                          channel_key: 'in-app-guide',
                          created_at: '2024-01-01T00:00:00Z',
                          description: 'A guide to help users get started with the application',
                          environment: 'development',
                          key: 'getting-started',
                          name: 'Getting Started Guide',
                          semver: '0.0.1',
                          sha: '1234567890',
                          steps: [
                            {
                              name: 'Welcome to the App',
                              ref: 'welcome-step',
                              schema_key: 'tooltip',
                              schema_semver: '1.0.0',
                              schema_variant_key: 'default',
                              values: { text_field: 'value' },
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          target_audience_key: null,
                          target_property_conditions: {
                            all: [
                              {
                                argument: 'some_property',
                                operator: 'equal_to',
                                variable: 'recipient.property',
                              },
                            ],
                          },
                          type: 'banner',
                          updated_at: '2024-01-01T00:00:00Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Activate a guide',
      tags: ['Guides'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GuideActivationParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to an audience in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the audience unchanged when it has no uncommitted changes. Returns a 422 when the\naudience has never been committed, or can't be changed in the environment. Audiences aren't\nbranched, so passing a `branch` returns a 422.\n",
      operationId: 'discardAudienceChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ audience: AudienceSchema }).annotate({
                    description: 'Wraps the Audience response under the `audience` key.',
                    jsonSchemaExamples: [
                      {
                        audience: {
                          created_at: '2024-01-15T10:30:00Z',
                          description: 'Customers who signed up in the last 30 days.',
                          environment: 'development',
                          key: 'new-customers',
                          name: 'New customers',
                          segments: [
                            {
                              conditions: [
                                {
                                  argument: '30_days_ago',
                                  operator: 'greater_than',
                                  property: 'recipient.created_at',
                                },
                              ],
                            },
                          ],
                          sha: 'a1b2c3d4e5f6',
                          type: 'dynamic',
                          updated_at: '2024-06-20T14:45:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard an audience's uncommitted changes",
      tags: ['Audiences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/promote',
    describeRoute({
      description:
        'Promote all changes across all resources to the target environment from its preceding environment.',
      operationId: 'promoteAllCommits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    promote_group: Schema.NullOr(PromoteGroupSchema).annotate({
                      description:
                        'A summary of the promote, or null if there were no changes to promote.',
                    }),
                    result: Schema.String.annotate({
                      description: 'The result of the promote operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from promoting all changes.',
                    jsonSchemaExamples: [
                      {
                        promote_group: {
                          actor: { email: 'john.doe@example.com', name: 'John Doe' },
                          commit_count: 3,
                          created_at: '2021-01-01T00:00:00Z',
                          id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
                          source: 'development',
                          source_type: 'environment',
                          to_environment: 'production',
                        },
                        result: 'success',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Promote all changes',
      tags: ['Commits'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to_environment: Schema.String,
          branch: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
                      'audience',
                      'email_layout',
                      'guide',
                      'message_type',
                      'partial',
                      'reusable_request',
                      'translation',
                      'workflow',
                    ]),
                  ),
                ),
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/run',
    describeRoute({
      description:
        'Starts a run of the published warehouse sync now, instead of waiting for its schedule. Refused while a run is in progress.',
      operationId: 'runWarehouseSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
                    description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
                    jsonSchemaExamples: [
                      {
                        warehouse_sync: {
                          change_tracking: { last_modified_column: 'updated_at' },
                          created_at: '2026-10-01T12:00:00Z',
                          description: 'Syncs users from the analytics warehouse',
                          enabled: true,
                          environment: 'development',
                          frequency_minutes: 60,
                          has_unpublished_changes: false,
                          key: 'users',
                          last_failure: null,
                          last_published_at: '2026-11-01T12:00:00Z',
                          mappings: [
                            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
                          ],
                          name: 'Users',
                          primary_key_column: 'id',
                          publish_error: null,
                          sha: 'abc123def456',
                          source: {
                            mode: 'sql',
                            query: 'SELECT id, email, name, updated_at FROM analytics.users',
                          },
                          status: 'live',
                          target: null,
                          target_type: 'user',
                          updated_at: '2026-11-01T12:00:00Z',
                          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
                          warehouse_key: 'analytics',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Run a warehouse sync',
      tags: ['Warehouse syncs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides',
    describeRoute({
      description: 'Returns a paginated list of guides available in a given environment.',
      operationId: 'listGuides',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(GuideSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Guide. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            activation_url_patterns: [
                              { directive: 'allow', pathname: '/dashboard/*' },
                            ],
                            active: true,
                            archived_at: null,
                            channel_key: 'in-app-guide',
                            created_at: '2024-01-01T00:00:00Z',
                            description: 'A guide to help users get started with the application',
                            environment: 'development',
                            key: 'getting-started',
                            name: 'Getting Started Guide',
                            semver: '0.0.1',
                            sha: '1234567890',
                            steps: [
                              {
                                name: 'Welcome to the App',
                                ref: 'welcome-step',
                                schema_key: 'tooltip',
                                schema_semver: '1.0.0',
                                schema_variant_key: 'default',
                                values: { text_field: 'value' },
                              },
                            ],
                            tags: ['onboarding', 'growth'],
                            target_audience_key: null,
                            target_property_conditions: {
                              all: [
                                {
                                  argument: 'some_property',
                                  operator: 'equal_to',
                                  variable: 'recipient.property',
                                },
                              ],
                            },
                            type: 'banner',
                            updated_at: '2024-01-01T00:00:00Z',
                            valid: true,
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List guides',
      tags: ['Guides'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts',
    describeRoute({
      description:
        'Creates an account that has no owner yet, and returns a service token the agent uses to work in it. The account is deleted after 24 hours unless a person claims it. This endpoint needs no authentication and is rate limited. It can require a solved proof-of-work challenge; when it does and none is sent, the 400 response carries a challenge to solve.',
      operationId: 'createHeadlessAccount',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HeadlessAccountSchema)),
            },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when a proof-of-work solution is required and is missing, wrong, expired or already used. The `challenge` field has a new challenge to solve.',
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when the request carries an Origin header, which browsers add.',
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when too many accounts were created from this address or overall, or too many are waiting to be claimed. The Retry-After header says when to try again.',
                  }),
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description: 'Returned when the account could not be created. Try again later.',
                  }),
                ),
              ),
            },
          },
          description: 'Internal Server Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when headless accounts are turned off or briefly unavailable. The Retry-After header says when to try again.',
                  }),
                ),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      security: [],
      summary: 'Create a headless account',
      tags: ['Headless accounts'],
    }),
    validator('json', Schema.toStandardSchemaV1(HeadlessAccountCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences',
    describeRoute({
      description: 'Returns a paginated list of audiences for the given environment.',
      operationId: 'listAudiences',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(AudienceSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Audience. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            created_at: '2024-01-15T10:30:00Z',
                            description: 'Customers who signed up in the last 30 days.',
                            environment: 'development',
                            key: 'new-customers',
                            name: 'New customers',
                            segments: [
                              {
                                conditions: [
                                  {
                                    argument: '30_days_ago',
                                    operator: 'greater_than',
                                    property: 'recipient.created_at',
                                  },
                                ],
                              },
                            ],
                            sha: 'a1b2c3d4e5f6',
                            type: 'dynamic',
                            updated_at: '2024-06-20T14:45:00Z',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List audiences',
      tags: ['Audiences'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts/challenge',
    describeRoute({
      description:
        'Returns a proof-of-work challenge to solve before creating a headless account. The difficulty can change, so get a new challenge for each account. This endpoint needs no authentication.',
      operationId: 'createHeadlessAccountChallenge',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HeadlessAccountChallengeSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when the request carries an Origin header, which browsers add.',
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when too many challenges were requested from this address. The Retry-After header says when to try again.',
                  }),
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when headless accounts are turned off. The Retry-After header says when to try again.',
                  }),
                ),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      security: [],
      summary: 'Get a proof-of-work challenge',
      tags: ['Headless accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to a reusable request in a given environment, returning it\nto its last committed version. Other environments aren't changed.\n\nReturns the reusable request unchanged when it has no uncommitted changes. Returns a 422 when\nthe reusable request has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardReusableRequestChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
                    description:
                      'Wraps the ReusableRequest response under the `reusable_request` key.',
                    jsonSchemaExamples: [
                      {
                        reusable_request: {
                          created_at: '2021-01-01T00:00:00Z',
                          description: 'Loads a user from the API.',
                          environment: 'development',
                          key: 'fetch-user',
                          name: 'Fetch user',
                          settings: {
                            body: null,
                            headers: [{ key: 'X-API-Key', value: '1234567890' }],
                            method: 'get',
                            query_params: [{ key: 'key', value: 'value' }],
                            response_path: null,
                            signing_key: null,
                            url: 'https://example.com',
                          },
                          sha: 'abc123',
                          type: 'http_fetch',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard a reusable request's uncommitted changes",
      tags: ['Reusable requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations',
    describeRoute({
      description:
        'Returns a paginated list of translations available in a given environment. The translations are returned in alphabetical order by locale code.\n',
      operationId: 'listTranslations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(TranslationSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Translation. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            content: '{"hello":"Hello, world!"}',
                            format: 'json',
                            inserted_at: '2021-01-01T00:00:00Z',
                            locale_code: 'en',
                            namespace: 'my_app',
                            updated_at: '2021-01-01T00:00:00Z',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List translations',
      tags: ['Translations'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale_code: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations/:locale_code',
    describeRoute({
      description: 'Retrieve a translation by its locale and namespace, in a given environment.',
      operationId: 'getTranslation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ translation: TranslationSchema }).annotate({
                    description: 'Wraps the Translation response under the `translation` key.',
                    jsonSchemaExamples: [
                      {
                        translation: {
                          content: '{"hello":"Hello, world!"}',
                          format: 'json',
                          inserted_at: '2021-01-01T00:00:00Z',
                          locale_code: 'en',
                          namespace: 'my_app',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get translation',
      tags: ['Translations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          namespace: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code',
    describeRoute({
      description:
        "Updates a translation of a given locale code + namespace, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertTranslation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ translation: TranslationSchema }).annotate({
                    description: 'Wraps the Translation response under the `translation` key.',
                    jsonSchemaExamples: [
                      {
                        translation: {
                          content: '{"hello":"Hello, world!"}',
                          format: 'json',
                          inserted_at: '2021-01-01T00:00:00Z',
                          locale_code: 'en',
                          namespace: 'my_app',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert translation',
      tags: ['Translations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          namespace: Schema.String,
          tenant: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation: TranslationRequestSchema }).annotate({
          description: 'Wraps the TranslationRequest request under the translation key.',
          jsonSchemaExamples: [
            { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/unarchive',
    describeRoute({
      description:
        "Restores an archived broadcast in a given environment by its original key. When the key was\narchived more than once, the most recent archive is restored.\n\nA broadcast that was scheduled when it was archived comes back as a draft, and a sent\nbroadcast stays sent.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nbroadcast uses the key.\n",
      operationId: 'unarchiveBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ broadcast: BroadcastSchema }).annotate({
                    description: 'Wraps the Broadcast response under the `broadcast` key.',
                    jsonSchemaExamples: [
                      {
                        broadcast: {
                          categories: ['marketing', 'promotions'],
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'Holiday promotion broadcast for December',
                          environment: 'development',
                          key: 'december-promotion',
                          name: 'December Promotion',
                          scheduled_at: null,
                          sent_at: null,
                          settings: { is_commercial: true, override_preferences: false },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          status: 'draft',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ vars.app_url }}',
                                markdown_body: 'Hello **{{ recipient.name }}**',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['in-review'],
                          target_audience_key: 'premium-users',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/validate',
    describeRoute({
      description: 'Validates a goal payload without persisting it.',
      operationId: 'validateGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ goal: GoalSchema }).annotate({
                    description: 'Wraps the Goal response under the `goal` key.',
                    jsonSchemaExamples: [
                      {
                        goal: {
                          condition: {
                            event: {
                              event_key: 'order.completed',
                              event_type: 'integration_source',
                              integration_source_key: 'stripe',
                              recipient_path: 'body.userId',
                            },
                            match_conditions: [
                              {
                                conditions: [
                                  {
                                    argument: '100',
                                    operator: 'greater_than',
                                    variable: 'event.amount',
                                  },
                                ],
                                operator: 'and',
                              },
                            ],
                          },
                          created_at: '2024-06-01T00:00:00Z',
                          description: 'Tracks when a trial user converts to paid',
                          environment: 'development',
                          key: 'trial-conversion',
                          name: 'Trial Conversion',
                          sha: 'abc123def456',
                          updated_at: '2024-06-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a goal',
      tags: ['Goals'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ goal: GoalRequestSchema }).annotate({
          description: 'Wraps the GoalRequest request under the goal key.',
          jsonSchemaExamples: [
            {
              goal: {
                condition: {
                  event: {
                    event_key: 'order.completed',
                    event_type: 'integration_source',
                    integration_source_key: 'stripe',
                    recipient_path: 'body.userId',
                  },
                  match_conditions: [
                    {
                      conditions: [
                        { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                      ],
                      operator: 'and',
                    },
                  ],
                },
                description: 'Tracks when a trial user converts to paid',
                name: 'Trial Conversion',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:name',
    describeRoute({
      description:
        'Creates a tag by name. If a tag with the same name already exists, updates its description and color. Omitted description and color fields are set to null.',
      operationId: 'upsertTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ tag: TagSchema }).annotate({
                    description: 'Wraps the Tag response under the `tag` key.',
                    jsonSchemaExamples: [
                      {
                        tag: {
                          color: '#3B82F6',
                          created_at: '2021-01-01T00:00:00Z',
                          description: 'Billing-related workflows',
                          name: 'billing',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a tag',
      tags: ['Tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: TagRequestSchema }).annotate({
          description: 'Wraps the TagRequest request under the tag key.',
          jsonSchemaExamples: [
            { tag: { color: '#3B82F6', description: 'Billing-related workflows' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:name',
    describeRoute({
      description: 'Deletes a tag by name.',
      operationId: 'deleteTag',
      responses: { '204': { content: { 'application/json': {} }, description: 'No Content' } },
      summary: 'Delete a tag',
      tags: ['Tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:key/rehearse',
    describeRoute({
      description:
        "Sends an arbitrary payload through the source's parse, preprocess, and mapping pipeline in the requested environment. This endpoint cannot be run in production environments.",
      operationId: 'rehearseSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceRehearseResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Rehearse a source event',
      tags: ['Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SourceRehearseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas',
    describeRoute({
      description:
        'Retrieve the configuration for all managed item schemas (`user`, `tenant`, and `object`) in a given environment. Branch-qualified reads return the schemas inherited from the parent environment.',
      operationId: 'listSchemas',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(ItemSchemaSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of ItemSchema. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            item_id: 'accounts',
                            item_type: 'object',
                            properties: [
                              {
                                description: "The user's current billing plan.",
                                item_type: null,
                                key: 'plan',
                                preview_text: 'Enterprise',
                                type: 'string',
                                visible: true,
                              },
                            ],
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List item schemas',
      tags: ['Schemas'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_type: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups',
    describeRoute({
      description:
        'Returns a paginated list of channel groups. Note: the list of channel groups is across the entire account, not scoped to an environment.',
      operationId: 'listChannelGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(ChannelGroupSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of ChannelGroup. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            channel_rules: [
                              {
                                channel: {
                                  archived_at: null,
                                  created_at: '2021-01-01T00:00:00Z',
                                  custom_icon_url: null,
                                  id: '01234567-89ab-cdef-0123-456789abcdef',
                                  key: 'my-sendgrid-channel',
                                  name: 'My Sendgrid Channel',
                                  provider: 'sendgrid',
                                  type: 'email',
                                  updated_at: '2021-01-01T00:00:00Z',
                                  visible_in: ['workflow', 'broadcast'],
                                },
                                created_at: '2021-01-01T00:00:00Z',
                                index: 0,
                                rule_type: 'always',
                                updated_at: '2021-01-01T00:00:00Z',
                              },
                            ],
                            channel_type: 'push',
                            created_at: '2021-01-01T00:00:00Z',
                            key: 'push-group',
                            name: 'Push Notification Group',
                            operator: 'any',
                            source: 'user',
                            updated_at: '2021-01-01T00:00:00Z',
                            visible_in: ['workflow', 'broadcast'],
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List channel groups',
      tags: ['Channel Groups'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials/:partial_key',
    describeRoute({
      description: 'Get a partial by its key.',
      operationId: 'getPartial',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PartialSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a partial',
      tags: ['Partials'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key',
    describeRoute({
      description:
        "Updates a partial of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertPartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ partial: PartialSchema }).annotate({
                    description: 'Wraps the Partial response under the `partial` key.',
                    jsonSchemaExamples: [
                      {
                        partial: {
                          content: '<p>Hello, world!</p>',
                          description: 'This is a test partial',
                          environment: 'development',
                          icon_name: 'icon-name',
                          input_schema: [
                            {
                              key: 'text_field',
                              label: 'My text field',
                              settings: {
                                description: 'A description of the text field',
                                max_length: 100,
                                min_length: 10,
                                required: true,
                              },
                              type: 'text',
                            },
                          ],
                          inserted_at: '2021-01-01T00:00:00Z',
                          key: 'my-partial',
                          name: 'My Partial',
                          type: 'html',
                          updated_at: '2021-01-01T00:00:00Z',
                          valid: true,
                          visual_block_enabled: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a partial',
      tags: ['Partials'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partial: PartialRequestSchema }).annotate({
          description: 'Wraps the PartialRequest request under the partial key.',
          jsonSchemaExamples: [
            {
              partial: {
                content: '<p>Hello, world!</p>',
                description: 'This is a test partial',
                input_schema: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                name: 'My Partial',
                type: 'html',
                visual_block_enabled: true,
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/partials/:partial_key',
    describeRoute({
      description:
        "Archives a partial by key across all environments, not only the one in the request. The\ntoken needs the `partials:manage` permission in every environment that holds a copy of the\npartial.\n\nArchiving renames the partial's key in every environment, so a new partial can use the key.\nTemplates that reference the archived partial keep using it until their workflow is next\ncommitted, and it can't be added to new templates. Restore it with the unarchive endpoint,\nusing its original key.\n\nReturns a 422 with the code `partial_in_use` while a workflow or an unsent broadcast in any\nenvironment uses the partial. Remove it from them first. Returns a 404 when no live partial\nhas the key, including when it's already archived.\n",
      operationId: 'archivePartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from archiving a partial.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a partial',
      tags: ['Partials'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    describeRoute({
      description:
        'Returns a list of variables. When an environment is specified, returns per-environment variables. Otherwise, returns project-scoped variables with per-environment overrides.',
      operationId: 'listVariables',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(VariableSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Variable. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            description: 'This is a description of my variable.',
                            environment_values: {
                              development: 'dev_value',
                              production: 'prod_value',
                            },
                            inserted_at: '2021-01-01T00:00:00Z',
                            key: 'my_variable',
                            type: 'public',
                            updated_at: '2021-01-01T00:00:00Z',
                            value: 'my_value',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List variables',
      tags: ['Variables'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          type: Schema.optionalKey(Schema.Literals(['public', 'secret'])),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides/:guide_key',
    describeRoute({
      description: 'Get a guide by its key.',
      operationId: 'getGuide',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GuideSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a guide',
      tags: ['Guides'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key',
    describeRoute({
      description:
        "Updates a guide of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ guide: GuideSchema }).annotate({
                    description: 'Wraps the Guide response under the `guide` key.',
                    jsonSchemaExamples: [
                      {
                        guide: {
                          activation_url_patterns: [
                            { directive: 'allow', pathname: '/dashboard/*' },
                          ],
                          active: true,
                          archived_at: null,
                          channel_key: 'in-app-guide',
                          created_at: '2024-01-01T00:00:00Z',
                          description: 'A guide to help users get started with the application',
                          environment: 'development',
                          key: 'getting-started',
                          name: 'Getting Started Guide',
                          semver: '0.0.1',
                          sha: '1234567890',
                          steps: [
                            {
                              name: 'Welcome to the App',
                              ref: 'welcome-step',
                              schema_key: 'tooltip',
                              schema_semver: '1.0.0',
                              schema_variant_key: 'default',
                              values: { text_field: 'value' },
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          target_audience_key: null,
                          target_property_conditions: {
                            all: [
                              {
                                argument: 'some_property',
                                operator: 'equal_to',
                                variable: 'recipient.property',
                              },
                            ],
                          },
                          type: 'banner',
                          updated_at: '2024-01-01T00:00:00Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a guide',
      tags: ['Guides'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideRequestSchema }).annotate({
          description: 'Wraps the GuideRequest request under the guide key.',
          jsonSchemaExamples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                channel_key: 'in-app-guide',
                description: 'A guide to help users get started with the application',
                name: 'Getting Started Guide',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/guides/:guide_key',
    describeRoute({
      description: 'Archives a given guide across all environments.',
      operationId: 'archiveGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from archiving a guide.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a guide',
      tags: ['Guides'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key',
    describeRoute({
      description:
        'Returns a source with environment-specific settings, preprocess scripts, and event mappings.',
      operationId: 'getSource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SourceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a source',
      tags: ['Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:key',
    describeRoute({
      description:
        'Creates or updates a source with environment-specific settings, preprocess scripts, and event mappings.',
      operationId: 'upsertSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ source: SourceSchema }).annotate({
                    description: 'Wraps the Source response under the `source` key.',
                    jsonSchemaExamples: [
                      {
                        source: {
                          created_at: '2021-01-01T00:00:00Z',
                          custom_image_url: null,
                          description: 'Receives events from Segment.',
                          environment_settings: {
                            development: {
                              mappings: [],
                              settings: {
                                endpoint: 'https://api.knock.app/integrations/receive/src_123',
                                enforce_idempotency: true,
                                enforce_verification: false,
                                event_type_path: 'body.event',
                                handle_identifies: true,
                                idempotency_key_path: 'body.messageId',
                                preprocess_script: {
                                  language: 'javascript',
                                  source: 'return event;',
                                },
                                timestamp_path: 'body.timestamp',
                              },
                              updated_at: '2021-01-01T00:00:00Z',
                            },
                          },
                          key: 'segment-source',
                          name: 'Segment Source',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a source',
      tags: ['Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: SourceRequestSchema }).annotate({
          description: 'Wraps the SourceRequest request under the source key.',
          jsonSchemaExamples: [
            {
              source: {
                custom_image_url: null,
                description: 'Receives events over HTTP.',
                environment_settings: {
                  development: {
                    mappings: [],
                    settings: {
                      enforce_verification: false,
                      event_type_path: 'body.event',
                      idempotency_key_path: 'body.messageId',
                      preprocess_script: { language: 'javascript', source: 'return event;' },
                      timestamp_path: 'body.timestamp',
                    },
                  },
                },
                name: 'Universal HTTP Source',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:key',
    describeRoute({
      description:
        "Deletes a source by key from every environment in the project, not only the one in the\nrequest. The token needs the `sources:manage` permission in every environment. Sources aren't\nbranched, so the `branch` parameter isn't accepted.\n\nDeleting removes the source's settings in every environment and deactivates its event\nmappings, so its events stop triggering workflows. The workflows themselves are kept. The key\nis freed for a new source. A deleted source can't be restored.\n\nReturns a 422 with the code `source_in_use` while a goal, or a workflow's exit criteria,\nreferences the source in any environment. Archive those goals or remove those exit criteria\nfirst. Returns a 404 when no source has the key.\n",
      operationId: 'deleteSource',
      responses: { '204': { content: { 'application/json': {} }, description: 'No Content' } },
      summary: 'Delete a source',
      tags: ['Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/validate',
    describeRoute({
      description:
        'Validates a reusable request payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
                    description:
                      'Wraps the ReusableRequest response under the `reusable_request` key.',
                    jsonSchemaExamples: [
                      {
                        reusable_request: {
                          created_at: '2021-01-01T00:00:00Z',
                          description: 'Loads a user from the API.',
                          environment: 'development',
                          key: 'fetch-user',
                          name: 'Fetch user',
                          settings: {
                            body: null,
                            headers: [{ key: 'X-API-Key', value: '1234567890' }],
                            method: 'get',
                            query_params: [{ key: 'key', value: 'value' }],
                            response_path: null,
                            signing_key: null,
                            url: 'https://example.com',
                          },
                          sha: 'abc123',
                          type: 'http_fetch',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a reusable request',
      tags: ['Reusable requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reusable_request: ReusableRequestRequestSchema }).annotate({
          description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
          jsonSchemaExamples: [
            {
              reusable_request: {
                description: 'Loads a user from the API.',
                name: 'Fetch user',
                settings: {
                  body: null,
                  headers: [{ key: 'X-API-Key', value: '1234567890' }],
                  method: 'get',
                  query_params: [{ key: 'key', value: 'value' }],
                  response_path: null,
                  signing_key: null,
                  url: 'https://example.com',
                },
                type: 'http_fetch',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/promote',
    describeRoute({
      description: 'Promotes one change to the subsequent environment.',
      operationId: 'promoteOneCommit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    commit: CommitSchema,
                    promote_group: PromoteGroupSchema,
                  }).annotate({
                    description: 'Wraps the Commit response under the `commit` key.',
                    jsonSchemaExamples: [
                      {
                        commit: {
                          author: { email: 'john.doe@example.com', name: 'John Doe' },
                          commit_message: 'This is a commit message',
                          created_at: '2021-01-01T00:00:00Z',
                          environment: 'development',
                          id: '123e4567-e89b-12d3-a456-426614174000',
                          promote_group_id: null,
                          promoted_from_commit_id: null,
                          resource: {
                            identifier: 'my-email-layout',
                            metadata: null,
                            type: 'email_layout',
                          },
                        },
                        promote_group: {
                          actor: { email: 'john.doe@example.com', name: 'John Doe' },
                          commit_count: 3,
                          created_at: '2021-01-01T00:00:00Z',
                          id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
                          source: 'development',
                          source_type: 'environment',
                          to_environment: 'production',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Promote one commit',
      tags: ['Commits'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/headless_accounts/status',
    describeRoute({
      description:
        'Returns whether the headless account is still being set up, waiting to be claimed, claimed by a person, or past its claim window, and the monthly usage limits it has until it is claimed. Agents poll this endpoint to find out when a person has claimed the account.',
      operationId: 'getHeadlessAccountStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HeadlessAccountStatusSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description: 'Returned when the token was not issued for a headless account.',
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when the account is polled more than once a second. The Retry-After header says when to try again.',
                  }),
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: "Get a headless account's status",
      tags: ['Headless accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/message_types/:message_type_key/validate',
    describeRoute({
      description:
        'Validates a message type payload without persisting it.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development.\n',
      operationId: 'validateMessageType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message_type: MessageTypeSchema }).annotate({
                    description: 'Wraps the MessageType response under the `message_type` key.',
                    jsonSchemaExamples: [
                      {
                        message_type: {
                          archived_at: null,
                          created_at: '2021-01-01T00:00:00Z',
                          deleted_at: null,
                          description: 'Email message type',
                          environment: 'development',
                          icon_name: 'email',
                          key: 'email',
                          name: 'Email',
                          owner: 'user',
                          preview: '<div>Hello, world!</div>',
                          semver: '1.0.0',
                          sha: '1234567890',
                          updated_at: '2021-01-01T00:00:00Z',
                          valid: true,
                          variants: [
                            {
                              fields: [
                                {
                                  key: 'text_field',
                                  label: 'My text field',
                                  settings: {
                                    description: 'A description of the text field',
                                    max_length: 100,
                                    min_length: 10,
                                    required: true,
                                  },
                                  type: 'text',
                                },
                              ],
                              key: 'default',
                              name: 'Default',
                            },
                          ],
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate message type',
      tags: ['Message types'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ message_type: MessageTypeRequestSchema }).annotate({
          description: 'Wraps the MessageTypeRequest request under the message_type key.',
          jsonSchemaExamples: [
            {
              message_type: {
                description: 'This is a message type',
                name: 'My Message Type',
                preview: '<div>Hello, world!</div>',
                variants: [
                  {
                    fields: [
                      {
                        key: 'text_field',
                        label: 'My text field',
                        settings: {
                          description: 'A description of the text field',
                          max_length: 100,
                          min_length: 10,
                          required: true,
                        },
                        type: 'text',
                      },
                    ],
                    key: 'default',
                    name: 'Default',
                  },
                ],
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/unarchive',
    describeRoute({
      description:
        "Restores an archived workflow by its original key, with every copy archived alongside it in\nother environments. The token needs the `workflows:manage` permission in every environment\nthat holds a copy of the archived workflow.\n\nThe workflow comes back inactive with its original key, so activate it to run it again. When\nthe key was archived more than once, the most recent archive in the environment is restored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nworkflow uses the key.\n",
      operationId: 'unarchiveWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ workflow: WorkflowSchema }).annotate({
                    description: 'Wraps the Workflow response under the `workflow` key.',
                    jsonSchemaExamples: [
                      {
                        workflow: {
                          active: false,
                          categories: ['marketing', 'black-friday'],
                          conditions: {
                            all: [
                              {
                                argument: 'admin',
                                operator: 'equal_to',
                                variable: 'recipient.role',
                              },
                            ],
                          },
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'This is a dummy workflow for demo purposes.',
                          environment: 'development',
                          key: 'december-16-demo',
                          name: 'december-16-demo',
                          settings: { override_preferences: true },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              channel_type: 'in_app_feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ data.onboarding_url }}',
                                markdown_body:
                                  'Hello **{{ recipient.name }}**. Click here to get started.',
                              },
                              type: 'channel',
                            },
                            {
                              ref: 'delay_1',
                              settings: { delay_for: { unit: 'hours', value: 1 } },
                              type: 'delay',
                            },
                            {
                              channel_key: 'postmark',
                              channel_type: 'email',
                              ref: 'email_1',
                              template: {
                                html_body:
                                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                                settings: { layout_key: 'default' },
                                subject: 'Welcome to {{ vars.app_name }}!',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          trigger_data_json_schema: {
                            properties: { onboarding_url: { type: 'string' } },
                            required: ['onboarding_url'],
                            type: 'object',
                          },
                          trigger_events: [
                            {
                              audience_action_type: 'member_added',
                              audience_key: 'pro-users',
                              type: 'audience',
                            },
                          ],
                          trigger_frequency: 'every_trigger',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels',
    describeRoute({
      description:
        'Returns a paginated list of channels. Note: the list of channels is across the entire account, not scoped to an environment.',
      operationId: 'listChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(ChannelSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Channel. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            archived_at: null,
                            created_at: '2021-01-01T00:00:00Z',
                            custom_icon_url: null,
                            id: '01234567-89ab-cdef-0123-456789abcdef',
                            key: 'my-sendgrid-channel',
                            name: 'My Sendgrid Channel',
                            provider: 'sendgrid',
                            type: 'email',
                            updated_at: '2021-01-01T00:00:00Z',
                            visible_in: ['workflow', 'broadcast'],
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List channels',
      tags: ['Channels'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('environment_settings'))),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug',
    describeRoute({
      description: 'Returns a single environment by the `environment_slug`.',
      operationId: 'getEnvironment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvironmentSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get an environment',
      tags: ['Environments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug',
    describeRoute({
      description:
        "Updates an environment. Omitted fields are left unchanged, and at least one field is required. What can change depends on the environment's `owner`. Environments you create (`user`) can change `name`, `label_color` and `hide_pii_data`. Renaming one also changes its slug, and the response holds the new slug. Later requests must use the new slug, and permission groups that reference the environment are updated to match. Production can change its `name`, but its slug stays `production`. Other Knock-defined environments, such as Development, can only change `label_color` and `hide_pii_data`. Sending them a `name` other than their current one returns an error.",
      operationId: 'updateEnvironment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvironmentSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update an environment',
      tags: ['Environments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateEnvironmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environment_slug',
    describeRoute({
      description:
        "Deletes an environment you created (`owner` is `user`). Every API key in the environment is revoked first, so any integration still using those keys stops working. A deleted environment can't be restored from the API or the dashboard. Knock-defined environments, such as Development and Production, can't be deleted. To delete a branch, use the delete branch endpoint.",
      operationId: 'deleteEnvironment',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete an environment',
      tags: ['Environments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials',
    describeRoute({
      description: 'List all partials for a given environment.',
      operationId: 'listPartials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(PartialSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Partial. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            content: '<p>Hello, world!</p>',
                            description: 'This is a test partial',
                            environment: 'development',
                            icon_name: 'icon-name',
                            input_schema: [
                              {
                                key: 'text_field',
                                label: 'My text field',
                                settings: {
                                  description: 'A description of the text field',
                                  max_length: 100,
                                  min_length: 10,
                                  required: true,
                                },
                                type: 'text',
                              },
                            ],
                            inserted_at: '2021-01-01T00:00:00Z',
                            key: 'my-partial',
                            name: 'My Partial',
                            type: 'html',
                            updated_at: '2021-01-01T00:00:00Z',
                            valid: true,
                            visual_block_enabled: true,
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List partials',
      tags: ['Partials'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers/:provider_id',
    describeRoute({
      description:
        "Returns a channel provider with the settings it takes. This includes providers that existing\nchannels use but new channels can't, which `listChannelProviders` leaves out. Settings marked\n`secret` are write-only: a channel's secret values are never returned.\n\nReturns a 404 when no provider has the id, or when the provider isn't enabled for the account.\n",
      operationId: 'getChannelProvider',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelProviderSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a channel provider',
      tags: ['Channels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/settings',
    describeRoute({
      description:
        "Pauses or resumes a warehouse sync, or changes how often it runs. Settings take effect right away and don't need a publish.",
      operationId: 'updateWarehouseSyncSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
                    description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
                    jsonSchemaExamples: [
                      {
                        warehouse_sync: {
                          change_tracking: { last_modified_column: 'updated_at' },
                          created_at: '2026-10-01T12:00:00Z',
                          description: 'Syncs users from the analytics warehouse',
                          enabled: true,
                          environment: 'development',
                          frequency_minutes: 60,
                          has_unpublished_changes: false,
                          key: 'users',
                          last_failure: null,
                          last_published_at: '2026-11-01T12:00:00Z',
                          mappings: [
                            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
                          ],
                          name: 'Users',
                          primary_key_column: 'id',
                          publish_error: null,
                          sha: 'abc123def456',
                          source: {
                            mode: 'sql',
                            query: 'SELECT id, email, name, updated_at FROM analytics.users',
                          },
                          status: 'live',
                          target: null,
                          target_type: 'user',
                          updated_at: '2026-11-01T12:00:00Z',
                          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
                          warehouse_key: 'analytics',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Update a warehouse sync's settings",
      tags: ['Warehouse syncs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WarehouseSyncSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types/:message_type_key',
    describeRoute({
      description:
        'Retrieve a message type by its key. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
      operationId: 'getMessageType',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageTypeSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get message type',
      tags: ['Message types'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/message_types/:message_type_key',
    describeRoute({
      description:
        'Updates a message type, or creates a new one if it does not yet exist.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development. Requests\nagainst other root environments read and write that same catalog.\n',
      operationId: 'upsertMessageType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message_type: MessageTypeSchema }).annotate({
                    description: 'Wraps the MessageType response under the `message_type` key.',
                    jsonSchemaExamples: [
                      {
                        message_type: {
                          archived_at: null,
                          created_at: '2021-01-01T00:00:00Z',
                          deleted_at: null,
                          description: 'Email message type',
                          environment: 'development',
                          icon_name: 'email',
                          key: 'email',
                          name: 'Email',
                          owner: 'user',
                          preview: '<div>Hello, world!</div>',
                          semver: '1.0.0',
                          sha: '1234567890',
                          updated_at: '2021-01-01T00:00:00Z',
                          valid: true,
                          variants: [
                            {
                              fields: [
                                {
                                  key: 'text_field',
                                  label: 'My text field',
                                  settings: {
                                    description: 'A description of the text field',
                                    max_length: 100,
                                    min_length: 10,
                                    required: true,
                                  },
                                  type: 'text',
                                },
                              ],
                              key: 'default',
                              name: 'Default',
                            },
                          ],
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert message type',
      tags: ['Message types'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ message_type: MessageTypeRequestSchema }).annotate({
          description: 'Wraps the MessageTypeRequest request under the message_type key.',
          jsonSchemaExamples: [
            {
              message_type: {
                description: 'This is a message type',
                name: 'My Message Type',
                preview: '<div>Hello, world!</div>',
                variants: [
                  {
                    fields: [
                      {
                        key: 'text_field',
                        label: 'My text field',
                        settings: {
                          description: 'A description of the text field',
                          max_length: 100,
                          min_length: 10,
                          required: true,
                        },
                        type: 'text',
                      },
                    ],
                    key: 'default',
                    name: 'Default',
                  },
                ],
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members/:id',
    describeRoute({
      description: 'Returns a single member by their ID.',
      operationId: 'getMember',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MemberSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a member',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/members/:id',
    describeRoute({
      description: 'Removes a member from the account.',
      operationId: 'removeMember',
      responses: { '204': { description: 'No Content' } },
      summary: 'Remove a member',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences/:audience_key',
    describeRoute({
      description: 'Retrieve an audience by its key in a given environment.',
      operationId: 'getAudience',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AudienceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get an audience',
      tags: ['Audiences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key',
    describeRoute({
      description:
        'Updates an audience of a given key, or creates a new one if it does not yet exist.',
      operationId: 'upsertAudience',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ audience: AudienceSchema }).annotate({
                    description: 'Wraps the Audience response under the `audience` key.',
                    jsonSchemaExamples: [
                      {
                        audience: {
                          created_at: '2024-01-15T10:30:00Z',
                          description: 'Customers who signed up in the last 30 days.',
                          environment: 'development',
                          key: 'new-customers',
                          name: 'New customers',
                          segments: [
                            {
                              conditions: [
                                {
                                  argument: '30_days_ago',
                                  operator: 'greater_than',
                                  property: 'recipient.created_at',
                                },
                              ],
                            },
                          ],
                          sha: 'a1b2c3d4e5f6',
                          type: 'dynamic',
                          updated_at: '2024-06-20T14:45:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert an audience',
      tags: ['Audiences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ audience: AudienceRequestSchema }).annotate({
          description: 'Wraps the AudienceRequest request under the audience key.',
          jsonSchemaExamples: [
            {
              audience: {
                description: 'Users on the premium plan',
                name: 'Premium users',
                segments: [
                  {
                    conditions: [
                      { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
                    ],
                  },
                ],
                type: 'dynamic',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:audience_key',
    describeRoute({
      description: 'Archives a given audience across all environments.',
      operationId: 'archiveAudience',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from archiving an audience.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive an audience',
      tags: ['Audiences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    describeRoute({
      description: 'Returns a paginated list of outbound webhooks for a given environment.',
      operationId: 'listWebhooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(WebhookSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Webhook. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            active: true,
                            created_at: '2021-01-01T00:00:00Z',
                            description: 'My webhook endpoint',
                            event_types: ['message.sent', 'message.delivered'],
                            id: '01234567-89ab-cdef-0123-456789abcdef',
                            updated_at: '2021-01-01T00:00:00Z',
                            url: 'https://example.com/webhooks',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List webhooks',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          event_type: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    describeRoute({
      description:
        'Creates a new outbound webhook in the given environment. The response includes\nthe `secret_key` which is only revealed at creation time.\n',
      operationId: 'createWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ webhook: WebhookSchema }).annotate({
                    description: 'Wraps the Webhook response under the `webhook` key.',
                    jsonSchemaExamples: [
                      {
                        webhook: {
                          active: true,
                          created_at: '2021-01-01T00:00:00Z',
                          description: 'My webhook endpoint',
                          event_types: ['message.sent', 'message.delivered'],
                          id: '01234567-89ab-cdef-0123-456789abcdef',
                          updated_at: '2021-01-01T00:00:00Z',
                          url: 'https://example.com/webhooks',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook: WebhookRequestSchema }).annotate({
          description: 'Wraps the WebhookRequest request under the webhook key.',
          jsonSchemaExamples: [
            {
              webhook: {
                active: true,
                description: 'My webhook endpoint',
                event_types: ['message.sent', 'message.delivered'],
                url: 'https://example.com/webhooks',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to a partial in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the partial unchanged when it has no uncommitted changes. Returns a 422 when the\npartial has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardPartialChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ partial: PartialSchema }).annotate({
                    description: 'Wraps the Partial response under the `partial` key.',
                    jsonSchemaExamples: [
                      {
                        partial: {
                          content: '<p>Hello, world!</p>',
                          description: 'This is a test partial',
                          environment: 'development',
                          icon_name: 'icon-name',
                          input_schema: [
                            {
                              key: 'text_field',
                              label: 'My text field',
                              settings: {
                                description: 'A description of the text field',
                                max_length: 100,
                                min_length: 10,
                                required: true,
                              },
                              type: 'text',
                            },
                          ],
                          inserted_at: '2021-01-01T00:00:00Z',
                          key: 'my-partial',
                          name: 'My Partial',
                          type: 'html',
                          updated_at: '2021-01-01T00:00:00Z',
                          valid: true,
                          visual_block_enabled: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard a partial's uncommitted changes",
      tags: ['Partials'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preference_center',
    describeRoute({
      description: 'Returns the preference center configuration for the given environment.',
      operationId: 'getPreferenceCenter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    config: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'The preference center configuration document.',
                      }),
                    ),
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the preference center is enabled for recipients.',
                      }),
                    ),
                  }).annotate({
                    description: 'The preference center configuration for a single environment.',
                    jsonSchemaExamples: [
                      {
                        config: {
                          body: 'Select which communications you’d like to receive from us.',
                          rows: [
                            {
                              description: 'Receive promotional and non-essential notifications.',
                              name: 'Commercial messages',
                              type: 'commercial_subscribed',
                            },
                          ],
                          show_account_name: true,
                          title: 'Manage preferences',
                        },
                        enabled: true,
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get preference center configuration',
      tags: ['Preference center'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_center',
    describeRoute({
      description:
        'Creates or updates the preference center configuration for the given environment.',
      operationId: 'upsertPreferenceCenter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    config: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'The preference center configuration document.',
                      }),
                    ),
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the preference center is enabled for recipients.',
                      }),
                    ),
                  }).annotate({
                    description: 'The preference center configuration for a single environment.',
                    jsonSchemaExamples: [
                      {
                        config: {
                          body: 'Select which communications you’d like to receive from us.',
                          rows: [
                            {
                              description: 'Receive promotional and non-essential notifications.',
                              name: 'Commercial messages',
                              type: 'commercial_subscribed',
                            },
                          ],
                          show_account_name: true,
                          title: 'Manage preferences',
                        },
                        enabled: true,
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert preference center configuration',
      tags: ['Preference center'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.Struct({}).annotate({
            description: 'The preference center configuration document.',
          }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the preference center is enabled for recipients.',
            }),
          ),
        }).annotate({
          description: 'A preference center configuration payload.',
          jsonSchemaExamples: [
            {
              config: {
                body: 'Select which communications you’d like to receive from us.',
                rows: [
                  {
                    description: 'Receive promotional and non-essential notifications.',
                    name: 'Commercial messages',
                    type: 'commercial_subscribed',
                  },
                ],
                show_account_name: true,
                title: 'Manage preferences',
              },
              enabled: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/revert',
    describeRoute({
      description:
        'Reverts a commit in the given environment. Creates and commits a new version of the\nresource that matches its version before the commit, and returns that new commit.\nUncommitted changes to the resource are discarded.\n\nMost resources can only be reverted in the development environment or a branch, unless\nwrites are allowed in every environment.\n',
      operationId: 'revertCommit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ commit: CommitSchema }).annotate({
                    description:
                      'The response from reverting a commit, with the new commit under `commit`.',
                    jsonSchemaExamples: [
                      {
                        commit: {
                          author: { email: 'john.doe@example.com', name: 'John Doe' },
                          commit_message: 'This is a commit message',
                          created_at: '2021-01-01T00:00:00Z',
                          environment: 'development',
                          id: '123e4567-e89b-12d3-a456-426614174000',
                          promote_group_id: null,
                          promoted_from_commit_id: null,
                          resource: {
                            identifier: 'my-email-layout',
                            metadata: null,
                            type: 'email_layout',
                          },
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Revert a commit',
      tags: ['Commits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits',
    describeRoute({
      description:
        'Returns a paginated list of commits in a given environment. The commits are ordered from most recent first.',
      operationId: 'listCommits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(CommitSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Commit. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            author: { email: 'john.doe@example.com', name: 'John Doe' },
                            commit_message: 'This is a commit message',
                            created_at: '2021-01-01T00:00:00Z',
                            environment: 'development',
                            id: '123e4567-e89b-12d3-a456-426614174000',
                            promote_group_id: null,
                            promoted_from_commit_id: null,
                            resource: {
                              identifier: 'my-email-layout',
                              metadata: null,
                              type: 'email_layout',
                            },
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List commits',
      tags: ['Commits'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          promoted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
                      'audience',
                      'email_layout',
                      'guide',
                      'message_type',
                      'partial',
                      'reusable_request',
                      'translation',
                      'workflow',
                    ]),
                  ),
                ),
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
          promote_group_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          promoted_from_environment: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits',
    describeRoute({
      description:
        'Commit all changes across all resources in the given environment. When writes\nare limited to development, this endpoint accepts the development environment.\n',
      operationId: 'commitAllChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the commit operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from committing all changes.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Commit all changes',
      tags: ['Commits'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
                      'audience',
                      'email_layout',
                      'guide',
                      'message_type',
                      'partial',
                      'reusable_request',
                      'translation',
                      'workflow',
                    ]),
                  ),
                ),
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts/claim',
    describeRoute({
      description:
        "Starts handing the account to a person. Returns a link and a six-digit code for the agent to show that person. They open the link, sign in with the email given here, and type the code to become the account's owner. The service token keeps working afterwards. Starting a new claim replaces the previous link and code.",
      operationId: 'claimHeadlessAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HeadlessAccountClaimSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description: 'Returned when the token was not issued for a headless account.',
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when the account is already claimed, or is still being set up.',
                  }),
                ),
              ),
            },
          },
          description: 'Conflict',
        },
        '410': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description: 'Returned when the claim window has closed.',
                  }),
                ),
              ),
            },
          },
          description: 'Gone',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when the email is missing or is not a valid email address.',
                  }),
                ),
              ),
            },
          },
          description: 'Unprocessable Entity',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when too many claims were started. The Retry-After header says when to try again.',
                  }),
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when headless accounts are turned off. The Retry-After header says when to try again.',
                  }),
                ),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Start claiming a headless account',
      tags: ['Headless accounts'],
    }),
    validator('json', Schema.toStandardSchemaV1(HeadlessAccountClaimRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses/:warehouse_key',
    describeRoute({
      description: 'Retrieve a warehouse by its key.',
      operationId: 'getWarehouse',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WarehouseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a warehouse',
      tags: ['Warehouses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/summary',
    describeRoute({
      description:
        'Returns a snapshot of the current draft invoice for the account, including amount due, plan, per-metric usage, and remaining credit blocks.',
      operationId: 'getBillingSummary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillingSummarySchema)),
            },
          },
          description: 'OK',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned when the account exceeds one request per second for this endpoint.',
                  }),
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Get billing summary',
      tags: ['Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs',
    describeRoute({
      description: 'Returns a paginated list of warehouse syncs for the given environment.',
      operationId: 'listWarehouseSyncs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(WarehouseSyncSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of WarehouseSync. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            change_tracking: { last_modified_column: 'updated_at' },
                            created_at: '2026-10-01T12:00:00Z',
                            description: 'Syncs users from the analytics warehouse',
                            enabled: true,
                            environment: 'development',
                            frequency_minutes: 60,
                            has_unpublished_changes: false,
                            key: 'users',
                            last_failure: null,
                            last_published_at: '2026-11-01T12:00:00Z',
                            mappings: [
                              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                              {
                                on_null: 'set_null',
                                source_column: 'email',
                                target_field: 'email',
                              },
                              { on_null: 'preserve', source_column: 'name', target_field: 'name' },
                            ],
                            name: 'Users',
                            primary_key_column: 'id',
                            publish_error: null,
                            sha: 'abc123def456',
                            source: {
                              mode: 'sql',
                              query: 'SELECT id, email, name, updated_at FROM analytics.users',
                            },
                            status: 'live',
                            target: null,
                            target_type: 'user',
                            updated_at: '2026-11-01T12:00:00Z',
                            version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
                            warehouse_key: 'analytics',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List warehouse syncs',
      tags: ['Warehouse syncs'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas/:item_type',
    describeRoute({
      description:
        'Retrieve the configuration for an item schema (`user`, `tenant`, or `object`) in a given environment, including all of its configured properties.',
      operationId: 'getSchema',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Get an item schema',
      tags: ['Schemas'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type',
    describeRoute({
      description:
        "Applies changes for the item schema properties in the request. Omitted properties are left unchanged; hide a property with `visible: false` rather than removing it. The required permissions depend on what changes: changing a property's display settings (`visible`/`description`) requires `item_schemas:manage`; changing a property's type or example, or adding a property, requires `item_schemas:edit`. Adding a property that is already hidden or already has a description requires both.",
      operationId: 'upsertSchema',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert item schema properties',
      tags: ['Schemas'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/cancel',
    describeRoute({
      description:
        'Cancels sending a scheduled broadcast. The broadcast will return to draft status.\n',
      operationId: 'cancelBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ broadcast: BroadcastSchema }).annotate({
                    description: 'Wraps the Broadcast response under the `broadcast` key.',
                    jsonSchemaExamples: [
                      {
                        broadcast: {
                          categories: ['marketing', 'promotions'],
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'Holiday promotion broadcast for December',
                          environment: 'development',
                          key: 'december-promotion',
                          name: 'December Promotion',
                          scheduled_at: null,
                          sent_at: null,
                          settings: { is_commercial: true, override_preferences: false },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          status: 'draft',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ vars.app_url }}',
                                markdown_body: 'Hello **{{ recipient.name }}**',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['in-review'],
                          target_audience_key: 'premium-users',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Cancel a scheduled broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests',
    describeRoute({
      description: 'Returns a paginated list of reusable requests for an environment.',
      operationId: 'listReusableRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(ReusableRequestSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of ReusableRequest. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            created_at: '2021-01-01T00:00:00Z',
                            description: 'Loads a user from the API.',
                            environment: 'development',
                            key: 'fetch-user',
                            name: 'Fetch user',
                            settings: {
                              body: null,
                              headers: [{ key: 'X-API-Key', value: '1234567890' }],
                              method: 'get',
                              query_params: [{ key: 'key', value: 'value' }],
                              response_path: null,
                              signing_key: null,
                              url: 'https://example.com',
                            },
                            sha: 'abc123',
                            type: 'http_fetch',
                            updated_at: '2021-01-01T00:00:00Z',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List reusable requests',
      tags: ['Reusable requests'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug/defaults',
    describeRoute({
      description:
        'Returns the default settings for an environment. When no defaults have been set, `preference_set` and both timestamps are `null`.',
      operationId: 'getEnvironmentDefaults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnvironmentDefaultsSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get environment defaults',
      tags: ['Environments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['production'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug/defaults',
    describeRoute({
      description:
        'Creates or replaces the default settings for an environment. The change applies to the environment immediately, including production. It is not committed or promoted, and concurrent writes are last-write-wins. The `preference_set` replaces any existing set in full, and `null` clears it.',
      operationId: 'upsertEnvironmentDefaults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnvironmentDefaultsSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert environment defaults',
      tags: ['Environments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['production'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpsertEnvironmentDefaultsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches',
    describeRoute({
      description:
        'Returns a paginated list of branches. The branches will be returned in order of their last commit time (newest first).',
      operationId: 'listBranches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(BranchSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Branch. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            created_at: '2022-10-31T19:59:03Z',
                            deleted_at: null,
                            last_commit_at: '2022-10-31T19:59:03Z',
                            slug: 'feature-branch',
                            updated_at: '2022-10-31T19:59:03Z',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List branches',
      tags: ['Branches'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/unarchive',
    describeRoute({
      description:
        "Restores an archived partial by its original key, with every copy archived alongside it in\nother environments. The token needs the `partials:manage` permission in every environment\nthat holds a copy of the archived partial.\n\nWhen the key was archived more than once, the most recent archive in the environment is\nrestored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\npartial uses the key.\n",
      operationId: 'unarchivePartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ partial: PartialSchema }).annotate({
                    description: 'Wraps the Partial response under the `partial` key.',
                    jsonSchemaExamples: [
                      {
                        partial: {
                          content: '<p>Hello, world!</p>',
                          description: 'This is a test partial',
                          environment: 'development',
                          icon_name: 'icon-name',
                          input_schema: [
                            {
                              key: 'text_field',
                              label: 'My text field',
                              settings: {
                                description: 'A description of the text field',
                                max_length: 100,
                                min_length: 10,
                                required: true,
                              },
                              type: 'text',
                            },
                          ],
                          inserted_at: '2021-01-01T00:00:00Z',
                          key: 'my-partial',
                          name: 'My Partial',
                          type: 'html',
                          updated_at: '2021-01-01T00:00:00Z',
                          valid: true,
                          visual_block_enabled: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a partial',
      tags: ['Partials'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests/:reusable_request_key',
    describeRoute({
      description: 'Retrieves a reusable request by its key.',
      operationId: 'getReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReusableRequestSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a reusable request',
      tags: ['Reusable requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key',
    describeRoute({
      description:
        "Updates a reusable request of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
                    description:
                      'Wraps the ReusableRequest response under the `reusable_request` key.',
                    jsonSchemaExamples: [
                      {
                        reusable_request: {
                          created_at: '2021-01-01T00:00:00Z',
                          description: 'Loads a user from the API.',
                          environment: 'development',
                          key: 'fetch-user',
                          name: 'Fetch user',
                          settings: {
                            body: null,
                            headers: [{ key: 'X-API-Key', value: '1234567890' }],
                            method: 'get',
                            query_params: [{ key: 'key', value: 'value' }],
                            response_path: null,
                            signing_key: null,
                            url: 'https://example.com',
                          },
                          sha: 'abc123',
                          type: 'http_fetch',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a reusable request',
      tags: ['Reusable requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reusable_request: ReusableRequestRequestSchema }).annotate({
          description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
          jsonSchemaExamples: [
            {
              reusable_request: {
                description: 'Loads a user from the API.',
                name: 'Fetch user',
                settings: {
                  body: null,
                  headers: [{ key: 'X-API-Key', value: '1234567890' }],
                  method: 'get',
                  query_params: [{ key: 'key', value: 'value' }],
                  response_path: null,
                  signing_key: null,
                  url: 'https://example.com',
                },
                type: 'http_fetch',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reusable_requests/:reusable_request_key',
    describeRoute({
      description: 'Archives a reusable request by key across all environments.',
      operationId: 'archiveReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from archiving a reusable request.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a reusable request',
      tags: ['Reusable requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preference_categories',
    describeRoute({
      description:
        "Returns all preference categories in the project's catalog, ordered by name. Preference categories are project-scoped and not tied to an environment.",
      operationId: 'listPreferenceCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreferenceCategoriesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List preference categories',
      tags: ['Preference categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audit_logs',
    describeRoute({
      description:
        "Returns a paginated list of audit log entries for the current account, across every environment and branch, including account-level entries that have no environment. Entries are ordered from most recent first.\n\nThe list includes user-visible changes and environment merges. Commits are returned by the commits endpoint. Entries outside the account's data retention window are omitted.\n",
      operationId: 'listAuditLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(AuditLogSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of AuditLog. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            action: 'workflow.updated',
                            actor: {
                              email: 'ada@example.com',
                              id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
                              name: 'Ada Lovelace',
                            },
                            agent_session_id: null,
                            environment: 'development',
                            id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
                            inserted_at: '2026-10-15T18:04:00Z',
                            ip_address: '203.0.113.10',
                            location: { city: 'New York', country_code: 'US', region_code: 'NY' },
                            project_id: '11111111-2222-3333-4444-555555555555',
                            request_id: 'req_01HZX',
                            request_source: 'dashboard',
                            resource: {
                              id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
                              identifier: 'welcome',
                              type: 'workflow',
                            },
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List audit logs',
      tags: ['Audit logs'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          action: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          actor_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
              ),
            ]),
          ),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'account',
                'account_user',
                'api_key',
                'asset',
                'audience',
                'broadcast',
                'channel',
                'channel_group',
                'email_layout',
                'environment',
                'environment_defaults',
                'event_action_mapping',
                'external_audience',
                'goal',
                'guide',
                'guide_group',
                'invite',
                'member',
                'message_type',
                'object',
                'partial',
                'permission_group',
                'preference_category',
                'preference_center',
                'preference_center_domain',
                'reusable_request',
                'service_token',
                'signing_key',
                'source',
                'subscription',
                'tag',
                'translation',
                'user',
                'variable',
                'view',
                'webhook',
                'workflow',
              ]),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
                      'account',
                      'account_user',
                      'api_key',
                      'asset',
                      'audience',
                      'broadcast',
                      'channel',
                      'channel_group',
                      'email_layout',
                      'environment',
                      'environment_defaults',
                      'event_action_mapping',
                      'external_audience',
                      'goal',
                      'guide',
                      'guide_group',
                      'invite',
                      'member',
                      'message_type',
                      'object',
                      'partial',
                      'permission_group',
                      'preference_category',
                      'preference_center',
                      'preference_center_domain',
                      'reusable_request',
                      'service_token',
                      'signing_key',
                      'source',
                      'subscription',
                      'tag',
                      'translation',
                      'user',
                      'variable',
                      'view',
                      'webhook',
                      'workflow',
                    ]),
                  ),
                ),
              ),
            ]),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts/:email_layout_key',
    describeRoute({
      description: 'Retrieve an email layout by its key, in a given environment.',
      operationId: 'getEmailLayout',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailLayoutSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get email layout',
      tags: ['Email layouts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key',
    describeRoute({
      description:
        "Updates an email layout, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertEmailLayout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ email_layout: EmailLayoutSchema }).annotate({
                    description: 'Wraps the EmailLayout response under the `email_layout` key.',
                    jsonSchemaExamples: [
                      {
                        email_layout: {
                          branding_overrides: {
                            dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                            dark_primary_color: '#1A1A2E',
                            dark_primary_color_contrast: '#FFFFFF',
                            primary_color: '#4F46E5',
                            primary_color_contrast: '#FFFFFF',
                          },
                          created_at: '2021-01-01T00:00:00Z',
                          environment: 'development',
                          footer_links: [{ text: 'Example', url: 'http://example.com' }],
                          html_layout: '<html><body>Hello, world!</body></html>',
                          key: 'transactional',
                          name: 'Transactional',
                          sha: '1234567890',
                          text_layout: 'Hello, world!',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert email layout',
      tags: ['Email layouts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_layout: EmailLayoutRequestSchema }).annotate({
          description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
          jsonSchemaExamples: [
            {
              email_layout: {
                branding_overrides: {
                  dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                  dark_primary_color: '#1A1A2E',
                  dark_primary_color_contrast: '#FFFFFF',
                  primary_color: '#4F46E5',
                  primary_color_contrast: '#FFFFFF',
                },
                footer_links: [{ text: 'Example', url: 'http://example.com' }],
                html_layout: '<html><body>Hello, world!</body></html>',
                name: 'Transactional',
                text_layout: 'Hello, world!',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    describeRoute({
      description:
        "Attaches the goal to a workflow, guide, or broadcast in the given environment, or updates its attribution window. The attachment goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Workflows and guides must have been committed in the environment, and broadcasts must not have been sent. A resource holds one goal, so this replaces any other goal attached to it.",
      operationId: 'attachGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ attachment: GoalResourceAttachmentSchema }).annotate({
                    description:
                      'Wraps the GoalResourceAttachment response under the `attachment` key.',
                    jsonSchemaExamples: [
                      {
                        attachment: {
                          attribution_window_days: 7,
                          goal_key: 'trial-conversion',
                          resource_key: 'trial-onboarding',
                          resource_type: 'workflow',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Attach a goal',
      tags: ['Goals'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']),
          resource_key: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attachment: GoalAttachmentRequestSchema }).annotate({
          description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
          jsonSchemaExamples: [{ attachment: { attribution_window_days: 7 } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    describeRoute({
      description:
        "Detaches the goal from a workflow, guide, or broadcast in the given environment. The change goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Returns 404 when the goal isn't attached to the resource.",
      operationId: 'detachGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the detach operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from detaching a goal.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Detach a goal',
      tags: ['Goals'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']),
          resource_key: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/run',
    describeRoute({
      description:
        'Runs the current version of a broadcast for the provided recipient without publishing the broadcast.',
      operationId: 'runBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BroadcastRunResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Run a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BroadcastRunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partials/preview',
    describeRoute({
      description:
        'Renders a partial in isolation, without requiring the partial to be persisted in Knock.\n\nUseful for iterating on a partial locally and seeing how it renders against\nsample data.\n',
      operationId: 'previewPartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreviewPartialResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Preview a partial',
      tags: ['Partials'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PreviewPartialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assets/uploads',
    describeRoute({
      description:
        'Returns a time-limited URL for uploading an asset file. PUT the file bytes to upload_url with Content-Type and Content-Length from this response, then create the asset with the returned key. This request does not store an asset. Assets are account-wide and do not require an environment parameter.',
      operationId: 'requestAssetUpload',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetUploadSchema)) },
          },
          description: 'Created',
        },
      },
      summary: 'Request an asset upload',
      tags: ['Assets'],
    }),
    validator('json', Schema.toStandardSchemaV1(AssetUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses',
    describeRoute({
      description:
        "Returns a paginated list of the project's warehouses. Warehouses are shared by every environment.",
      operationId: 'listWarehouses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(WarehouseSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Warehouse. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            connection_error: null,
                            connection_settings: {
                              database: 'ANALYTICS',
                              host: 'acme.snowflakecomputing.com',
                              port: 443,
                              username: 'KNOCK',
                            },
                            connection_status: 'connected',
                            created_at: '2026-10-01T12:00:00Z',
                            key: 'analytics',
                            last_tested_at: '2026-11-01T12:00:00Z',
                            name: 'Analytics',
                            type: 'snowflake',
                            updated_at: '2026-11-01T12:00:00Z',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List warehouses',
      tags: ['Warehouses'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key/validate',
    describeRoute({
      description:
        'Validates an email layout payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateEmailLayout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ email_layout: EmailLayoutSchema }).annotate({
                    description: 'Wraps the EmailLayout response under the `email_layout` key.',
                    jsonSchemaExamples: [
                      {
                        email_layout: {
                          branding_overrides: {
                            dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                            dark_primary_color: '#1A1A2E',
                            dark_primary_color_contrast: '#FFFFFF',
                            primary_color: '#4F46E5',
                            primary_color_contrast: '#FFFFFF',
                          },
                          created_at: '2021-01-01T00:00:00Z',
                          environment: 'development',
                          footer_links: [{ text: 'Example', url: 'http://example.com' }],
                          html_layout: '<html><body>Hello, world!</body></html>',
                          key: 'transactional',
                          name: 'Transactional',
                          sha: '1234567890',
                          text_layout: 'Hello, world!',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate email layout',
      tags: ['Email layouts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_layout: EmailLayoutRequestSchema }).annotate({
          description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
          jsonSchemaExamples: [
            {
              email_layout: {
                branding_overrides: {
                  dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                  dark_primary_color: '#1A1A2E',
                  dark_primary_color_contrast: '#FFFFFF',
                  primary_color: '#4F46E5',
                  primary_color_contrast: '#FFFFFF',
                },
                footer_links: [{ text: 'Example', url: 'http://example.com' }],
                html_layout: '<html><body>Hello, world!</body></html>',
                name: 'Transactional',
                text_layout: 'Hello, world!',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/unarchive',
    describeRoute({
      description:
        "Unarchives a reusable request by key, with every copy archived alongside it in other\nenvironments.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live reusable request\nuses the key.\n",
      operationId: 'unarchiveReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
                    description:
                      'Wraps the ReusableRequest response under the `reusable_request` key.',
                    jsonSchemaExamples: [
                      {
                        reusable_request: {
                          created_at: '2021-01-01T00:00:00Z',
                          description: 'Loads a user from the API.',
                          environment: 'development',
                          key: 'fetch-user',
                          name: 'Fetch user',
                          settings: {
                            body: null,
                            headers: [{ key: 'X-API-Key', value: '1234567890' }],
                            method: 'get',
                            query_params: [{ key: 'key', value: 'value' }],
                            response_path: null,
                            signing_key: null,
                            url: 'https://example.com',
                          },
                          sha: 'abc123',
                          type: 'http_fetch',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a reusable request',
      tags: ['Reusable requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members',
    describeRoute({
      description:
        'Returns a paginated list of members for the current account. Optionally filter by role.',
      operationId: 'listMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(MemberSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Member. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            created_at: '2024-01-15T10:30:00Z',
                            id: 'd4b8e8e0-1234-5678-9abc-def012345678',
                            role: 'admin',
                            updated_at: '2024-06-20T14:45:00Z',
                            user: {
                              avatar_url: 'https://www.gravatar.com/avatar/abc123',
                              created_at: '2024-01-10T08:00:00Z',
                              email: 'jane@example.com',
                              id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
                              name: 'Jane Doe',
                              updated_at: '2024-06-18T12:00:00Z',
                            },
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List members',
      tags: ['Members'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    describeRoute({
      description: 'Generates a rendered template for a given channel step in a workflow.',
      operationId: 'previewWorkflowTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreviewWorkflowTemplateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Preview a workflow template',
      tags: ['Workflows'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow_key: Schema.String, step_ref: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PreviewWorkflowTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code/validate',
    describeRoute({
      description:
        'Validates a translation payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateTranslation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ translation: TranslationSchema }).annotate({
                    description: 'Wraps the Translation response under the `translation` key.',
                    jsonSchemaExamples: [
                      {
                        translation: {
                          content: '{"hello":"Hello, world!"}',
                          format: 'json',
                          inserted_at: '2021-01-01T00:00:00Z',
                          locale_code: 'en',
                          namespace: 'my_app',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate translation',
      tags: ['Translations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation: TranslationRequestSchema }).annotate({
          description: 'Wraps the TranslationRequest request under the translation key.',
          jsonSchemaExamples: [
            { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key/runs',
    describeRoute({
      description: 'Returns the most recent runs of a warehouse sync, newest first.',
      operationId: 'listWarehouseSyncRuns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(WarehouseSyncRunSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            ended_at: '2026-11-01T12:02:30Z',
                            error: null,
                            id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
                            load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
                            records_errored: 0,
                            records_processed: 1200,
                            rows_applied: 1200,
                            rows_failed: 0,
                            started_at: '2026-11-01T12:00:05Z',
                            status: 'completed',
                            submitted_at: '2026-11-01T12:00:00Z',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List warehouse sync runs',
      tags: ['Warehouse syncs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_categories/:name',
    describeRoute({
      description:
        'Creates a preference category by name. If a non-archived category with the same name already exists, returns the existing category.',
      operationId: 'upsertPreferenceCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ preference_category: PreferenceCategorySchema }).annotate({
                    description:
                      'Wraps the PreferenceCategory response under the `preference_category` key.',
                    jsonSchemaExamples: [
                      {
                        preference_category: {
                          created_at: '2021-01-01T00:00:00Z',
                          name: 'billing',
                          updated_at: '2021-01-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a preference category',
      tags: ['Preference categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/preference_categories/:name',
    describeRoute({
      description: 'Archives a preference category by name.',
      operationId: 'deletePreferenceCategory',
      responses: { '204': { content: { 'application/json': {} }, description: 'No Content' } },
      summary: 'Delete a preference category',
      tags: ['Preference categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/branches/:branch_slug/rebase',
    describeRoute({
      description:
        'Rebases a branch onto the development environment, bringing in new and updated resources while preserving commits made on the branch.',
      operationId: 'rebaseBranch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BranchSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Rebase a branch',
      tags: ['Branches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts',
    describeRoute({
      description:
        'Returns a paginated list of broadcasts available in a given environment. The broadcasts are returned ordered by creation time (newest first).',
      operationId: 'listBroadcasts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(BroadcastSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Broadcast. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            categories: ['marketing', 'promotions'],
                            created_at: '2022-12-16T19:07:50.027113Z',
                            description: 'Holiday promotion broadcast for December',
                            environment: 'development',
                            key: 'december-promotion',
                            name: 'December Promotion',
                            scheduled_at: null,
                            sent_at: null,
                            settings: { is_commercial: true, override_preferences: false },
                            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                            status: 'draft',
                            steps: [
                              {
                                channel_key: 'in-app-feed',
                                description: 'Main in-app feed',
                                name: 'In-app step',
                                ref: 'in_app_feed_1',
                                template: {
                                  action_url: '{{ vars.app_url }}',
                                  markdown_body: 'Hello **{{ recipient.name }}**',
                                },
                                type: 'channel',
                              },
                            ],
                            tags: ['in-review'],
                            target_audience_key: 'premium-users',
                            updated_at: '2023-02-08T22:15:19.846681Z',
                            valid: true,
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List broadcasts',
      tags: ['Broadcasts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    describeRoute({
      description:
        'Returns a paginated list of workflows available in a given environment. The workflows are returned alphabetically by `key`.',
      operationId: 'listWorkflows',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(WorkflowSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of Workflow. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            active: false,
                            categories: ['marketing', 'black-friday'],
                            conditions: {
                              all: [
                                {
                                  argument: 'admin',
                                  operator: 'equal_to',
                                  variable: 'recipient.role',
                                },
                              ],
                            },
                            created_at: '2022-12-16T19:07:50.027113Z',
                            description: 'This is a dummy workflow for demo purposes.',
                            environment: 'development',
                            key: 'december-16-demo',
                            name: 'december-16-demo',
                            settings: { override_preferences: true },
                            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                            steps: [
                              {
                                channel_key: 'in-app-feed',
                                channel_type: 'in_app_feed',
                                description: 'Main in-app feed',
                                name: 'In-app step',
                                ref: 'in_app_feed_1',
                                template: {
                                  action_url: '{{ data.onboarding_url }}',
                                  markdown_body:
                                    'Hello **{{ recipient.name }}**. Click here to get started.',
                                },
                                type: 'channel',
                              },
                              {
                                ref: 'delay_1',
                                settings: { delay_for: { unit: 'hours', value: 1 } },
                                type: 'delay',
                              },
                              {
                                channel_key: 'postmark',
                                channel_type: 'email',
                                ref: 'email_1',
                                template: {
                                  html_body:
                                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                                  settings: { layout_key: 'default' },
                                  subject: 'Welcome to {{ vars.app_name }}!',
                                },
                                type: 'channel',
                              },
                            ],
                            tags: ['onboarding', 'growth'],
                            trigger_data_json_schema: {
                              properties: { onboarding_url: { type: 'string' } },
                              required: ['onboarding_url'],
                              type: 'object',
                            },
                            trigger_events: [
                              {
                                audience_action_type: 'member_added',
                                audience_key: 'pro-users',
                                type: 'audience',
                              },
                            ],
                            trigger_frequency: 'every_trigger',
                            updated_at: '2023-02-08T22:15:19.846681Z',
                            valid: true,
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List workflows',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to a workflow in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the workflow unchanged when it has no uncommitted changes. Returns a 422 when the\nworkflow has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardWorkflowChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ workflow: WorkflowSchema }).annotate({
                    description: 'Wraps the Workflow response under the `workflow` key.',
                    jsonSchemaExamples: [
                      {
                        workflow: {
                          active: false,
                          categories: ['marketing', 'black-friday'],
                          conditions: {
                            all: [
                              {
                                argument: 'admin',
                                operator: 'equal_to',
                                variable: 'recipient.role',
                              },
                            ],
                          },
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'This is a dummy workflow for demo purposes.',
                          environment: 'development',
                          key: 'december-16-demo',
                          name: 'december-16-demo',
                          settings: { override_preferences: true },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              channel_type: 'in_app_feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ data.onboarding_url }}',
                                markdown_body:
                                  'Hello **{{ recipient.name }}**. Click here to get started.',
                              },
                              type: 'channel',
                            },
                            {
                              ref: 'delay_1',
                              settings: { delay_for: { unit: 'hours', value: 1 } },
                              type: 'delay',
                            },
                            {
                              channel_key: 'postmark',
                              channel_type: 'email',
                              ref: 'email_1',
                              template: {
                                html_body:
                                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                                settings: { layout_key: 'default' },
                                subject: 'Welcome to {{ vars.app_name }}!',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          trigger_data_json_schema: {
                            properties: { onboarding_url: { type: 'string' } },
                            required: ['onboarding_url'],
                            type: 'object',
                          },
                          trigger_events: [
                            {
                              audience_action_type: 'member_added',
                              audience_key: 'pro-users',
                              type: 'audience',
                            },
                          ],
                          trigger_frequency: 'every_trigger',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard a workflow's uncommitted changes",
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/validate',
    describeRoute({
      description:
        'Validates a guide payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ guide: GuideSchema }).annotate({
                    description: 'Wraps the Guide response under the `guide` key.',
                    jsonSchemaExamples: [
                      {
                        guide: {
                          activation_url_patterns: [
                            { directive: 'allow', pathname: '/dashboard/*' },
                          ],
                          active: true,
                          archived_at: null,
                          channel_key: 'in-app-guide',
                          created_at: '2024-01-01T00:00:00Z',
                          description: 'A guide to help users get started with the application',
                          environment: 'development',
                          key: 'getting-started',
                          name: 'Getting Started Guide',
                          semver: '0.0.1',
                          sha: '1234567890',
                          steps: [
                            {
                              name: 'Welcome to the App',
                              ref: 'welcome-step',
                              schema_key: 'tooltip',
                              schema_semver: '1.0.0',
                              schema_variant_key: 'default',
                              values: { text_field: 'value' },
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          target_audience_key: null,
                          target_property_conditions: {
                            all: [
                              {
                                argument: 'some_property',
                                operator: 'equal_to',
                                variable: 'recipient.property',
                              },
                            ],
                          },
                          type: 'banner',
                          updated_at: '2024-01-01T00:00:00Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a guide',
      tags: ['Guides'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideRequestSchema }).annotate({
          description: 'Wraps the GuideRequest request under the guide key.',
          jsonSchemaExamples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                channel_key: 'in-app-guide',
                description: 'A guide to help users get started with the application',
                name: 'Getting Started Guide',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/run',
    describeRoute({
      description:
        'Runs the latest version of a committed workflow in a given environment using the params provided.',
      operationId: 'runWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RunWorkflowResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Run a workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RunWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/send',
    describeRoute({
      description: 'Sends a broadcast immediately or schedules it to send at a future time.\n',
      operationId: 'sendBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ broadcast: BroadcastSchema }).annotate({
                    description: 'Wraps the Broadcast response under the `broadcast` key.',
                    jsonSchemaExamples: [
                      {
                        broadcast: {
                          categories: ['marketing', 'promotions'],
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'Holiday promotion broadcast for December',
                          environment: 'development',
                          key: 'december-promotion',
                          name: 'December Promotion',
                          scheduled_at: null,
                          sent_at: null,
                          settings: { is_commercial: true, override_preferences: false },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          status: 'draft',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ vars.app_url }}',
                                markdown_body: 'Hello **{{ recipient.name }}**',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['in-review'],
                          target_audience_key: 'premium-users',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Send a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BroadcastSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to a guide in a given environment, returning it to its last\ncommitted version. Other environments aren't changed.\n\nReturns the guide unchanged when it has no uncommitted changes. Returns a 422 when the guide\nhas never been committed, or can't be changed in the environment.\n",
      operationId: 'discardGuideChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ guide: GuideSchema }).annotate({
                    description: 'Wraps the Guide response under the `guide` key.',
                    jsonSchemaExamples: [
                      {
                        guide: {
                          activation_url_patterns: [
                            { directive: 'allow', pathname: '/dashboard/*' },
                          ],
                          active: true,
                          archived_at: null,
                          channel_key: 'in-app-guide',
                          created_at: '2024-01-01T00:00:00Z',
                          description: 'A guide to help users get started with the application',
                          environment: 'development',
                          key: 'getting-started',
                          name: 'Getting Started Guide',
                          semver: '0.0.1',
                          sha: '1234567890',
                          steps: [
                            {
                              name: 'Welcome to the App',
                              ref: 'welcome-step',
                              schema_key: 'tooltip',
                              schema_semver: '1.0.0',
                              schema_variant_key: 'default',
                              values: { text_field: 'value' },
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          target_audience_key: null,
                          target_property_conditions: {
                            all: [
                              {
                                argument: 'some_property',
                                operator: 'equal_to',
                                variable: 'recipient.property',
                              },
                            ],
                          },
                          type: 'banner',
                          updated_at: '2024-01-01T00:00:00Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard a guide's uncommitted changes",
      tags: ['Guides'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/validate',
    describeRoute({
      description: 'Validates a broadcast payload without persisting it.\n',
      operationId: 'validateBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ broadcast: BroadcastSchema }).annotate({
                    description: 'Wraps the Broadcast response under the `broadcast` key.',
                    jsonSchemaExamples: [
                      {
                        broadcast: {
                          categories: ['marketing', 'promotions'],
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'Holiday promotion broadcast for December',
                          environment: 'development',
                          key: 'december-promotion',
                          name: 'December Promotion',
                          scheduled_at: null,
                          sent_at: null,
                          settings: { is_commercial: true, override_preferences: false },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          status: 'draft',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ vars.app_url }}',
                                markdown_body: 'Hello **{{ recipient.name }}**',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['in-review'],
                          target_audience_key: 'premium-users',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastRequestSchema }).annotate({
          description: 'Wraps the BroadcastRequest request under the broadcast key.',
          jsonSchemaExamples: [
            {
              broadcast: {
                categories: ['announcement'],
                description: 'A broadcast to all users',
                name: 'My Broadcast',
                settings: { is_commercial: true, override_preferences: false },
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    name: 'Channel 1',
                    ref: 'channel_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'all-users',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/unarchive',
    describeRoute({
      description:
        "Unarchives the newest archive of a guide by key, with every copy archived alongside it in\nother environments. Each restored copy comes back inactive.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live guide uses the\nkey.\n",
      operationId: 'unarchiveGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ guide: GuideSchema }).annotate({
                    description: 'Wraps the Guide response under the `guide` key.',
                    jsonSchemaExamples: [
                      {
                        guide: {
                          activation_url_patterns: [
                            { directive: 'allow', pathname: '/dashboard/*' },
                          ],
                          active: true,
                          archived_at: null,
                          channel_key: 'in-app-guide',
                          created_at: '2024-01-01T00:00:00Z',
                          description: 'A guide to help users get started with the application',
                          environment: 'development',
                          key: 'getting-started',
                          name: 'Getting Started Guide',
                          semver: '0.0.1',
                          sha: '1234567890',
                          steps: [
                            {
                              name: 'Welcome to the App',
                              ref: 'welcome-step',
                              schema_key: 'tooltip',
                              schema_semver: '1.0.0',
                              schema_variant_key: 'default',
                              values: { text_field: 'value' },
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          target_audience_key: null,
                          target_property_conditions: {
                            all: [
                              {
                                argument: 'some_property',
                                operator: 'equal_to',
                                variable: 'recipient.property',
                              },
                            ],
                          },
                          type: 'banner',
                          updated_at: '2024-01-01T00:00:00Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a guide',
      tags: ['Guides'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type/validate',
    describeRoute({
      description:
        'Checks an item schema configuration payload and reports which permissions it would require, without saving any changes.',
      operationId: 'validateSchema',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'OK',
        },
      },
      summary: "Validate an item schema's configuration",
      tags: ['Schemas'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups/:channel_group_key',
    describeRoute({
      description: 'Get a channel group by its key.',
      operationId: 'getChannelGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelGroupSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a channel group',
      tags: ['Channel Groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/channel_groups/:channel_group_key',
    describeRoute({
      description:
        'Creates or updates a channel group by key. Channel groups are account-wide, so a change takes\neffect immediately in every environment, without a commit.\n\nWhen `operator` is `any` and the group has more than one rule, every rule except the last must\nbe an `if` or `unless` rule. Returns a 422 when an `always` rule comes before the last rule.\n',
      operationId: 'upsertChannelGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ channel_group: ChannelGroupSchema }).annotate({
                    description: 'Wraps the ChannelGroup response under the `channel_group` key.',
                    jsonSchemaExamples: [
                      {
                        channel_group: {
                          channel_rules: [
                            {
                              channel: {
                                archived_at: null,
                                created_at: '2021-01-01T00:00:00Z',
                                custom_icon_url: null,
                                id: '01234567-89ab-cdef-0123-456789abcdef',
                                key: 'my-sendgrid-channel',
                                name: 'My Sendgrid Channel',
                                provider: 'sendgrid',
                                type: 'email',
                                updated_at: '2021-01-01T00:00:00Z',
                                visible_in: ['workflow', 'broadcast'],
                              },
                              created_at: '2021-01-01T00:00:00Z',
                              index: 0,
                              rule_type: 'always',
                              updated_at: '2021-01-01T00:00:00Z',
                            },
                          ],
                          channel_type: 'push',
                          created_at: '2021-01-01T00:00:00Z',
                          key: 'push-group',
                          name: 'Push Notification Group',
                          operator: 'any',
                          source: 'user',
                          updated_at: '2021-01-01T00:00:00Z',
                          visible_in: ['workflow', 'broadcast'],
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a channel group',
      tags: ['Channel Groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_group: ChannelGroupRequestSchema }).annotate({
          description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
          jsonSchemaExamples: [
            {
              channel_group: {
                channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
                channel_type: 'push',
                name: 'Push Notification Group',
                operator: 'any',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/channel_groups/:channel_group_key',
    describeRoute({
      description:
        "Archives (soft deletes) a channel group by key. Channel groups are account-wide, so this\ndeletes the group in every environment.\n\nReturns a 422 with the code `channel_group_in_use` while a workflow that isn't archived, or a\nbroadcast that hasn't been sent, targets the group in any environment or branch. Knock checks\nboth a workflow's saved changes and its published version. Deleting a group frees its key, so\nupserting the same key afterward creates a new channel group.\n",
      operationId: 'deleteChannelGroup',
      responses: {
        '204': { content: { 'application/json': {} }, description: 'No Content' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description:
                      'Returned with the code `channel_group_in_use` when a workflow or unsent broadcast targets the channel group.',
                  }),
                ),
              ),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Delete a channel group',
      tags: ['Channel Groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/events',
    describeRoute({
      description: 'Returns known unique events received by a source in the requested environment.',
      operationId: 'listSourceEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceEventsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List source events',
      tags: ['Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/validate',
    describeRoute({
      description:
        'Checks a warehouse sync payload the way an upsert would, without saving it. Returns the payload as sent.',
      operationId: 'validateWarehouseSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
                    description:
                      'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
                    jsonSchemaExamples: [
                      {
                        warehouse_sync: {
                          change_tracking: { last_modified_column: 'updated_at' },
                          mappings: [
                            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                          ],
                          name: 'Users',
                          primary_key_column: 'id',
                          source: {
                            mode: 'sql',
                            query: 'SELECT id, email, name, updated_at FROM analytics.users',
                          },
                          target_type: 'user',
                          warehouse_key: 'analytics',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a warehouse sync',
      tags: ['Warehouse syncs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
          description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
          jsonSchemaExamples: [
            {
              warehouse_sync: {
                change_tracking: { last_modified_column: 'updated_at' },
                mappings: [
                  { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                  { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                ],
                name: 'Users',
                primary_key_column: 'id',
                source: {
                  mode: 'sql',
                  query: 'SELECT id, email, name, updated_at FROM analytics.users',
                },
                target_type: 'user',
                warehouse_key: 'analytics',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers',
    describeRoute({
      description: 'Returns the source provider templates available for creating sources.',
      operationId: 'listSourceProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceProvidersResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List source providers',
      tags: ['Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/validate',
    describeRoute({
      description: 'Validates an audience payload without persisting it.',
      operationId: 'validateAudience',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ audience: AudienceSchema }).annotate({
                    description: 'Wraps the Audience response under the `audience` key.',
                    jsonSchemaExamples: [
                      {
                        audience: {
                          created_at: '2024-01-15T10:30:00Z',
                          description: 'Customers who signed up in the last 30 days.',
                          environment: 'development',
                          key: 'new-customers',
                          name: 'New customers',
                          segments: [
                            {
                              conditions: [
                                {
                                  argument: '30_days_ago',
                                  operator: 'greater_than',
                                  property: 'recipient.created_at',
                                },
                              ],
                            },
                          ],
                          sha: 'a1b2c3d4e5f6',
                          type: 'dynamic',
                          updated_at: '2024-06-20T14:45:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate an audience',
      tags: ['Audiences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ audience: AudienceRequestSchema }).annotate({
          description: 'Wraps the AudienceRequest request under the audience key.',
          jsonSchemaExamples: [
            {
              audience: {
                description: 'Users on the premium plan',
                name: 'Premium users',
                segments: [
                  {
                    conditions: [
                      { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
                    ],
                  },
                ],
                type: 'dynamic',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags',
    describeRoute({
      description:
        "Returns all tags in the project's catalog, ordered by name. Tags are project-scoped and not tied to an environment.",
      operationId: 'listTags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagsResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'List tags',
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_center/reset',
    describeRoute({
      description:
        'Resets the preference center configuration for the given environment to the built-in default content. The `enabled` flag is preserved.',
      operationId: 'resetPreferenceCenter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    config: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'The preference center configuration document.',
                      }),
                    ),
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the preference center is enabled for recipients.',
                      }),
                    ),
                  }).annotate({
                    description: 'The preference center configuration for a single environment.',
                    jsonSchemaExamples: [
                      {
                        config: {
                          body: 'Select which communications you’d like to receive from us.',
                          rows: [
                            {
                              description: 'Receive promotional and non-essential notifications.',
                              name: 'Commercial messages',
                              type: 'commercial_subscribed',
                            },
                          ],
                          show_account_name: true,
                          title: 'Manage preferences',
                        },
                        enabled: true,
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Reset preference center configuration to default',
      tags: ['Preference center'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api_keys/exchange',
    describeRoute({
      description:
        "Given an authenticated service token, exchanges it for an API key that can be used to make requests to the public API. Returns the environment's secret key by default. Pass `type=public` to get its public key instead, for client-side integrations.",
      operationId: 'exchangeForApiKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    api_key: Schema.String.annotate({
                      description:
                        'The API key exchanged from the service token, of the requested `type`.',
                    }),
                  }).annotate({
                    description:
                      'Returns an API key that can be used to make requests to the public API.',
                    jsonSchemaExamples: [{ api_key: 'sk_1234567890' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Exchange for API key',
      tags: ['API keys'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          type: Schema.Literals(['secret', 'public']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('secret')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    describeRoute({
      description: 'Retrieves a single outbound webhook by its ID.',
      operationId: 'getWebhook',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    describeRoute({
      description: 'Updates an existing outbound webhook.',
      operationId: 'updateWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ webhook: WebhookSchema }).annotate({
                    description: 'Wraps the Webhook response under the `webhook` key.',
                    jsonSchemaExamples: [
                      {
                        webhook: {
                          active: true,
                          created_at: '2021-01-01T00:00:00Z',
                          description: 'My webhook endpoint',
                          event_types: ['message.sent', 'message.delivered'],
                          id: '01234567-89ab-cdef-0123-456789abcdef',
                          updated_at: '2021-01-01T00:00:00Z',
                          url: 'https://example.com/webhooks',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook: WebhookRequestSchema }).annotate({
          description: 'Wraps the WebhookRequest request under the webhook key.',
          jsonSchemaExamples: [
            {
              webhook: {
                active: true,
                description: 'My webhook endpoint',
                event_types: ['message.sent', 'message.delivered'],
                url: 'https://example.com/webhooks',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    describeRoute({
      description: 'Archives an outbound webhook.',
      operationId: 'archiveWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.String.annotate({
                      description: 'The result of the archive operation.',
                      jsonSchemaExamples: ['success'],
                    }),
                  }).annotate({
                    description: 'The response from archiving a webhook.',
                    jsonSchemaExamples: [{ result: 'success' }],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    describeRoute({
      description: 'Retrieve a warehouse sync by its key in a given environment.',
      operationId: 'getWarehouseSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WarehouseSyncSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a warehouse sync',
      tags: ['Warehouse syncs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    describeRoute({
      description:
        'Creates a warehouse sync, or saves a new draft of it if it exists. Fields left out keep their current values. Pass `commit=true` to publish the draft. A draft that fails to publish stays saved.',
      operationId: 'upsertWarehouseSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
                    description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
                    jsonSchemaExamples: [
                      {
                        warehouse_sync: {
                          change_tracking: { last_modified_column: 'updated_at' },
                          created_at: '2026-10-01T12:00:00Z',
                          description: 'Syncs users from the analytics warehouse',
                          enabled: true,
                          environment: 'development',
                          frequency_minutes: 60,
                          has_unpublished_changes: false,
                          key: 'users',
                          last_failure: null,
                          last_published_at: '2026-11-01T12:00:00Z',
                          mappings: [
                            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
                          ],
                          name: 'Users',
                          primary_key_column: 'id',
                          publish_error: null,
                          sha: 'abc123def456',
                          source: {
                            mode: 'sql',
                            query: 'SELECT id, email, name, updated_at FROM analytics.users',
                          },
                          status: 'live',
                          target: null,
                          target_type: 'user',
                          updated_at: '2026-11-01T12:00:00Z',
                          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
                          warehouse_key: 'analytics',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a warehouse sync',
      tags: ['Warehouse syncs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
          description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
          jsonSchemaExamples: [
            {
              warehouse_sync: {
                change_tracking: { last_modified_column: 'updated_at' },
                mappings: [
                  { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                  { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                ],
                name: 'Users',
                primary_key_column: 'id',
                source: {
                  mode: 'sql',
                  query: 'SELECT id, email, name, updated_at FROM analytics.users',
                },
                target_type: 'user',
                warehouse_key: 'analytics',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/goals/:goal_key/clone',
    describeRoute({
      description: 'Clones a goal into a destination environment.',
      operationId: 'cloneGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ goal: GoalSchema }).annotate({
                    description: 'Wraps the Goal response under the `goal` key.',
                    jsonSchemaExamples: [
                      {
                        goal: {
                          condition: {
                            event: {
                              event_key: 'order.completed',
                              event_type: 'integration_source',
                              integration_source_key: 'stripe',
                              recipient_path: 'body.userId',
                            },
                            match_conditions: [
                              {
                                conditions: [
                                  {
                                    argument: '100',
                                    operator: 'greater_than',
                                    variable: 'event.amount',
                                  },
                                ],
                                operator: 'and',
                              },
                            ],
                          },
                          created_at: '2024-06-01T00:00:00Z',
                          description: 'Tracks when a trial user converts to paid',
                          environment: 'development',
                          key: 'trial-conversion',
                          name: 'Trial Conversion',
                          sha: 'abc123def456',
                          updated_at: '2024-06-01T00:00:00Z',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Clone a goal',
      tags: ['Goals'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clone: CloneGoalRequestSchema }).annotate({
          description: 'Wraps the CloneGoalRequest request under the clone key.',
          jsonSchemaExamples: [
            {
              clone: {
                environment: 'production',
                key: 'trial-conversion-copy',
                name: 'Trial Conversion Copy',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/activate',
    describeRoute({
      description:
        'Activates (or deactivates) a workflow in a given environment. Read more in the [docs](https://docs.knock.app/concepts/workflows#workflow-status).\n\nNote: This immediately enables or disables a workflow in a given environment without needing to go through environment promotion.\n',
      operationId: 'activateWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ workflow: WorkflowSchema }).annotate({
                    description: 'Wraps the Workflow response under the `workflow` key.',
                    jsonSchemaExamples: [
                      {
                        workflow: {
                          active: false,
                          categories: ['marketing', 'black-friday'],
                          conditions: {
                            all: [
                              {
                                argument: 'admin',
                                operator: 'equal_to',
                                variable: 'recipient.role',
                              },
                            ],
                          },
                          created_at: '2022-12-16T19:07:50.027113Z',
                          description: 'This is a dummy workflow for demo purposes.',
                          environment: 'development',
                          key: 'december-16-demo',
                          name: 'december-16-demo',
                          settings: { override_preferences: true },
                          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                          steps: [
                            {
                              channel_key: 'in-app-feed',
                              channel_type: 'in_app_feed',
                              description: 'Main in-app feed',
                              name: 'In-app step',
                              ref: 'in_app_feed_1',
                              template: {
                                action_url: '{{ data.onboarding_url }}',
                                markdown_body:
                                  'Hello **{{ recipient.name }}**. Click here to get started.',
                              },
                              type: 'channel',
                            },
                            {
                              ref: 'delay_1',
                              settings: { delay_for: { unit: 'hours', value: 1 } },
                              type: 'delay',
                            },
                            {
                              channel_key: 'postmark',
                              channel_type: 'email',
                              ref: 'email_1',
                              template: {
                                html_body:
                                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                                settings: { layout_key: 'default' },
                                subject: 'Welcome to {{ vars.app_name }}!',
                              },
                              type: 'channel',
                            },
                          ],
                          tags: ['onboarding', 'growth'],
                          trigger_data_json_schema: {
                            properties: { onboarding_url: { type: 'string' } },
                            required: ['onboarding_url'],
                            type: 'object',
                          },
                          trigger_events: [
                            {
                              audience_action_type: 'member_added',
                              audience_key: 'pro-users',
                              type: 'audience',
                            },
                          ],
                          trigger_frequency: 'every_trigger',
                          updated_at: '2023-02-08T22:15:19.846681Z',
                          valid: true,
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Activate a workflow',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Boolean.annotate({
            description:
              'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
            jsonSchemaExamples: [true],
          }),
        }).annotate({ jsonSchemaExamples: [{ status: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels/:channel_key',
    describeRoute({
      description:
        'Returns a channel with all environment-specific settings. Secret values in provider settings are obfuscated unless they are Liquid templates (e.g., `{{ vars.api_key }}`).',
      operationId: 'getChannel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a channel',
      tags: ['Channels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts',
    describeRoute({
      description: 'Returns a paginated list of email layouts available in a given environment.',
      operationId: 'listEmailLayouts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.Array(EmailLayoutSchema).annotate({
                      description: 'A list of entries.',
                    }),
                    page_info: PageInfoSchema,
                  }).annotate({
                    description:
                      'A paginated list of EmailLayout. Contains a list of entries and page information.',
                    jsonSchemaExamples: [
                      {
                        entries: [
                          {
                            branding_overrides: {
                              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                              dark_primary_color: '#1A1A2E',
                              dark_primary_color_contrast: '#FFFFFF',
                              primary_color: '#4F46E5',
                              primary_color_contrast: '#FFFFFF',
                            },
                            created_at: '2021-01-01T00:00:00Z',
                            environment: 'development',
                            footer_links: [{ text: 'Example', url: 'http://example.com' }],
                            html_layout: '<html><body>Hello, world!</body></html>',
                            key: 'transactional',
                            name: 'Transactional',
                            sha: '1234567890',
                            text_layout: 'Hello, world!',
                            updated_at: '2021-01-01T00:00:00Z',
                          },
                        ],
                        page_info: { after: null, before: null, page_size: 25 },
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List email layouts',
      tags: ['Email layouts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers/:key',
    describeRoute({
      description: 'Returns a source provider template available for creating sources.',
      operationId: 'getSourceProvider',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceProviderResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a source provider',
      tags: ['Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'branding',
                    'default_action_mappings',
                    'example_payloads',
                    'preprocessing_script',
                    'static_fields',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_slug',
    describeRoute({
      description: 'Returns a single branch by the `branch_slug`.',
      operationId: 'getBranch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BranchSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a branch',
      tags: ['Branches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_slug',
    describeRoute({
      description: 'Creates a new branch off of the development environment with the given slug.',
      operationId: 'createBranch',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BranchSchema)) },
          },
          description: 'Created',
        },
      },
      summary: 'Create a branch',
      tags: ['Branches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_slug',
    describeRoute({
      description: 'Deletes a branch by the `branch_slug`.',
      operationId: 'deleteBranch',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a branch',
      tags: ['Branches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/logs',
    describeRoute({
      description:
        'Returns event logs received by a source in the requested environment. Supports filtering by date/time, event, and log ID.',
      operationId: 'listSourceLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceLogsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List source logs',
      tags: ['Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          date: Schema.optionalKey(Schema.String),
          starting_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ending_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          event: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('actions'))),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key/attachments',
    describeRoute({
      description:
        'Returns the workflows, guides, and broadcasts the goal is attached to in the given environment.',
      operationId: 'listGoalAttachments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attachments: Schema.Array(GoalResourceAttachmentSchema).annotate({
                      description: "The goal's attachments in the environment.",
                    }),
                  }).annotate({
                    description: "The goal's attachments in the environment.",
                    jsonSchemaExamples: [
                      {
                        attachments: [
                          {
                            attribution_window_days: 7,
                            goal_key: 'trial-conversion',
                            resource_key: 'trial-onboarding',
                            resource_type: 'workflow',
                          },
                        ],
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "List a goal's attachments",
      tags: ['Goals'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
