import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const AgentCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['agent'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.Literal('asana_teammate', {
        description: 'The subtype of the agent. `asana_teammate` is an Asana-built teammate.',
        examples: ['asana_teammate'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The display name of the agent.',
        examples: ['Developer Blog Writer'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AgentCompact',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type AgentCompact = Static<typeof AgentCompactSchema>

export const WorkspaceCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['workspace'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the workspace.',
        examples: ['My Company Workspace'],
      }),
    ),
  },
  {
    ref: 'WorkspaceCompact',
    description:
      'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
  },
)

export type WorkspaceCompact = Static<typeof WorkspaceCompactSchema>

export const AgentResponseSchema = Type.Intersect(
  [
    AgentCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.Union([
          Type.String({
            description: 'A brief description of what the agent does.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      behavior_guidance: Type.Optional(
        Type.Union([
          Type.String({ description: "A description of the agent's behavior.", readOnly: true }),
          Type.Null(),
        ]),
      ),
      workspace: Type.Intersect([WorkspaceCompactSchema, Type.Object({})], {
        description: 'The workspace this agent is instantiated within.',
        readOnly: true,
      }),
      photo: Type.Optional(
        Type.Union([
          Type.Object(
            {
              image_21x21: Type.Optional(
                Type.String({ format: 'uri', description: 'PNG image at 21x21 pixels.' }),
              ),
              image_27x27: Type.Optional(
                Type.String({ format: 'uri', description: 'PNG image at 27x27 pixels.' }),
              ),
              image_36x36: Type.Optional(
                Type.String({ format: 'uri', description: 'PNG image at 36x36 pixels.' }),
              ),
              image_60x60: Type.Optional(
                Type.String({ format: 'uri', description: 'PNG image at 60x60 pixels.' }),
              ),
              image_128x128: Type.Optional(
                Type.String({ format: 'uri', description: 'PNG image at 128x128 pixels.' }),
              ),
              image_1024x1024: Type.Optional(
                Type.String({ format: 'uri', description: 'JPEG image at 1024x1024 pixels.' }),
              ),
            },
            {
              description:
                "A map of the agent's avatar image in various sizes, or null if no photo is set.",
              examples: [
                {
                  image_21x21: 'https://...',
                  image_27x27: 'https://...',
                  image_36x36: 'https://...',
                  image_60x60: 'https://...',
                  image_128x128: 'https://...',
                  image_1024x1024: 'https://...',
                },
              ],
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'AgentResponse' },
)

export type AgentResponse = Static<typeof AgentResponseSchema>

export const AllocationBaseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['allocation'],
        readOnly: true,
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The localized day on which the allocation starts.',
        examples: ['2024-02-28'],
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The localized day on which the allocation ends.',
        examples: ['2024-02-28'],
      }),
    ),
    effort: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Optional(
              Type.Union([Type.Literal('hours'), Type.Literal('percent')], {
                description:
                  'The units used for tracking effort on an allocation, either "hours" or "percent".',
              }),
            ),
            value: Type.Optional(
              Type.Number({
                description: 'The numeric effort value on the allocation.',
                examples: [50],
              }),
            ),
          },
          {
            description:
              'The amount of time associated with the allocation, represented as a percentage or number of hours.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AllocationBase',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type AllocationBase = Static<typeof AllocationBaseSchema>

export const UserCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['user'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "*Read-only except when same user as requester*. The user's name.",
        examples: ['Greg Sanchez'],
      }),
    ),
  },
  {
    ref: 'UserCompact',
    description:
      'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
  },
)

export type UserCompact = Static<typeof UserCompactSchema>

export const ProjectCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['project'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        examples: ['Stuff to buy'],
      }),
    ),
    resource_subtype: Type.Optional(
      Type.Union([Type.Literal('default_project'), Type.Literal('custom')], {
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['default_project'],
      }),
    ),
  },
  {
    ref: 'ProjectCompact',
    description:
      'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
  },
)

export type ProjectCompact = Static<typeof ProjectCompactSchema>

export const AllocationResponseSchema = Type.Intersect(
  [
    AllocationBaseSchema,
    Type.Object({
      assignee: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Object(
            {
              name: Type.Optional(
                Type.String({
                  description: 'The name of allocation resource.',
                  examples: ['Greg Sanchez'],
                }),
              ),
            },
            { description: 'The user or placeholder assigned to the allocation.' },
          ),
        ]),
      ),
      created_by: Type.Optional(UserCompactSchema),
      parent: Type.Optional(ProjectCompactSchema),
      resource_subtype: Type.Optional(
        Type.String({
          description: 'The subtype of the allocation.',
          examples: ['project_allocation'],
        }),
      ),
    }),
  ],
  { ref: 'AllocationResponse' },
)

export type AllocationResponse = Static<typeof AllocationResponseSchema>

export const AllocationRequestSchema = Type.Intersect(
  [
    AllocationBaseSchema,
    Type.Object({
      assignee: Type.Optional(
        Type.String({
          description:
            'Globally unique identifier for the user or placeholder assigned to the allocation.',
        }),
      ),
      parent: Type.Optional(
        Type.String({
          description: 'Globally unique identifier for the project the allocation is on.',
        }),
      ),
    }),
  ],
  { ref: 'AllocationRequest' },
)

export type AllocationRequest = Static<typeof AllocationRequestSchema>

export const EnumOptionSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['enum_option'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the enum option.', examples: ['Low'] }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the enum option is a selectable value for the custom field.',
        examples: [true],
      }),
    ),
    color: Type.Optional(
      Type.String({
        description: 'The color of the enum option. Defaults to `none`.',
        examples: ['blue'],
      }),
    ),
  },
  {
    ref: 'EnumOption',
    description:
      'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
  },
)

export type EnumOption = Static<typeof EnumOptionSchema>

export const CustomFieldCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['custom_field'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the custom field.', examples: ['Status'] }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('enum'),
          Type.Literal('multi_enum'),
          Type.Literal('number'),
          Type.Literal('date'),
          Type.Literal('people'),
          Type.Literal('reference'),
        ],
        {
          description:
            '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
          readOnly: true,
        },
      ),
    ),
    enum_options: Type.Optional(
      Type.Array(EnumOptionSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          '*Conditional*. This field applies only to [custom field values](/docs/custom-fields-guide#/accessing-custom-field-values-on-tasks-or-projects) and is not available for [custom field definitions](/docs/custom-fields-guide#/accessing-custom-field-definitions).\nDetermines if the custom field is enabled or not. For more details, see the [Custom Fields documentation](/docs/custom-fields-guide#/enabled-and-disabled-values).',
        examples: [true],
        readOnly: true,
      }),
    ),
    representation_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('enum'),
          Type.Literal('multi_enum'),
          Type.Literal('number'),
          Type.Literal('date'),
          Type.Literal('people'),
          Type.Literal('formula'),
          Type.Literal('custom_id'),
          Type.Literal('reference'),
        ],
        {
          description: 'This field tells the type of the custom field.',
          examples: ['number'],
          readOnly: true,
        },
      ),
    ),
    id_prefix: Type.Optional(
      Type.Union([
        Type.String({
          description: 'This field is the unique custom ID string for the custom field.',
          examples: ['ID'],
        }),
        Type.Null(),
      ]),
    ),
    input_restrictions: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('task'),
            Type.Literal('project'),
            Type.Literal('portfolio'),
            Type.Literal('goal'),
            Type.Literal('team'),
            Type.Literal('record'),
          ],
          {
            description:
              '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
          },
        ),
        { examples: [['task']] },
      ),
    ),
    is_formula_field: Type.Optional(
      Type.Boolean({
        description:
          '*Conditional*. This flag describes whether a custom field is a formula custom field.',
        examples: [false],
      }),
    ),
    is_lookup_field: Type.Optional(
      Type.Boolean({
        description:
          '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
        examples: [false],
      }),
    ),
    date_value: Type.Optional(
      Type.Union([
        Type.Object(
          {
            date: Type.Optional(
              Type.String({
                description: 'A string representing the date in YYYY-MM-DD format.',
                examples: ['2024-08-23'],
              }),
            ),
            date_time: Type.Optional(
              Type.String({
                description:
                  'A string representing the date in ISO 8601 format. If no time value is selected, the value of `date-time` will be `null`.',
                examples: ['2024-08-23T22:00:00.000Z'],
              }),
            ),
          },
          {
            description:
              '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    enum_value: Type.Optional(
      Type.Intersect([
        EnumOptionSchema,
        Type.Union([
          Type.Object(
            {},
            {
              description:
                '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
            },
          ),
          Type.Null(),
        ]),
      ]),
    ),
    multi_enum_values: Type.Optional(
      Type.Array(EnumOptionSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
      }),
    ),
    number_value: Type.Optional(
      Type.Union([
        Type.Number({
          description: '*Conditional*. This number is the value of a `number` custom field.',
          examples: [5.2],
        }),
        Type.Null(),
      ]),
    ),
    text_value: Type.Optional(
      Type.Union([
        Type.String({
          description: '*Conditional*. This string is the value of a `text` custom field.',
          examples: ['Some Value'],
        }),
        Type.Null(),
      ]),
    ),
    display_value: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
          examples: ['blue'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CustomFieldCompact',
    description:
      'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [custom fields](/reference/custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
  },
)

export type CustomFieldCompact = Static<typeof CustomFieldCompactSchema>

export const CustomFieldBaseSchema = Type.Intersect(
  [
    CustomFieldCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: '[Opt In](/docs/inputoutput-options). The description of the custom field.',
          examples: ['Development team priority'],
        }),
      ),
      enum_options: Type.Optional(
        Type.Array(EnumOptionSchema, {
          description:
            '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
        }),
      ),
      precision: Type.Optional(
        Type.Integer({
          description:
            'Only relevant for custom fields of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
          examples: [2],
        }),
      ),
      format: Type.Optional(
        Type.Union(
          [
            Type.Literal('currency'),
            Type.Literal('identifier'),
            Type.Literal('percentage'),
            Type.Literal('custom'),
            Type.Literal('duration'),
            Type.Literal('none'),
          ],
          { description: 'The format of this custom field.', examples: ['custom'] },
        ),
      ),
      currency_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'ISO 4217 currency code to format this custom field. This will be null if the `format` is not `currency`.',
            examples: ['EUR'],
          }),
          Type.Null(),
        ]),
      ),
      custom_label: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'This is the string that appears next to the custom field value. This will be null if the `format` is not `custom`.',
            examples: ['gold pieces'],
          }),
          Type.Null(),
        ]),
      ),
      custom_label_position: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('prefix'), Type.Literal('suffix')], {
            description:
              'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
            examples: ['suffix'],
          }),
          Type.Null(),
        ]),
      ),
      is_global_to_workspace: Type.Optional(
        Type.Boolean({
          description:
            'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
          examples: [true],
          readOnly: true,
        }),
      ),
      has_notifications_enabled: Type.Optional(
        Type.Boolean({
          description:
            '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
          examples: [true],
        }),
      ),
      asana_created_field: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('a_v_requirements'),
              Type.Literal('account_name'),
              Type.Literal('actionable'),
              Type.Literal('align_shipping_link'),
              Type.Literal('align_status'),
              Type.Literal('allotted_time'),
              Type.Literal('appointment'),
              Type.Literal('approval_stage'),
              Type.Literal('approved'),
              Type.Literal('article_series'),
              Type.Literal('board_committee'),
              Type.Literal('browser'),
              Type.Literal('campaign_audience'),
              Type.Literal('campaign_project_status'),
              Type.Literal('campaign_regions'),
              Type.Literal('channel_primary'),
              Type.Literal('client_topic_type'),
              Type.Literal('complete_by'),
              Type.Literal('contact'),
              Type.Literal('contact_email_address'),
              Type.Literal('content_channels'),
              Type.Literal('content_channels_needed'),
              Type.Literal('content_stage'),
              Type.Literal('content_type'),
              Type.Literal('contract'),
              Type.Literal('contract_status'),
              Type.Literal('cost'),
              Type.Literal('creation_stage'),
              Type.Literal('creative_channel'),
              Type.Literal('creative_needed'),
              Type.Literal('creative_needs'),
              Type.Literal('data_sensitivity'),
              Type.Literal('deal_size'),
              Type.Literal('delivery_appt'),
              Type.Literal('delivery_appt_date'),
              Type.Literal('department'),
              Type.Literal('department_responsible'),
              Type.Literal('design_request_needed'),
              Type.Literal('design_request_type'),
              Type.Literal('discussion_category'),
              Type.Literal('do_this_task'),
              Type.Literal('editorial_content_status'),
              Type.Literal('editorial_content_tag'),
              Type.Literal('editorial_content_type'),
              Type.Literal('effort'),
              Type.Literal('effort_level'),
              Type.Literal('est_completion_date'),
              Type.Literal('estimated_time'),
              Type.Literal('estimated_value'),
              Type.Literal('expected_cost'),
              Type.Literal('external_steps_needed'),
              Type.Literal('favorite_idea'),
              Type.Literal('feedback_type'),
              Type.Literal('financial'),
              Type.Literal('funding_amount'),
              Type.Literal('grant_application_process'),
              Type.Literal('hiring_candidate_status'),
              Type.Literal('idea_status'),
              Type.Literal('ids_link'),
              Type.Literal('ids_patient_link'),
              Type.Literal('implementation_stage'),
              Type.Literal('insurance'),
              Type.Literal('interview_area'),
              Type.Literal('interview_question_score'),
              Type.Literal('itero_scan_link'),
              Type.Literal('job_s_applied_to'),
              Type.Literal('lab'),
              Type.Literal('launch_status'),
              Type.Literal('lead_status'),
              Type.Literal('localization_language'),
              Type.Literal('localization_market_team'),
              Type.Literal('localization_status'),
              Type.Literal('meeting_minutes'),
              Type.Literal('meeting_needed'),
              Type.Literal('minutes'),
              Type.Literal('mrr'),
              Type.Literal('must_localize'),
              Type.Literal('name_of_foundation'),
              Type.Literal('need_to_follow_up'),
              Type.Literal('next_appointment'),
              Type.Literal('next_steps_sales'),
              Type.Literal('num_people'),
              Type.Literal('number_of_user_reports'),
              Type.Literal('office_location'),
              Type.Literal('onboarding_activity'),
              Type.Literal('owner'),
              Type.Literal('participants_needed'),
              Type.Literal('patient_date_of_birth'),
              Type.Literal('patient_email'),
              Type.Literal('patient_phone'),
              Type.Literal('patient_status'),
              Type.Literal('phone_number'),
              Type.Literal('planning_category'),
              Type.Literal('point_of_contact'),
              Type.Literal('position'),
              Type.Literal('post_format'),
              Type.Literal('prescription'),
              Type.Literal('priority'),
              Type.Literal('priority_level'),
              Type.Literal('product'),
              Type.Literal('product_stage'),
              Type.Literal('progress'),
              Type.Literal('project_size'),
              Type.Literal('project_status'),
              Type.Literal('proposed_budget'),
              Type.Literal('publish_status'),
              Type.Literal('reason_for_scan'),
              Type.Literal('referral'),
              Type.Literal('request_type'),
              Type.Literal('research_status'),
              Type.Literal('responsible_department'),
              Type.Literal('responsible_team'),
              Type.Literal('risk_assessment_status'),
              Type.Literal('room_name'),
              Type.Literal('sales_counterpart'),
              Type.Literal('sentiment'),
              Type.Literal('shipping_link'),
              Type.Literal('social_channels'),
              Type.Literal('stage'),
              Type.Literal('status'),
              Type.Literal('status_design'),
              Type.Literal('status_of_initiative'),
              Type.Literal('system_setup'),
              Type.Literal('task_progress'),
              Type.Literal('team'),
              Type.Literal('team_marketing'),
              Type.Literal('team_responsible'),
              Type.Literal('time_it_takes_to_complete_tasks'),
              Type.Literal('timeframe'),
              Type.Literal('treatment_type'),
              Type.Literal('type_work_requests_it'),
              Type.Literal('use_agency'),
              Type.Literal('user_name'),
              Type.Literal('vendor_category'),
              Type.Literal('vendor_type'),
              Type.Literal('word_count'),
            ],
            {
              description:
                '*Conditional*. A unique identifier to associate this field with the template source of truth.',
              examples: ['priority'],
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'CustomFieldBase' },
)

export type CustomFieldBase = Static<typeof CustomFieldBaseSchema>

export const CustomFieldRequestSchema = Type.Intersect(
  [
    CustomFieldBaseSchema,
    Type.Object({
      workspace: Type.String({
        description: '*Create-Only* The workspace to create a custom field in.',
        examples: ['1331'],
      }),
      owned_by_app: Type.Optional(
        Type.Boolean({
          description:
            '*Allow-listed*. Instructs the API that this Custom Field is app-owned. This parameter is allow-listed to specific apps at this point in time. For apps that are not allow-listed, providing this parameter will result in a `403 Forbidden`.',
        }),
      ),
      people_value: Type.Optional(
        Type.Array(
          Type.String({
            description:
              'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          }),
          {
            description:
              '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs, emails, or the string "me", reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
            examples: [['12345']],
          },
        ),
      ),
      reference_value: Type.Optional(
        Type.Array(Type.String({ description: 'The GID of an object.' }), {
          description:
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of GIDs reflects the objects to be written to a `reference` custom field. Note that *write* operations will replace existing objects (if any) in the custom field with the objects specified in this array.',
          examples: [['12345']],
        }),
      ),
    }),
  ],
  { ref: 'CustomFieldRequest' },
)

export type CustomFieldRequest = Static<typeof CustomFieldRequestSchema>

export const CustomFieldCreateRequestSchema = Type.Intersect(
  [
    CustomFieldRequestSchema,
    Type.Object({
      resource_subtype: Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('enum'),
          Type.Literal('multi_enum'),
          Type.Literal('number'),
          Type.Literal('date'),
          Type.Literal('people'),
          Type.Literal('reference'),
        ],
        {
          description: 'The type of the custom field. Must be one of the given values.',
          examples: ['text'],
        },
      ),
    }),
  ],
  { ref: 'CustomFieldCreateRequest' },
)

export type CustomFieldCreateRequest = Static<typeof CustomFieldCreateRequestSchema>

export const AddCustomFieldSettingRequestSchema = Type.Object(
  {
    custom_field: Type.Union([
      Type.String({
        description: 'The custom field to associate with this container.',
        examples: ['14916'],
      }),
      CustomFieldCreateRequestSchema,
    ]),
    is_important: Type.Optional(
      Type.Boolean({
        description:
          'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
        examples: [true],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    insert_after: Type.Optional(
      Type.String({
        description:
          'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
  },
  { ref: 'AddCustomFieldSettingRequest' },
)

export type AddCustomFieldSettingRequest = Static<typeof AddCustomFieldSettingRequestSchema>

export const AddFollowersRequestSchema = Type.Object(
  {
    followers: Type.String({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: ['521621,621373'],
    }),
  },
  { ref: 'AddFollowersRequest' },
)

export type AddFollowersRequest = Static<typeof AddFollowersRequestSchema>

export const AddMembersRequestSchema = Type.Object(
  {
    members: Type.String({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: ['521621,621373'],
    }),
  },
  { ref: 'AddMembersRequest' },
)

export type AddMembersRequest = Static<typeof AddMembersRequestSchema>

export const AsanaNamedResourceSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the object.', examples: ['Bug Task'] }),
    ),
  },
  {
    ref: 'AsanaNamedResource',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type AsanaNamedResource = Static<typeof AsanaNamedResourceSchema>

export const AsanaResourceSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AsanaResource',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type AsanaResource = Static<typeof AsanaResourceSchema>

export const AttachmentCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['attachment'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the file.',
        examples: ['Screenshot.png'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
        examples: ['dropbox'],
      }),
    ),
  },
  {
    ref: 'AttachmentCompact',
    description:
      "An *attachment* object represents any file attached to a task in Asana, whether it's an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.",
  },
)

export type AttachmentCompact = Static<typeof AttachmentCompactSchema>

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = Static<typeof AttachmentBaseSchema>

export const AttachmentRequestSchema = Type.Object(
  {
    resource_subtype: Type.Optional(
      Type.Union([Type.Literal('asana'), Type.Literal('external')], {
        description:
          'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
        examples: ['external'],
      }),
    ),
    file: Type.Optional(Type.String({ description: 'Required for `asana` attachments.\n' })),
    parent: Type.String({
      description:
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
    }),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
      }),
    ),
    connect_to_app: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
      }),
    ),
  },
  { ref: 'AttachmentRequest' },
)

export type AttachmentRequest = Static<typeof AttachmentRequestSchema>

export const TaskCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the task.', examples: ['Bug Task'] }),
    ),
    resource_subtype: Type.Optional(
      Type.Union(
        [
          Type.Literal('default_task'),
          Type.Literal('milestone'),
          Type.Literal('approval'),
          Type.Literal('custom'),
        ],
        {
          description:
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
          examples: ['default_task'],
        },
      ),
    ),
    created_by: Type.Optional(
      Type.Object(
        {
          gid: Type.Optional(
            Type.String({
              description: 'Globally unique identifier of the resource.',
              examples: ['1111'],
            }),
          ),
          resource_type: Type.Optional(
            Type.String({ description: 'The type of resource.', examples: ['user'] }),
          ),
        },
        {
          description:
            '[Opt In](/docs/inputoutput-options). A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'TaskCompact',
    description:
      'The *task* is the basic object around which many operations in Asana are centered.',
  },
)

export type TaskCompact = Static<typeof TaskCompactSchema>

export const AttachmentResponseSchema = Type.Intersect(
  [
    AttachmentCompactSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      download_url: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uri',
            description:
              'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
            examples: ['https://s3.amazonaws.com/assets/1234/Screenshot.png'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      permanent_url: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uri',
            description:
              'A stable URL for accessing the attachment through the Asana web application. This URL redirects to the file download location (e.g., an S3 link) if the user is authenticated and authorized to view the parent object (e.g., a task). Unauthorized users will receive a `403 Forbidden` response. This link is persistent and does not expire, but requires an active session to resolve.',
            examples: ['https://app.asana.com/app/asana/-/get_asset?asset_id=1234567890'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      host: Type.Optional(
        Type.String({
          description:
            'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
          examples: ['dropbox'],
          readOnly: true,
        }),
      ),
      parent: Type.Optional(
        Type.Intersect([
          TaskCompactSchema,
          Type.Union([
            Type.Object(
              {
                resource_subtype: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The resource subtype of the parent resource that the filter applies to.',
                      examples: ['default_task'],
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'The task this attachment is attached to.', readOnly: true },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      size: Type.Optional(
        Type.Integer({
          description:
            'The size of the attachment in bytes. Only present when the `resource_subtype` is `asana`.',
          examples: [12345],
          readOnly: true,
        }),
      ),
      view_url: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uri',
            description:
              'The URL where the attachment can be viewed, which may be friendlier to users in a browser than just directing them to a raw file. May be null if no view URL exists for the service.',
            examples: ['https://www.dropbox.com/s/123/Screenshot.png'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      connected_to_app: Type.Optional(
        Type.Boolean({
          description:
            'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'AttachmentResponse' },
)

export type AttachmentResponse = Static<typeof AttachmentResponseSchema>

export const AuditLogEventActorSchema = Type.Object(
  {
    actor_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('user'),
          Type.Literal('asana'),
          Type.Literal('asana_support'),
          Type.Literal('anonymous'),
          Type.Literal('external_administrator'),
          Type.Literal('data_retention_policy'),
        ],
        {
          description:
            'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, `external_administrator`, or `data_retention_policy`.',
          examples: ['user'],
        },
      ),
    ),
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the actor, if it is a user.',
        examples: ['1111'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the actor, if it is a user.',
        examples: ['Greg Sanchez'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email of the actor, if it is a user.',
        examples: ['gregsanchez@example.com'],
      }),
    ),
  },
  {
    ref: 'AuditLogEventActor',
    description: 'The entity that triggered the event. Will typically be a user.',
  },
)

export type AuditLogEventActor = Static<typeof AuditLogEventActorSchema>

export const AuditLogEventResourceSchema = Type.Object(
  {
    resource_type: Type.Optional(
      Type.String({ description: 'The type of resource.', examples: ['task'] }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description: 'The subtype of resource. Most resources will not have a subtype.',
        examples: ['milestone'],
      }),
    ),
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource.',
        examples: ['1111'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the resource.', examples: ['Example Task'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(Type.String({ description: 'The email of the resource, if applicable.' })),
  },
  {
    ref: 'AuditLogEventResource',
    description: 'The primary object that was affected by this event.',
  },
)

export type AuditLogEventResource = Static<typeof AuditLogEventResourceSchema>

export const AuditLogEventDetailsSchema = Type.Object(
  {
    old_value: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The previous value of the field that was modified in the audited event.',
        }),
        Type.Null(),
      ]),
    ),
    new_value: Type.Optional(
      Type.Union([
        Type.String({ description: 'The new value after the modification in the audited event.' }),
        Type.Null(),
      ]),
    ),
    group: Type.Optional(
      Type.Any({
        description:
          'The division or organizational unit where the event occurred. Primarily used to scope role change events (e.g., `user_division_admin_role_changed`), but may appear in other contexts involving group-level changes.',
      }),
    ),
    saml_response: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The response received from the IdP when a user logs in with SAML SSO. Present on `user_login_failed` and `user_login_succeeded` events.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AuditLogEventDetails',
    description: 'Event specific details. The schema will vary depending on the `event_type`.',
  },
)

export type AuditLogEventDetails = Static<typeof AuditLogEventDetailsSchema>

export const AuditLogEventContextSchema = Type.Object(
  {
    context_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('web'),
          Type.Literal('desktop'),
          Type.Literal('mobile'),
          Type.Literal('asana_support'),
          Type.Literal('asana'),
          Type.Literal('email'),
          Type.Literal('api'),
        ],
        {
          description:
            'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
          examples: ['web'],
        },
      ),
    ),
    api_authentication_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('cookie'),
          Type.Literal('oauth'),
          Type.Literal('personal_access_token'),
          Type.Literal('service_account'),
        ],
        {
          description:
            'The authentication method used in the context of an API request.\nOnly present if the `context_type` is `api`. Can be one of `cookie`, `oauth`, `personal_access_token`, or `service_account`.',
        },
      ),
    ),
    client_ip_address: Type.Optional(
      Type.String({
        description: 'The IP address of the client that initiated the event, if applicable.',
        examples: ['1.1.1.1'],
      }),
    ),
    user_agent: Type.Optional(
      Type.String({
        description: 'The user agent of the client that initiated the event, if applicable.',
        examples: [
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
        ],
      }),
    ),
    oauth_app_name: Type.Optional(
      Type.String({
        description:
          'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
      }),
    ),
    rule_name: Type.Optional(
      Type.String({
        description: 'The name of the automation rule that initiated the event.',
        examples: ['When Task is added to this project'],
      }),
    ),
    on_behalf_of_user_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the user who requested a change via support.',
        examples: [12345],
      }),
    ),
  },
  { ref: 'AuditLogEventContext', description: 'The context from which this event originated.' },
)

export type AuditLogEventContext = Static<typeof AuditLogEventContextSchema>

export const AuditLogEventSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the `AuditLogEvent`, as a string.',
        examples: ['12345'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the event was created.',
        examples: ['2021-01-01T00:00:00.000Z'],
      }),
    ),
    event_type: Type.Optional(
      Type.String({ description: 'The type of the event.', examples: ['task_deleted'] }),
    ),
    event_category: Type.Optional(
      Type.String({
        description: 'The category that this `event_type` belongs to.',
        examples: ['deletion'],
      }),
    ),
    actor: Type.Optional(AuditLogEventActorSchema),
    resource: Type.Optional(AuditLogEventResourceSchema),
    details: Type.Optional(AuditLogEventDetailsSchema),
    context: Type.Optional(AuditLogEventContextSchema),
  },
  {
    ref: 'AuditLogEvent',
    description:
      'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/audit-log-events#supported-audit-log-events) for more details.',
  },
)

export type AuditLogEvent = Static<typeof AuditLogEventSchema>

export const BatchRequestActionSchema = Type.Object(
  {
    relative_path: Type.String({
      description:
        'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
      examples: ['/tasks/123'],
    }),
    method: Type.Union(
      [
        Type.Literal('get'),
        Type.Literal('post'),
        Type.Literal('put'),
        Type.Literal('delete'),
        Type.Literal('patch'),
        Type.Literal('head'),
      ],
      { description: 'The HTTP method you wish to emulate for the action.', examples: ['get'] },
    ),
    data: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
          examples: [{ assignee: 'me', workspace: '1337' }],
        },
      ),
    ),
    options: Type.Optional(
      Type.Object(
        {
          limit: Type.Optional(
            Type.Integer({ description: 'Pagination limit for the request.', examples: [50] }),
          ),
          offset: Type.Optional(
            Type.Integer({
              description: 'Pagination offset for the request.',
              examples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
            }),
          ),
          fields: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The fields to retrieve in the request.',
              examples: [['name', 'gid', 'notes', 'completed']],
            }),
          ),
        },
        {
          description:
            'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
          examples: [{ limit: 3, fields: ['name', 'notes', 'completed'] }],
        },
      ),
    ),
  },
  { ref: 'BatchRequestAction', description: 'An action object for use in a batch request.' },
)

export type BatchRequestAction = Static<typeof BatchRequestActionSchema>

export const BatchRequestSchema = Type.Object(
  { actions: Type.Optional(Type.Array(BatchRequestActionSchema)) },
  { ref: 'BatchRequest', description: 'A request object for use in a batch request.' },
)

export type BatchRequest = Static<typeof BatchRequestSchema>

export const BatchResponseSchema = Type.Object(
  {
    status_code: Type.Optional(
      Type.Integer({
        description: 'The HTTP status code that the invoked endpoint returned.',
        examples: [200],
      }),
    ),
    headers: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
          examples: [{ location: '/tasks/1234' }],
        },
      ),
    ),
    body: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The JSON body that the invoked endpoint returned.',
          examples: [
            {
              data: {
                gid: '1967',
                completed: false,
                name: 'Hello, world!',
                notes: 'How are you today?',
              },
            },
          ],
        },
      ),
    ),
  },
  { ref: 'BatchResponse', description: 'A response object returned from a batch request.' },
)

export type BatchResponse = Static<typeof BatchResponseSchema>

export const BudgetCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['budget'],
        readOnly: true,
      }),
    ),
    budget_type: Type.Optional(
      Type.Union([Type.Literal('cost'), Type.Literal('time')], {
        description:
          'The type of the budget, in "cost" or "time". The value of this property will dictate how the corresponding values for actual, estimate, and total are interpreted.',
      }),
    ),
  },
  {
    ref: 'BudgetCompact',
    description: 'A *budget* object represents a budget for a given parent.',
  },
)

export type BudgetCompact = Static<typeof BudgetCompactSchema>

export const BudgetEstimateRequestSchema = Type.Object(
  {
    billable_status_filter: Type.Optional(
      Type.Union([Type.Literal('billable'), Type.Literal('non_billable'), Type.Literal('any')], {
        description:
          'Billable status filter applied to the estimate when `source` is `tasks`. Ignored when `source` is `capacity_plans` or `none`. When not provided, defaults to `billable`.',
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('tasks'), Type.Literal('capacity_plans')], {
        description:
          'The data source for the estimate. `tasks`: use task-level estimated time attributed to the parent. `capacity_plans`: use capacity plan estimates attributed to the parent. `none`: disables the estimate; only valid when `enabled` is `false`. When `enabled` is `true`, `source` must not be `none`.',
        examples: ['tasks'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Controls whether the estimate is displayed in the budget. This flag primarily affects UI presentation and the response payload. When `false` (and `source` is `none`), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'BudgetEstimateRequest',
    description:
      'Defines how the estimate portion of a budget is configured. This object controls whether the estimate is enabled, what data source it uses, and which tasks (by billable status) are included in calculating the estimate value. When disabled (enabled: false and source: none), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
  },
)

export type BudgetEstimateRequest = Static<typeof BudgetEstimateRequestSchema>

export const BudgetEstimateResponseSchema = Type.Intersect(
  [
    BudgetEstimateRequestSchema,
    Type.Object(
      {
        units: Type.Optional(
          Type.String({
            description:
              'The units of the estimate value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `source` is `none` and `enabled` is `false`, this field will be `null`.',
            examples: ['USD'],
            readOnly: true,
          }),
        ),
        value: Type.Optional(
          Type.Number({
            description:
              'The aggregated estimate value for the budget. This value is computed based on the selected `source` and, when `source` is `tasks`, the specified `billable_status_filter`. When `budget_type` is `time`, represents the aggregated estimated minutes on the parent. When `budget_type` is `cost`, represents the aggregated estimated cost on the parent (estimated time x resource rate). When `source` is `none` and `enabled` is `false`, this field will be `null`.',
            examples: [100],
            readOnly: true,
          }),
        ),
      },
      {
        description:
          'Represents the computed estimate portion of a budget. This object includes the calculated estimate value and its corresponding units. The estimate reflects aggregated data from the configured source, and when source is tasks, the specified billable_status_filter determines which tasks contribute. When disabled (enabled: false and source: none), both value and units will be null.',
      },
    ),
  ],
  { ref: 'BudgetEstimateResponse' },
)

export type BudgetEstimateResponse = Static<typeof BudgetEstimateResponseSchema>

export const BudgetActualRequestSchema = Type.Object(
  {
    billable_status_filter: Type.Optional(
      Type.Union([Type.Literal('billable'), Type.Literal('non_billable'), Type.Literal('any')], {
        description:
          'Billable status filter applied to time tracking entries contributing to the actual value. Determines which entries are included in aggregation. When not provided, defaults to `billable`.',
        examples: ['billable'],
      }),
    ),
  },
  {
    ref: 'BudgetActualRequest',
    description:
      'Defines the configuration of the actual portion of a budget. The actual value represents aggregated time tracking data attributed to the budget’s parent. This object controls which time entries are included based on their billable status. When no entries match the selected filter, the value will be 0.',
  },
)

export type BudgetActualRequest = Static<typeof BudgetActualRequestSchema>

export const BudgetActualResponseSchema = Type.Intersect(
  [
    BudgetActualRequestSchema,
    Type.Object(
      {
        value: Type.Optional(
          Type.Number({
            description:
              'The aggregated actual value for the budget. * When `budget_type` is `time`, represents the total actual minutes from time tracking entries. * When `budget_type` is `cost`, represents the total actual cost, computed as (actual time × resource rate).',
            examples: [100],
            readOnly: true,
          }),
        ),
        units: Type.Optional(
          Type.String({
            description:
              'The units of the actual value. * When `budget_type` is `time`, units are `"minutes"`. * When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level.',
            examples: ['USD'],
            readOnly: true,
          }),
        ),
      },
      {
        description:
          'Represents the computed actual portion of a budget. The actual value is derived from time tracking entries attributed to the budget’s parent, filtered according to the specified billable_status_filter. When budget_type is time, it represents minutes; when budget_type is cost, it represents total cost (actual time × resource rate). When no applicable entries exist, value will be 0.',
      },
    ),
  ],
  { ref: 'BudgetActualResponse' },
)

export type BudgetActualResponse = Static<typeof BudgetActualResponseSchema>

export const BudgetTotalRequestSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the total value is active and should be displayed in the budget. This flag primarily affects UI presentation and the response payload.',
        examples: [true],
      }),
    ),
    value: Type.Optional(
      Type.Number({
        description:
          "The user-set value for the total budget. When `budget_type` is `time`, represents minutes. When `budget_type` is `cost`, represents the monetary amount in the domain's currency. This value is stored separately for each `budget_type`, so switching between types preserves each value.",
        examples: [100],
      }),
    ),
  },
  {
    ref: 'BudgetTotalRequest',
    description:
      'Defines how the total portion of a budget is configured. The total represents a user-defined target value, not an aggregated one. This object specifies whether the total is displayed and the current value for the selected budget_type.',
  },
)

export type BudgetTotalRequest = Static<typeof BudgetTotalRequestSchema>

export const BudgetTotalResponseSchema = Type.Intersect(
  [
    BudgetTotalRequestSchema,
    Type.Object(
      {
        units: Type.Optional(
          Type.String({
            description:
              'The units of the total value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `enabled` is `false`, this field will be `null`.',
            examples: ['USD'],
            readOnly: true,
          }),
        ),
      },
      {
        description:
          'Represents the configured total portion of a budget. The total value is user-defined and may differ for each budget_type. When budget_type is time, it is expressed in minutes; when budget_type is cost, it is expressed in the domain’s ISO 4217 currency code. When enabled is false, both value and units will be null.',
      },
    ),
  ],
  { ref: 'BudgetTotalResponse' },
)

export type BudgetTotalResponse = Static<typeof BudgetTotalResponseSchema>

export const BudgetResponseSchema = Type.Intersect(
  [
    BudgetCompactSchema,
    Type.Object({
      estimate: Type.Optional(BudgetEstimateResponseSchema),
      actual: Type.Optional(BudgetActualResponseSchema),
      total: Type.Optional(BudgetTotalResponseSchema),
      parent: Type.Optional(Type.Intersect([ProjectCompactSchema, Type.Object({})])),
    }),
  ],
  { ref: 'BudgetResponse' },
)

export type BudgetResponse = Static<typeof BudgetResponseSchema>

export const BudgetRequestSchema = Type.Intersect(
  [
    BudgetCompactSchema,
    Type.Object({
      estimate: Type.Optional(BudgetEstimateRequestSchema),
      actual: Type.Optional(BudgetActualRequestSchema),
      total: Type.Optional(BudgetTotalRequestSchema),
      parent: Type.Optional(
        Type.String({
          description:
            'Globally unique ID of the parent object: project. Can only be set on create, immutable thereafter.',
          examples: ['181636'],
        }),
      ),
    }),
  ],
  { ref: 'BudgetRequest' },
)

export type BudgetRequest = Static<typeof BudgetRequestSchema>

export const CustomFieldResponseSchema = Type.Intersect(
  [
    CustomFieldBaseSchema,
    Type.Object({
      representation_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('text'),
            Type.Literal('enum'),
            Type.Literal('multi_enum'),
            Type.Literal('number'),
            Type.Literal('date'),
            Type.Literal('people'),
            Type.Literal('formula'),
            Type.Literal('custom_id'),
            Type.Literal('reference'),
          ],
          {
            description: 'This field tells the type of the custom field.',
            examples: ['number'],
            readOnly: true,
          },
        ),
      ),
      id_prefix: Type.Optional(
        Type.Union([
          Type.String({
            description: 'This field is the unique custom ID string for the custom field.',
            examples: ['ID'],
          }),
          Type.Null(),
        ]),
      ),
      input_restrictions: Type.Optional(
        Type.Array(
          Type.Union(
            [
              Type.Literal('task'),
              Type.Literal('project'),
              Type.Literal('portfolio'),
              Type.Literal('goal'),
              Type.Literal('team'),
              Type.Literal('record'),
            ],
            {
              description:
                '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
            },
          ),
          { examples: [['task']] },
        ),
      ),
      is_formula_field: Type.Optional(
        Type.Boolean({
          description:
            '*Conditional*. This flag describes whether a custom field is a formula custom field.',
          examples: [false],
        }),
      ),
      is_lookup_field: Type.Optional(
        Type.Boolean({
          description:
            '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
          examples: [false],
        }),
      ),
      is_value_read_only: Type.Optional(
        Type.Boolean({
          description: '*Conditional*. This flag describes whether a custom field is read only.',
          examples: [false],
        }),
      ),
      created_by: Type.Optional(Type.Union([UserCompactSchema, Type.Null()])),
      people_value: Type.Optional(
        Type.Array(UserCompactSchema, {
          description:
            '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/reference/users) objects reflects the values of a `people` custom field.',
        }),
      ),
      reference_value: Type.Optional(
        Type.Array(AsanaNamedResourceSchema, {
          description:
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of objects reflects the values of a `reference` custom field.',
        }),
      ),
      html_text_value: Type.Optional(
        Type.Union([
          Type.String({
            description:
              '*Conditional*. Only relevant for custom fields of type `text`. This is the HTML representation of the text value of a custom field, corresponding to the `text_value` plain-text field. See [rich text](/docs/rich-text#reading-rich-text).',
            examples: ['<body>Some Value</body>'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      privacy_setting: Type.Optional(
        Type.Union(
          [Type.Literal('public_with_guests'), Type.Literal('public'), Type.Literal('private')],
          {
            description:
              'The privacy setting of the custom field. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
            examples: ['public_with_guests'],
          },
        ),
      ),
      default_access_level: Type.Optional(
        Type.Union([Type.Literal('admin'), Type.Literal('editor'), Type.Literal('user')], {
          description:
            "The default access level when inviting new members to the custom field. This isn't applied when the `privacy_setting` is `private`, or the user is a guest. For local fields in a project or portfolio, the user must additionally have permission to modify the container itself.",
          examples: ['user'],
        }),
      ),
      resource_subtype: Type.Optional(
        Type.Union(
          [
            Type.Literal('text'),
            Type.Literal('enum'),
            Type.Literal('multi_enum'),
            Type.Literal('number'),
            Type.Literal('date'),
            Type.Literal('people'),
            Type.Literal('reference'),
          ],
          {
            description: 'The type of the custom field. Must be one of the given values.\n',
            examples: ['text'],
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { ref: 'CustomFieldResponse' },
)

export type CustomFieldResponse = Static<typeof CustomFieldResponseSchema>

export const CustomFieldSettingCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['custom_field_setting'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CustomFieldSettingCompact',
    description:
      'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
  },
)

export type CustomFieldSettingCompact = Static<typeof CustomFieldSettingCompactSchema>

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = Static<typeof CustomFieldSettingBaseSchema>

export const CustomFieldSettingResponseSchema = Type.Intersect(
  [
    CustomFieldSettingCompactSchema,
    Type.Object({
      project: Type.Optional(
        Type.Intersect([
          ProjectCompactSchema,
          Type.Object(
            {},
            {
              description:
                '*Deprecated: new integrations should prefer the `parent` field.* The id of the project that this custom field settings refers to.',
              readOnly: true,
            },
          ),
        ]),
      ),
      is_important: Type.Optional(
        Type.Boolean({
          description:
            '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a project or portfolio.',
          examples: [false],
          readOnly: true,
        }),
      ),
      parent: Type.Optional(
        Type.Intersect([
          ProjectCompactSchema,
          Type.Object(
            {},
            {
              description:
                'The parent to which the custom field is applied. This can be a project or portfolio and indicates that the tasks or projects that the parent contains may be given custom field values for this custom field.',
              readOnly: true,
            },
          ),
        ]),
      ),
      custom_field: Type.Optional(
        Type.Intersect([
          CustomFieldResponseSchema,
          Type.Object(
            {},
            { description: 'The custom field that is applied to the `parent`.', readOnly: true },
          ),
        ]),
      ),
    }),
  ],
  { ref: 'CustomFieldSettingResponse' },
)

export type CustomFieldSettingResponse = Static<typeof CustomFieldSettingResponseSchema>

export const CustomTypeCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['custom_type'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the custom type.', examples: ['Bug ticket'] }),
    ),
    asana_created_type_identifier: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('COMMAND_TICKET'),
            Type.Literal('COMMAND_RELEASE'),
            Type.Literal('COMMAND_TEAMSPACE'),
            Type.Literal('SERVICE_TICKET'),
            Type.Literal('SERVICE_CONVERSATION'),
            Type.Literal('SERVICE_QUEUE'),
          ],
          {
            description:
              '*Read-only*. A stable identifier present when this custom type was created by Asana as part of an Asana product (for example, a Command ticket type or a Service queue type). `null` for custom types created by users, and for Asana-created types that do not have a public identifier yet. New values may be added over time as Asana products introduce new types; integrations should tolerate unrecognized values.',
            examples: ['COMMAND_TICKET'],
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CustomTypeCompact',
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nCustom Types extend the types of Asana Objects.',
  },
)

export type CustomTypeCompact = Static<typeof CustomTypeCompactSchema>

export const CustomTypeBaseSchema = CustomTypeCompactSchema

export type CustomTypeBase = Static<typeof CustomTypeBaseSchema>

export const CustomTypeStatusOptionCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['custom_type_status_option'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the custom type status option.',
        examples: ['Solution pending'],
      }),
    ),
  },
  {
    ref: 'CustomTypeStatusOptionCompact',
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
  },
)

export type CustomTypeStatusOptionCompact = Static<typeof CustomTypeStatusOptionCompactSchema>

export const CustomTypeStatusOptionResponseSchema = Type.Intersect(
  [
    CustomTypeStatusOptionCompactSchema,
    Type.Object({
      completion_state: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The completion state the custom type status option corresponds to, all custom types must have one ‘Incomplete’ and ‘Complete’ status option.',
            examples: ['Incomplete'],
          }),
          Type.Null(),
        ]),
      ),
      enabled: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'Whether or not the custom type status option is a selectable value for the custom type.',
            examples: [true],
          }),
          Type.Null(),
        ]),
      ),
      color: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The color associated with the custom type status option. Defaults to ‘none’.',
            examples: ['blue'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'CustomTypeStatusOptionResponse' },
)

export type CustomTypeStatusOptionResponse = Static<typeof CustomTypeStatusOptionResponseSchema>

export const CustomTypeResponseSchema = Type.Intersect(
  [
    CustomTypeCompactSchema,
    Type.Object({
      status_options: Type.Optional(
        Type.Union([
          Type.Array(CustomTypeStatusOptionResponseSchema, {
            description: 'The available options for the custom type.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'CustomTypeResponse' },
)

export type CustomTypeResponse = Static<typeof CustomTypeResponseSchema>

export const CustomTypeStatusOptionBaseSchema = CustomTypeStatusOptionCompactSchema

export type CustomTypeStatusOptionBase = Static<typeof CustomTypeStatusOptionBaseSchema>

export const DependencyTypeRequestSchema = Type.Object({}, { ref: 'DependencyTypeRequest' })

export type DependencyTypeRequest = Static<typeof DependencyTypeRequestSchema>

export const SectionCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['section'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the section (i.e. the text displayed as the section header).',
        examples: ['Next Actions'],
      }),
    ),
  },
  {
    ref: 'SectionCompact',
    description:
      'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
  },
)

export type SectionCompact = Static<typeof SectionCompactSchema>

export const TaskMembershipSchema = Type.Object(
  {
    project: Type.Optional(ProjectCompactSchema),
    section: Type.Optional(Type.Union([SectionCompactSchema, Type.Null()])),
  },
  { ref: 'TaskMembership' },
)

export type TaskMembership = Static<typeof TaskMembershipSchema>

export const EffectiveTaskMembershipSchema = Type.Intersect(
  [
    TaskMembershipSchema,
    Type.Object({
      is_inherited: Type.Optional(
        Type.Boolean({
          description:
            'Whether this membership is inherited from an ancestor task (`true`) or is a direct membership (`false`).',
          examples: [false],
        }),
      ),
    }),
  ],
  {
    ref: 'EffectiveTaskMembership',
    description:
      "A task's project membership, indicating whether the membership is direct or inherited from an ancestor task.",
  },
)

export type EffectiveTaskMembership = Static<typeof EffectiveTaskMembershipSchema>

export const EmptyResponseSchema = Type.Object(
  {},
  {
    ref: 'EmptyResponse',
    description:
      'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
  },
)

export type EmptyResponse = Static<typeof EmptyResponseSchema>

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = Static<typeof EnumOptionBaseSchema>

export const EnumOptionInsertRequestSchema = Type.Object(
  {
    enum_option: Type.String({
      description: 'The gid of the enum option to relocate.',
      examples: ['97285'],
    }),
    before_enum_option: Type.Optional(
      Type.String({
        description:
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
        examples: ['12345'],
      }),
    ),
    after_enum_option: Type.Optional(
      Type.String({
        description:
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
        examples: ['12345'],
      }),
    ),
  },
  { ref: 'EnumOptionInsertRequest' },
)

export type EnumOptionInsertRequest = Static<typeof EnumOptionInsertRequestSchema>

export const EnumOptionRequestSchema = Type.Intersect(
  [
    EnumOptionSchema,
    Type.Object({
      insert_before: Type.Optional(
        Type.String({
          description:
            'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
          examples: ['12345'],
        }),
      ),
      insert_after: Type.Optional(
        Type.String({
          description:
            'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
          examples: ['12345'],
        }),
      ),
    }),
  ],
  { ref: 'EnumOptionRequest' },
)

export type EnumOptionRequest = Static<typeof EnumOptionRequestSchema>

export const ErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'Message providing more detail about the error that occurred, if available.',
        examples: ['project: Missing input'],
        readOnly: true,
      }),
    ),
    help: Type.Optional(
      Type.String({
        description:
          'Additional information directing developers to resources on how to address and fix the problem, if available.',
        examples: [
          "For more information on API status codes and how to handle them, read the docs on errors: https://asana.github.io/developer-docs/#errors'",
        ],
        readOnly: true,
      }),
    ),
    phrase: Type.Optional(
      Type.String({
        description:
          "*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana's logs.",
        examples: ['6 sad squid snuggle softly'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorResponseSchema = Type.Object(
  { errors: Type.Optional(Type.Array(ErrorSchema)) },
  {
    ref: 'ErrorResponse',
    description:
      'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const EventResponseSchema = Type.Object(
  {
    user: Type.Optional(
      Type.Intersect([
        UserCompactSchema,
        Type.Any({ description: 'The user who triggered the event.' }),
      ]),
    ),
    resource: Type.Optional(
      Type.Intersect([
        AsanaNamedResourceSchema,
        Type.Any({
          description: 'The resource which has triggered the event by being modified in some way.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.String({
        description:
          '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
    action: Type.Optional(
      Type.String({
        description:
          'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
        examples: ['changed'],
        readOnly: true,
      }),
    ),
    parent: Type.Optional(
      Type.Intersect([
        AsanaNamedResourceSchema,
        Type.Any({
          description:
            'For added/removed events, the parent object that resource was added to or removed from. The parent will be `null` for other event types.',
        }),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the event occurred.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    change: Type.Optional(
      Type.Object(
        {
          field: Type.Optional(
            Type.String({
              description: 'The name of the field that has changed in the resource.',
              examples: ['assignee'],
              readOnly: true,
            }),
          ),
          action: Type.Optional(
            Type.String({
              description:
                'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
              examples: ['changed'],
              readOnly: true,
            }),
          ),
          new_value: Type.Optional(
            Type.Any({
              description:
                "*Conditional.* This property is only present when the value of the event's `change.action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
              examples: [{ gid: '12345', resource_type: 'user' }],
            }),
          ),
          added_value: Type.Optional(
            Type.Any({
              description:
                "*Conditional.* This property is only present when the value of the event's `change.action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
              examples: [{ gid: '12345', resource_type: 'user' }],
            }),
          ),
          removed_value: Type.Optional(
            Type.Any({
              description:
                "*Conditional.* This property is only present when the value of the event's `change.action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
              examples: [{ gid: '12345', resource_type: 'user' }],
            }),
          ),
        },
        {
          description:
            'Information about the type of change that has occurred. This field is only present when the value of the property `action`, describing the action taken on the **resource**, is `changed`.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'EventResponse',
    description:
      "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event's user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
  },
)

export type EventResponse = Static<typeof EventResponseSchema>

export const GoalAddSubgoalRequestSchema = Type.Object(
  {
    subgoal: Type.String({
      description: 'The goal gid to add as subgoal to a parent goal',
      examples: ['1331'],
    }),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    insert_after: Type.Optional(
      Type.String({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
  },
  { ref: 'GoalAddSubgoalRequest' },
)

export type GoalAddSubgoalRequest = Static<typeof GoalAddSubgoalRequestSchema>

export const GoalAddSupportingWorkRequestSchema = Type.Object(
  {
    supporting_work: Type.String({
      description: 'The project/task/portfolio gid to add as supporting work for a goal',
      examples: ['1331'],
    }),
  },
  { ref: 'GoalAddSupportingWorkRequest' },
)

export type GoalAddSupportingWorkRequest = Static<typeof GoalAddSupportingWorkRequestSchema>

export const GoalBaseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['goal'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the goal.', examples: ['Grow web traffic by 30%'] }),
    ),
    html_notes: Type.Optional(
      Type.String({
        description:
          'The notes of the goal with formatting as HTML. See [rich text](/docs/rich-text).',
        examples: ['<body>Start building brand awareness.</body>'],
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description:
          'Free-form textual information associated with the goal (i.e. its description).',
        examples: ['Start building brand awareness.'],
      }),
    ),
    due_on: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
          examples: ['2019-09-15'],
        }),
        Type.Null(),
      ]),
    ),
    start_on: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
          examples: ['2019-09-14'],
        }),
        Type.Null(),
      ]),
    ),
    is_workspace_level: Type.Optional(
      Type.Boolean({
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization. Whether the goal belongs to the `workspace` (and is listed as part of the workspace’s goals) or not. If it isn’t a workspace-level goal, it is a team-level goal, and is associated with the goal’s team.',
        examples: [true],
      }),
    ),
    liked: Type.Optional(
      Type.Boolean({
        description: 'True if the goal is liked by the authorized user, false if not.',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'GoalBase',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type GoalBase = Static<typeof GoalBaseSchema>

export const GoalCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['goal'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the goal.', examples: ['Grow web traffic by 30%'] }),
    ),
    owner: Type.Optional(
      Type.Intersect([UserCompactSchema, Type.Union([Type.Object({}), Type.Null()])]),
    ),
  },
  {
    ref: 'GoalCompact',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type GoalCompact = Static<typeof GoalCompactSchema>

export const GoalMetricBaseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.Literal('number', {
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['number'],
        readOnly: true,
      }),
    ),
    precision: Type.Optional(
      Type.Integer({
        description:
          '*Conditional*. Only relevant for goal metrics of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
        examples: [2],
      }),
    ),
    unit: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('currency'), Type.Literal('percentage')], {
        description: 'A supported unit of measure for the goal metric, or none.',
      }),
    ),
    currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
          examples: ['EUR'],
        }),
        Type.Null(),
      ]),
    ),
    initial_number_value: Type.Optional(
      Type.Number({
        description: 'This number is the start value of a goal metric of type number.',
        examples: [5.2],
      }),
    ),
    target_number_value: Type.Optional(
      Type.Number({
        description:
          'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
        examples: [10.2],
      }),
    ),
    current_number_value: Type.Optional(
      Type.Number({
        description: 'This number is the current value of a goal metric of type number.',
        examples: [8.12],
      }),
    ),
    current_display_value: Type.Optional(
      Type.String({
        description: 'This string is the current value of a goal metric of type string.',
        examples: ['8.12'],
        readOnly: true,
      }),
    ),
    progress_source: Type.Optional(
      Type.Union(
        [
          Type.Literal('manual'),
          Type.Literal('subgoal_progress'),
          Type.Literal('project_task_completion'),
          Type.Literal('project_milestone_completion'),
          Type.Literal('task_completion'),
          Type.Literal('external'),
        ],
        {
          description:
            "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals, projects, or tasks, or managed by an integration with an external data source, such as Salesforce.",
          examples: ['manual'],
        },
      ),
    ),
    is_custom_weight: Type.Optional(
      Type.Boolean({
        description:
          "*Conditional*. Only relevant if `metric.progress_source` is one of `subgoal_progress`, `project_task_completion`, `project_milestone_completion`, or `task_completion`. If true, we use the supporting object's custom weight to calculate the goal's progress. If false, we treat all supporting objects as equally weighted",
        examples: [false],
      }),
    ),
  },
  {
    ref: 'GoalMetricBase',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type GoalMetricBase = Static<typeof GoalMetricBaseSchema>

export const GoalRemoveSupportingRelationshipRequestSchema = Type.Object(
  {
    supporting_resource: Type.String({
      description:
        'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, task, or portfolio.',
      examples: ['12345'],
    }),
  },
  { ref: 'GoalRemoveSupportingRelationshipRequest' },
)

export type GoalRemoveSupportingRelationshipRequest = Static<
  typeof GoalRemoveSupportingRelationshipRequestSchema
>

export const GoalAddSupportingRelationshipRequestSchema = Type.Object(
  {
    supporting_resource: Type.String({
      description:
        'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, task, or portfolio.',
      examples: ['12345'],
    }),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
        examples: ['1331'],
      }),
    ),
    insert_after: Type.Optional(
      Type.String({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
        examples: ['1331'],
      }),
    ),
    contribution_weight: Type.Optional(
      Type.Number({
        description:
          'Defines how much the supporting goal’s progress contributes to the parent goal’s overall progress. When used with automatically calculated [Goal Metrics](/reference/creategoalmetric) (such as `progress_source = subgoal_progress`), this value must be greater than 0 for the subgoal to count toward the parent goal’s progress.\nAccepts a number between 0 and 1 (inclusive). Defaults to `0`.',
        examples: [0],
      }),
    ),
  },
  { ref: 'GoalAddSupportingRelationshipRequest' },
)

export type GoalAddSupportingRelationshipRequest = Static<
  typeof GoalAddSupportingRelationshipRequestSchema
>

export const GoalMetricCurrentValueRequestSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
    current_number_value: Type.Optional(
      Type.Number({
        description:
          '*Conditional*. This number is the current value of a goal metric of type number.',
        examples: [8.12],
      }),
    ),
  },
  {
    ref: 'GoalMetricCurrentValueRequest',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type GoalMetricCurrentValueRequest = Static<typeof GoalMetricCurrentValueRequestSchema>

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = Static<typeof GoalMetricRequestSchema>

export const GoalRemoveSubgoalRequestSchema = Type.Object(
  {
    subgoal: Type.String({
      description: 'The goal gid to remove as subgoal from the parent goal',
      examples: ['1331'],
    }),
  },
  { ref: 'GoalRemoveSubgoalRequest' },
)

export type GoalRemoveSubgoalRequest = Static<typeof GoalRemoveSubgoalRequestSchema>

export const GoalRequestBaseSchema = Type.Intersect(
  [
    GoalBaseSchema,
    Type.Object({
      team: Type.Optional(
        Type.Union([
          Type.String({
            description:
              '*Conditional*. This property is only present when the `workspace` provided is an organization.',
            examples: ['12345'],
          }),
          Type.Null(),
        ]),
      ),
      workspace: Type.Optional(
        Type.String({ description: 'The `gid` of a workspace.', examples: ['12345'] }),
      ),
      time_period: Type.Optional(
        Type.Union([
          Type.String({ description: 'The `gid` of a time period.', examples: ['12345'] }),
          Type.Null(),
        ]),
      ),
      owner: Type.Optional(
        Type.Union([
          Type.String({ description: 'The `gid` of a user.', examples: ['12345'] }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'GoalRequestBase' },
)

export type GoalRequestBase = Static<typeof GoalRequestBaseSchema>

export const GoalRequestSchema = Type.Intersect(
  [
    GoalRequestBaseSchema,
    Type.Object({
      followers: Type.Optional(
        Type.Array(Type.String({ description: 'The `gid` of a user.' }), { examples: [['12345']] }),
      ),
    }),
  ],
  { ref: 'GoalRequest' },
)

export type GoalRequest = Static<typeof GoalRequestSchema>

export const GoalUpdateRequestSchema = Type.Intersect(
  [
    GoalRequestBaseSchema,
    Type.Object({
      status: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
            examples: ['green'],
          }),
          Type.Null(),
        ]),
      ),
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description:
              '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
          {
            description:
              'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
            examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
          },
        ),
      ),
      html_custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
          }),
          {
            description:
              'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          },
        ),
      ),
    }),
  ],
  { ref: 'GoalUpdateRequest' },
)

export type GoalUpdateRequest = Static<typeof GoalUpdateRequestSchema>

export const LikeSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the object, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    user: Type.Optional(UserCompactSchema),
  },
  { ref: 'Like', description: "An object to represent a user's like." },
)

export type Like = Static<typeof LikeSchema>

export const TeamCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['team'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the team.', examples: ['Marketing'] }),
    ),
  },
  {
    ref: 'TeamCompact',
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>teams:read</code></p>\n\nA *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
  },
)

export type TeamCompact = Static<typeof TeamCompactSchema>

export const TimePeriodCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['time_period'],
        readOnly: true,
      }),
    ),
    end_on: Type.Optional(
      Type.String({
        description: 'The localized end date of the time period in `YYYY-MM-DD` format.',
        examples: ['2019-09-14'],
      }),
    ),
    start_on: Type.Optional(
      Type.String({
        description: 'The localized start date of the time period in `YYYY-MM-DD` format.',
        examples: ['2019-09-13'],
      }),
    ),
    period: Type.Optional(
      Type.Union(
        [
          Type.Literal('FY'),
          Type.Literal('H1'),
          Type.Literal('H2'),
          Type.Literal('Q1'),
          Type.Literal('Q2'),
          Type.Literal('Q3'),
          Type.Literal('Q4'),
        ],
        { description: 'The cadence and index of the time period.', examples: ['Q1'] },
      ),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'A string representing the cadence code and the fiscal year.',
        examples: ['Q1 FY22'],
      }),
    ),
  },
  {
    ref: 'TimePeriodCompact',
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_periods:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
  },
)

export type TimePeriodCompact = Static<typeof TimePeriodCompactSchema>

export const StatusUpdateCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['status_update'],
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the status update.',
        examples: ['Status Update - Jun 15'],
      }),
    ),
    resource_subtype: Type.Optional(
      Type.Union(
        [
          Type.Literal('project_status_update'),
          Type.Literal('portfolio_status_update'),
          Type.Literal('goal_status_update'),
        ],
        {
          description:
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
          examples: ['project_status_update'],
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'StatusUpdateCompact',
    description:
      "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the object.",
  },
)

export type StatusUpdateCompact = Static<typeof StatusUpdateCompactSchema>

export const GoalResponseSchema = Type.Intersect(
  [
    GoalBaseSchema,
    Type.Object({
      likes: Type.Optional(
        Type.Array(LikeSchema, {
          description: 'Array of likes for users who have liked this goal.',
          readOnly: true,
        }),
      ),
      num_likes: Type.Optional(
        Type.Integer({
          description: 'The number of users who have liked this goal.',
          examples: [5],
          readOnly: true,
        }),
      ),
      team: Type.Optional(
        Type.Intersect([
          TeamCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  '*Conditional*. This property is only present when the `workspace` provided is an organization.',
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      workspace: Type.Optional(Type.Intersect([WorkspaceCompactSchema, Type.Object({})])),
      followers: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: 'Array of users who are members of this goal.',
        }),
      ),
      time_period: Type.Optional(
        Type.Intersect([TimePeriodCompactSchema, Type.Union([Type.Object({}), Type.Null()])]),
      ),
      metric: Type.Optional(
        Type.Intersect([
          GoalMetricBaseSchema,
          Type.Union([
            Type.Object({
              can_manage: Type.Optional(
                Type.Boolean({
                  description:
                    '*Conditional*. Only relevant for `progress_source` of type `external`. This boolean indicates whether the requester has the ability to update the current value of this metric. This returns `true` if the external metric was created by the requester, `false` otherwise.',
                  examples: [true],
                  readOnly: true,
                }),
              ),
            }),
            Type.Null(),
          ]),
        ]),
      ),
      owner: Type.Optional(
        Type.Intersect([UserCompactSchema, Type.Union([Type.Object({}), Type.Null()])]),
      ),
      current_status_update: Type.Optional(
        Type.Intersect([
          StatusUpdateCompactSchema,
          Type.Union([
            Type.Any({ description: 'The latest `status_update` posted to this goal.' }),
            Type.Null(),
          ]),
        ]),
      ),
      status: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
            examples: ['green'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      privacy_setting: Type.Optional(
        Type.Union([Type.Literal('public_to_workspace'), Type.Literal('members_only')], {
          description: 'The privacy setting of the goal.',
          examples: ['public_to_workspace'],
        }),
      ),
      default_access_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admin'),
            Type.Literal('editor'),
            Type.Literal('commenter'),
            Type.Literal('viewer'),
          ],
          {
            description: 'The default access level when inviting new members to the goal',
            examples: ['editor'],
          },
        ),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldCompactSchema, {
          description:
            'Array of custom field values applied directly to the goal itself. These represent the values set on the goal, not the fields available for items in the goal.',
        }),
      ),
      custom_field_settings: Type.Optional(
        Type.Array(CustomFieldSettingResponseSchema, {
          description:
            'Array of custom field definitions that are enabled for the goal. These represent which custom fields are available to be used on items within the goal, but do not include any values.',
        }),
      ),
    }),
  ],
  { ref: 'GoalResponse' },
)

export type GoalResponse = Static<typeof GoalResponseSchema>

export const GoalRelationshipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['goal_relationship'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.Union([Type.Literal('subgoal'), Type.Literal('supporting_work')], {
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['subgoal'],
        readOnly: true,
      }),
    ),
    supporting_resource: Type.Optional(
      Type.Intersect([
        ProjectCompactSchema,
        Type.Object(
          {},
          {
            description:
              'The supporting resource that supports the goal. This can be either a project, task, portfolio, or goal.',
            readOnly: true,
          },
        ),
      ]),
    ),
    contribution_weight: Type.Optional(
      Type.Number({
        description:
          "The weight that the supporting resource's progress contributes to the supported goal's progress. This can be 0, 1, or any value in between.",
        examples: [1],
      }),
    ),
  },
  {
    ref: 'GoalRelationshipCompact',
    description:
      'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, a task, or a portfolio.',
  },
)

export type GoalRelationshipCompact = Static<typeof GoalRelationshipCompactSchema>

export const GoalRelationshipBaseSchema = Type.Intersect(
  [
    GoalRelationshipCompactSchema,
    Type.Object({
      supported_goal: Type.Optional(
        Type.Intersect([
          GoalCompactSchema,
          Type.Object(
            {},
            { description: 'The goal that the supporting resource supports.', readOnly: true },
          ),
        ]),
      ),
    }),
  ],
  { ref: 'GoalRelationshipBase' },
)

export type GoalRelationshipBase = Static<typeof GoalRelationshipBaseSchema>

export const GoalRelationshipRequestSchema = Type.Intersect(
  [GoalRelationshipBaseSchema, Type.Object({})],
  { ref: 'GoalRelationshipRequest' },
)

export type GoalRelationshipRequest = Static<typeof GoalRelationshipRequestSchema>

export const GoalRelationshipResponseSchema = Type.Intersect(
  [GoalRelationshipBaseSchema, Type.Object({})],
  { ref: 'GoalRelationshipResponse' },
)

export type GoalRelationshipResponse = Static<typeof GoalRelationshipResponseSchema>

export const PortfolioCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['portfolio'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the portfolio.', examples: ['Bug Portfolio'] }),
    ),
    resource_subtype: Type.Optional(
      Type.Union([Type.Literal('default_portfolio'), Type.Literal('custom')], {
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['default_portfolio'],
      }),
    ),
  },
  {
    ref: 'PortfolioCompact',
    description:
      'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/reference/project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 1500 items and, like projects, a max of 20 custom fields.',
  },
)

export type PortfolioCompact = Static<typeof PortfolioCompactSchema>

export const ProjectTemplateCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['project_template'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the project template.', examples: ['Packing list'] }),
    ),
  },
  {
    ref: 'ProjectTemplateCompact',
    description:
      'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
  },
)

export type ProjectTemplateCompact = Static<typeof ProjectTemplateCompactSchema>

export const GraphExportCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['graph_export'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    download_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'Download this URL to retrieve the full export\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
          examples: [
            'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
          ],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which this resource was completed.',
        examples: ['2012-02-22T03:06:58.147Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GraphExportCompact',
    description:
      'A *graph_export* object represents a request to export the data starting from a parent object',
  },
)

export type GraphExportCompact = Static<typeof GraphExportCompactSchema>

export const ResourceExportCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['export_request'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the resource export object was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    download_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'Download this URL to retrieve the full export\nin [JSON Lines](https://jsonlines.org/) format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or failed.*',
          examples: [
            'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/object_export/7588024658887731/download/ object_export_2563645399633793_7588024658887731_2023018-201726.jsonl.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Credential=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host',
          ],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which this resource was completed. This will be null if the export is still in progress.',
        examples: ['2012-02-22T03:06:58.147Z'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ResourceExportCompact',
    description:
      'A *resource_export* object represents a request to bulk export objects for one or more resources.',
  },
)

export type ResourceExportCompact = Static<typeof ResourceExportCompactSchema>

export const JobCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['job'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['duplicate_task'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_started'),
          Type.Literal('in_progress'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
        ],
        {
          description: 'The current status of this job.',
          examples: ['in_progress'],
          readOnly: true,
        },
      ),
    ),
    dates_rollup_progress: Type.Optional(
      Type.Object(
        {
          updated_tasks: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of tasks whose dates have been reconciled so far.',
              examples: [12],
              readOnly: true,
            }),
          ),
          total_tasks: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                'The total number of tasks discovered for reconciliation so far. This value may increase while the job is running and is final when the job completes.',
              examples: [40],
              readOnly: true,
            }),
          ),
        },
        {
          description:
            'Progress of a subtask date rollup job. Only present on project rollup jobs; the object is empty until the job discovers tasks to reconcile.',
          readOnly: true,
        },
      ),
    ),
    new_portfolio: Type.Optional(PortfolioCompactSchema),
    new_project: Type.Optional(ProjectCompactSchema),
    new_task: Type.Optional(
      Type.Intersect([TaskCompactSchema, Type.Union([Type.Object({}), Type.Null()])]),
    ),
    new_project_template: Type.Optional(ProjectTemplateCompactSchema),
    new_graph_export: Type.Optional(GraphExportCompactSchema),
    new_resource_export: Type.Optional(ResourceExportCompactSchema),
  },
  {
    ref: 'JobCompact',
    description: 'A *job* is an object representing a process that handles asynchronous work.',
  },
)

export type JobCompact = Static<typeof JobCompactSchema>

export const JobBaseSchema = JobCompactSchema

export type JobBase = Static<typeof JobBaseSchema>

export const JobResponseSchema = JobCompactSchema

export type JobResponse = Static<typeof JobResponseSchema>

export const MarkNotificationsRequestSchema = Type.Object(
  {
    workspace: Type.String({
      description: 'GID of the workspace used to route the request.',
      examples: ['31326'],
    }),
    notification_gids: Type.Array(Type.String({ description: 'The `gid` of a notification.' }), {
      minItems: 1,
      maxItems: 50,
      description:
        'The notifications to update. Between 1 and 50 GIDs may be supplied, and duplicate GIDs are ignored.',
      examples: [['1234567890', '1234567891']],
    }),
  },
  { ref: 'MarkNotificationsRequest' },
)

export type MarkNotificationsRequest = Static<typeof MarkNotificationsRequestSchema>

export const MarkNotificationsResponseSchema = Type.Object(
  {
    failed_gids: Type.Optional(
      Type.Array(
        Type.String({ description: 'The `gid` of a notification that failed to update.' }),
        {
          description:
            'The GIDs from notification_gids that could not be updated, for example because the notification does not exist, does not belong to the caller, or has been deleted. GIDs not listed here were updated successfully. Empty when every GID succeeded.',
          examples: [['1234567891']],
        },
      ),
    ),
  },
  { ref: 'MarkNotificationsResponse' },
)

export type MarkNotificationsResponse = Static<typeof MarkNotificationsResponseSchema>

export const MemberCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({ description: 'The type of the member (team or user)', examples: ['user'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the member', examples: ['Greg Sanchez'] }),
    ),
  },
  { ref: 'MemberCompact', description: 'A *member* object represents either a team or user.' },
)

export type MemberCompact = Static<typeof MemberCompactSchema>

export const GoalMembershipBaseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({ description: 'The base type of this resource.', examples: ['membership'] }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description: 'The type of membership.',
        examples: ['goal_membership'],
        readOnly: true,
      }),
    ),
    member: Type.Optional(MemberCompactSchema),
    parent: Type.Optional(Type.Intersect([GoalCompactSchema, Type.Object({}, { readOnly: true })])),
    role: Type.Optional(
      Type.Union([Type.Literal('commenter'), Type.Literal('editor')], {
        description: '*Deprecated: Describes if the member is a commenter or editor in goal.*',
        examples: ['editor'],
        deprecated: true,
      }),
    ),
    access_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('viewer'),
          Type.Literal('commenter'),
          Type.Literal('editor'),
          Type.Literal('admin'),
        ],
        {
          description:
            '"Describes the membership access level for the goal. This is preferred over role."',
          examples: ['editor'],
        },
      ),
    ),
    goal: Type.Optional(
      Type.Intersect([
        GoalCompactSchema,
        Type.Object(
          {},
          {
            description:
              '*Deprecated: new integrations should prefer the `parent` field.* A *Goal* is an object in the goal-tracking system that helps your organization drive measurable results.',
            deprecated: true,
            readOnly: true,
          },
        ),
      ]),
    ),
  },
  {
    ref: 'GoalMembershipBase',
    description: "This object represents a user's connection to a goal.",
  },
)

export type GoalMembershipBase = Static<typeof GoalMembershipBaseSchema>

export const GoalMembershipCompactSchema = Type.Intersect(
  [
    GoalMembershipBaseSchema,
    Type.Object({
      is_commenter: Type.Optional(
        Type.Boolean({
          description:
            '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is comment only in goal. This field is deprecated and will always be null.',
          examples: [false],
          deprecated: true,
          readOnly: true,
        }),
      ),
      is_editor: Type.Optional(
        Type.Boolean({
          description:
            '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is editor in goal. This field is deprecated and will always be null.',
          examples: [false],
          deprecated: true,
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'GoalMembershipCompact' },
)

export type GoalMembershipCompact = Static<typeof GoalMembershipCompactSchema>

export const ProjectMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['project_membership'],
        readOnly: true,
      }),
    ),
    parent: Type.Optional(ProjectCompactSchema),
    member: Type.Optional(MemberCompactSchema),
    access_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('admin'),
          Type.Literal('editor'),
          Type.Literal('commenter'),
          Type.Literal('viewer'),
        ],
        {
          description:
            'Whether the member has admin, editor, commenter, or viewer access to the project.',
          examples: ['admin'],
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'ProjectMembershipCompact',
    description:
      "This object describes a team or a user's membership to a project including their level of access (Admin, Editor, Commenter, or Viewer).",
  },
)

export type ProjectMembershipCompact = Static<typeof ProjectMembershipCompactSchema>

export const ProjectMembershipCompactResponseSchema = Type.Intersect(
  [
    ProjectMembershipCompactSchema,
    Type.Object({
      resource_type: Type.Optional(
        Type.String({ description: 'The base type of this resource.', examples: ['membership'] }),
      ),
      resource_subtype: Type.Optional(
        Type.String({ description: 'Type of the membership.', examples: ['project_membership'] }),
      ),
    }),
  ],
  { ref: 'ProjectMembershipCompactResponse' },
)

export type ProjectMembershipCompactResponse = Static<typeof ProjectMembershipCompactResponseSchema>

export const PortfolioMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['portfolio_membership'],
        readOnly: true,
      }),
    ),
    parent: Type.Optional(PortfolioCompactSchema),
    member: Type.Optional(MemberCompactSchema),
    access_level: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('editor'), Type.Literal('viewer')], {
        description:
          'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
        examples: ['admin'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PortfolioMembershipCompact',
    description: 'This object determines if a user is a member of a portfolio.',
  },
)

export type PortfolioMembershipCompact = Static<typeof PortfolioMembershipCompactSchema>

export const PortfolioMembershipCompactResponseSchema = Type.Intersect(
  [
    PortfolioMembershipCompactSchema,
    Type.Object({
      resource_type: Type.Optional(
        Type.String({ description: 'The base type of this resource.', examples: ['membership'] }),
      ),
      resource_subtype: Type.Optional(
        Type.String({ description: 'Type of the membership.', examples: ['portfolio_membership'] }),
      ),
    }),
  ],
  { ref: 'PortfolioMembershipCompactResponse' },
)

export type PortfolioMembershipCompactResponse = Static<
  typeof PortfolioMembershipCompactResponseSchema
>

export const CustomFieldMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['custom_field_membership'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description: 'Type of the membership.',
        examples: ['custom_field_membership'],
      }),
    ),
    parent: Type.Optional(CustomFieldCompactSchema),
    member: Type.Optional(MemberCompactSchema),
    access_level: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('editor'), Type.Literal('user')], {
        description: 'Whether the member has admin, editor, or user access to the custom field.',
        examples: ['admin'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CustomFieldMembershipCompact',
    description:
      "This object describes a user or team's membership to a custom field including their level of access (Admin, Editor, or User).",
  },
)

export type CustomFieldMembershipCompact = Static<typeof CustomFieldMembershipCompactSchema>

export const CustomTypeMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['custom_type_membership'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({ description: 'Type of the membership.', examples: ['custom_type_membership'] }),
    ),
    parent: Type.Optional(CustomTypeCompactSchema),
    member: Type.Optional(MemberCompactSchema),
    access_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('admin'),
          Type.Literal('editor'),
          Type.Literal('user'),
          Type.Literal('viewer'),
        ],
        {
          description:
            'Whether the member has admin, editor, user, or viewer access to the custom type.',
          examples: ['admin'],
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'CustomTypeMembershipCompact',
    description:
      "This object describes a user or team's membership to a custom type including their level of access (Admin, Editor, User, or Viewer).",
  },
)

export type CustomTypeMembershipCompact = Static<typeof CustomTypeMembershipCompactSchema>

export const TableCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['table'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the table.', examples: ['Vendor contracts'] }),
    ),
  },
  {
    ref: 'TableCompact',
    description:
      'A *table* is a container for structured records (rows), with columns defined by custom field settings.',
  },
)

export type TableCompact = Static<typeof TableCompactSchema>

export const TableMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['membership'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({ description: 'Type of the membership.', examples: ['table_membership'] }),
    ),
    parent: Type.Optional(TableCompactSchema),
    member: Type.Optional(MemberCompactSchema),
    access_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('admin'),
          Type.Literal('editor'),
          Type.Literal('commenter'),
          Type.Literal('viewer'),
        ],
        {
          description: "The member's access level in the table.",
          examples: ['viewer'],
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'TableMembershipCompact', description: "A user or team's membership in a table." },
)

export type TableMembershipCompact = Static<typeof TableMembershipCompactSchema>

export const RecordItemCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['record'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the record.', examples: ['Q3 renewal'] }),
    ),
  },
  {
    ref: 'RecordItemCompact',
    description:
      "A *record* is a single row in a table. Fields on a record are backed by the table's custom field settings.",
  },
)

export type RecordItemCompact = Static<typeof RecordItemCompactSchema>

export const RecordMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['membership'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({ description: 'Type of the membership.', examples: ['record_membership'] }),
    ),
    parent: Type.Optional(RecordItemCompactSchema),
    member: Type.Optional(MemberCompactSchema),
    access_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('admin'),
          Type.Literal('editor'),
          Type.Literal('commenter'),
          Type.Literal('viewer'),
        ],
        {
          description: "The member's access level in the record.",
          examples: ['viewer'],
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'RecordMembershipCompact', description: "A user or team's membership in a record." },
)

export type RecordMembershipCompact = Static<typeof RecordMembershipCompactSchema>

export const MembershipCompactSchema = Type.Union(
  [
    GoalMembershipCompactSchema,
    ProjectMembershipCompactResponseSchema,
    PortfolioMembershipCompactResponseSchema,
    CustomFieldMembershipCompactSchema,
    CustomTypeMembershipCompactSchema,
    TableMembershipCompactSchema,
    RecordMembershipCompactSchema,
  ],
  { ref: 'MembershipCompact' },
)

export type MembershipCompact = Static<typeof MembershipCompactSchema>

export const ModifyDependenciesRequestSchema = Type.Object(
  {
    dependencies: Type.Optional(
      Type.Array(Type.String(), { description: 'An array of task gids that a task depends on.' }),
    ),
  },
  { ref: 'ModifyDependenciesRequest', examples: [{ dependencies: ['133713', '184253'] }] },
)

export type ModifyDependenciesRequest = Static<typeof ModifyDependenciesRequestSchema>

export const ModifyDependentsRequestSchema = Type.Object(
  {
    dependents: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of task gids that are dependents of the given task.',
      }),
    ),
  },
  {
    ref: 'ModifyDependentsRequest',
    description: 'A set of dependent tasks.',
    examples: [{ dependents: ['133713', '184253'] }],
  },
)

export type ModifyDependentsRequest = Static<typeof ModifyDependentsRequestSchema>

export const NextPageSchema = Type.Union([
  Type.Object(
    {
      offset: Type.Optional(
        Type.String({
          description: 'Pagination offset for the request.',
          examples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
          readOnly: true,
        }),
      ),
      path: Type.Optional(
        Type.String({
          description: 'A relative path containing the query parameters to fetch for next_page',
          examples: [
            '/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
          ],
          readOnly: true,
        }),
      ),
      uri: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'A full uri containing the query parameters to fetch for next_page',
          examples: [
            'https://app.asana.com/api/1.0/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
          ],
          readOnly: true,
        }),
      ),
    },
    {
      ref: 'NextPage',
      description:
        '*Conditional*. This property is only present when a limit query parameter is provided in the request. When making a paginated request, the API will return a number of results as specified by the limit parameter. If more results exist, then the response will contain a next_page attribute, which will include an offset, a relative path attribute, and a full uri attribute. If there are no more pages available, next_page will be null and no offset will be provided. Note that an offset token will expire after some time, as data may have changed.',
    },
  ),
  Type.Null(),
])

export type NextPage = Static<typeof NextPageSchema>

export const NotificationCompactSchema = Type.Object(
  {
    gid: Type.String({
      description: 'Globally unique identifier of the resource, as a string.',
      examples: ['12345'],
      readOnly: true,
    }),
    resource_type: Type.String({
      description: 'The base type of this resource.',
      examples: ['notification'],
      readOnly: true,
    }),
  },
  {
    ref: 'NotificationCompact',
    description:
      'A *notification* is a recipient-specific record generated for the authenticated user when a story they should be notified about occurs in Asana. Multiple notifications can refer to the same underlying story, one per eligible recipient.',
  },
)

export type NotificationCompact = Static<typeof NotificationCompactSchema>

export const NotificationBaseSchema = NotificationCompactSchema

export type NotificationBase = Static<typeof NotificationBaseSchema>

export const StoryCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['story'],
        readOnly: true,
      }),
    ),
    comment_gid: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
          examples: ['12345'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    anchor_gid: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
          examples: ['12345'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_by: Type.Optional(UserCompactSchema),
    resource_subtype: Type.Optional(
      Type.String({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['comment_added'],
        readOnly: true,
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          '*Create-only*. Human-readable text for the story or comment.\nThis will not include the name of the creator.\n*Note: This is not guaranteed to be stable for a given type of story. For example, text for a reassignment may not always say “assigned to …” as the text for a story can both be edited and change based on the language settings of the user making the request.*\nUse the `resource_subtype` property to discover the action that created the story.',
        examples: ['marked today'],
      }),
    ),
  },
  {
    ref: 'StoryCompact',
    description: 'A story represents an activity associated with an object in the Asana system.',
  },
)

export type StoryCompact = Static<typeof StoryCompactSchema>

export const NotificationResponseSchema = Type.Intersect(
  [
    NotificationBaseSchema,
    Type.Object({
      priority_classification: Type.Literal('unclassified', {
        description: "The notification's Priority classification.",
        examples: ['unclassified'],
        readOnly: true,
      }),
      story_resource_subtype: Type.String({
        description: 'The stable public subtype of the Story that produced the notification.',
        examples: ['comment_added'],
        readOnly: true,
      }),
      work_objects: Type.Array(AsanaNamedResourceSchema, {
        description:
          'Work referenced by the notification. Each entry is a compact representation of the underlying Asana resource.',
        readOnly: true,
      }),
      story: Type.Union([StoryCompactSchema, Type.Null()]),
      created_by: Type.Intersect([
        AsanaNamedResourceSchema,
        Type.Union([
          Type.Object(
            {},
            {
              description:
                'The computed actor responsible for the underlying activity, or `null` when no actor is available.',
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ]),
      created_at: Type.String({
        format: 'date-time',
        description: 'The time at which the notification was created.',
        examples: ['2026-08-20T18:42:31.123Z'],
        readOnly: true,
      }),
      is_read: Type.Boolean({
        description: "Whether the notification is effectively read in the user's Inbox.",
        examples: [false],
        readOnly: true,
      }),
    }),
  ],
  { ref: 'NotificationResponse' },
)

export type NotificationResponse = Static<typeof NotificationResponseSchema>

export const OooEntryBaseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['ooo_entry'],
        readOnly: true,
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The day on which the OOO entry starts.',
        examples: ['2024-01-01'],
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The day on which the OOO entry ends.',
        examples: ['2024-01-15'],
      }),
    ),
  },
  {
    ref: 'OooEntryBase',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type OooEntryBase = Static<typeof OooEntryBaseSchema>

export const OooEntryResponseSchema = Type.Intersect(
  [
    OooEntryBaseSchema,
    Type.Object({
      user: Type.Optional(UserCompactSchema),
      created_by: Type.Optional(UserCompactSchema),
    }),
  ],
  { ref: 'OooEntryResponse' },
)

export type OooEntryResponse = Static<typeof OooEntryResponseSchema>

export const OooEntryCreateRequestSchema = Type.Intersect(
  [
    OooEntryBaseSchema,
    Type.Object({
      user: Type.Optional(
        Type.String({
          description: 'Globally unique identifier for the user who is out of office.',
        }),
      ),
      workspace: Type.Optional(
        Type.String({
          description: 'Globally unique identifier for the workspace.',
          examples: ['98765'],
        }),
      ),
    }),
  ],
  { ref: 'OooEntryCreateRequest' },
)

export type OooEntryCreateRequest = Static<typeof OooEntryCreateRequestSchema>

export const OooEntryUpdateRequestSchema = OooEntryBaseSchema

export type OooEntryUpdateRequest = Static<typeof OooEntryUpdateRequestSchema>

export const OrganizationExportCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['organization_export'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    download_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'Download this URL to retrieve the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
          examples: [
            'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
          ],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('started'),
          Type.Literal('finished'),
          Type.Literal('error'),
        ],
        { description: 'The current state of the export.', examples: ['started'], readOnly: true },
      ),
    ),
    organization: Type.Optional(WorkspaceCompactSchema),
  },
  {
    ref: 'OrganizationExportCompact',
    description:
      'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
  },
)

export type OrganizationExportCompact = Static<typeof OrganizationExportCompactSchema>

export const OrganizationExportBaseSchema = OrganizationExportCompactSchema

export type OrganizationExportBase = Static<typeof OrganizationExportBaseSchema>

export const OrganizationExportRequestSchema = Type.Object(
  {
    organization: Type.Optional(
      Type.String({
        description: 'Globally unique identifier for the workspace or organization.',
        examples: ['1331'],
      }),
    ),
  },
  {
    ref: 'OrganizationExportRequest',
    description:
      'An *organization_export* request starts a job to export the complete data of the given Organization.',
  },
)

export type OrganizationExportRequest = Static<typeof OrganizationExportRequestSchema>

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export type OrganizationExportResponse = Static<typeof OrganizationExportResponseSchema>

export const PortfolioAddItemRequestSchema = Type.Object(
  {
    item: Type.String({ description: 'The item to add to the portfolio.', examples: ['1331'] }),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    insert_after: Type.Optional(
      Type.String({
        description:
          'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
  },
  { ref: 'PortfolioAddItemRequest' },
)

export type PortfolioAddItemRequest = Static<typeof PortfolioAddItemRequestSchema>

export const PortfolioBaseSchema = Type.Intersect(
  [
    PortfolioCompactSchema,
    Type.Object({
      archived: Type.Optional(
        Type.Boolean({
          description:
            '[Opt In](/docs/inputoutput-options). True if the portfolio is archived, false if not. Archived portfolios do not show in the UI by default and may be treated differently for queries.',
          examples: [false],
        }),
      ),
      color: Type.Optional(
        Type.Union(
          [
            Type.Literal('dark-pink'),
            Type.Literal('dark-green'),
            Type.Literal('dark-blue'),
            Type.Literal('dark-red'),
            Type.Literal('dark-teal'),
            Type.Literal('dark-brown'),
            Type.Literal('dark-orange'),
            Type.Literal('dark-purple'),
            Type.Literal('dark-warm-gray'),
            Type.Literal('light-pink'),
            Type.Literal('light-green'),
            Type.Literal('light-blue'),
            Type.Literal('light-red'),
            Type.Literal('light-teal'),
            Type.Literal('light-brown'),
            Type.Literal('light-orange'),
            Type.Literal('light-purple'),
            Type.Literal('light-warm-gray'),
          ],
          { description: 'Color of the portfolio.', examples: ['light-green'] },
        ),
      ),
      start_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'The day on which work for this portfolio begins, or null if the portfolio has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
            examples: ['2019-09-14'],
          }),
          Type.Null(),
        ]),
      ),
      due_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'The day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
            examples: ['2019-09-15'],
          }),
          Type.Null(),
        ]),
      ),
      default_access_level: Type.Optional(
        Type.Union([Type.Literal('admin'), Type.Literal('editor'), Type.Literal('viewer')], {
          description: 'The default access level when inviting new members to the portfolio',
          examples: ['viewer'],
        }),
      ),
      public: Type.Optional(
        Type.Boolean({
          description:
            "Defines whether the portfolio is public to its workspace members. `true` if the portfolio is public to workspace members, `false` if it's visible only to members of the portfolio. New portfolios are private by default.",
          examples: [false],
        }),
      ),
    }),
  ],
  { ref: 'PortfolioBase' },
)

export type PortfolioBase = Static<typeof PortfolioBaseSchema>

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = Static<typeof PortfolioMembershipBaseSchema>

export const DeprecatedPortfolioMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['portfolio_membership'],
        readOnly: true,
      }),
    ),
    portfolio: Type.Optional(PortfolioCompactSchema),
    user: Type.Optional(UserCompactSchema),
    access_level: Type.Optional(
      Type.Union([Type.Literal('admin'), Type.Literal('editor'), Type.Literal('viewer')], {
        description:
          'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
        examples: ['admin'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DeprecatedPortfolioMembershipCompact',
    description: 'This object determines if a user is a member of a portfolio.',
  },
)

export type DeprecatedPortfolioMembershipCompact = Static<
  typeof DeprecatedPortfolioMembershipCompactSchema
>

export const DeprecatedPortfolioMembershipBaseSchema = DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipBase = Static<
  typeof DeprecatedPortfolioMembershipBaseSchema
>

export const DeprecatedPortfolioMembershipResponseSchema =
  DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipResponse = Static<
  typeof DeprecatedPortfolioMembershipResponseSchema
>

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = Static<typeof PortfolioMembershipResponseSchema>

export const PortfolioRemoveItemRequestSchema = Type.Object(
  {
    item: Type.String({
      description: 'The item to remove from the portfolio.',
      examples: ['1331'],
    }),
  },
  { ref: 'PortfolioRemoveItemRequest' },
)

export type PortfolioRemoveItemRequest = Static<typeof PortfolioRemoveItemRequestSchema>

export const PortfolioRequestSchema = Type.Intersect(
  [
    PortfolioBaseSchema,
    Type.Object({
      workspace: Type.Optional(
        Type.String({
          description:
            '*Create-only*. The workspace or organization that the portfolio belongs to.',
          examples: ['167589'],
        }),
      ),
      custom_type: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
            examples: ['12345'],
            readOnly: false,
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'PortfolioRequest' },
)

export type PortfolioRequest = Static<typeof PortfolioRequestSchema>

export const PortfolioUpdateRequestSchema = Type.Intersect(
  [
    PortfolioBaseSchema,
    Type.Object({
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description:
              '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
          {
            description:
              'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
            examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
          },
        ),
      ),
      html_custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
          }),
          {
            description:
              'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          },
        ),
      ),
      custom_type: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
            examples: ['12345'],
            readOnly: false,
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'PortfolioUpdateRequest' },
)

export type PortfolioUpdateRequest = Static<typeof PortfolioUpdateRequestSchema>

export const PortfolioResponseSchema = Type.Intersect(
  [
    PortfolioBaseSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      created_by: Type.Optional(UserCompactSchema),
      custom_field_settings: Type.Optional(
        Type.Array(CustomFieldSettingResponseSchema, {
          description:
            'Array of custom field definitions that are enabled for the portfolio. These represent which custom fields are available to be used on items within the portfolio, but do not include any values.',
        }),
      ),
      current_status_update: Type.Optional(
        Type.Intersect([
          StatusUpdateCompactSchema,
          Type.Union([
            Type.Any({ description: 'The latest `status_update` posted to this portfolio.' }),
            Type.Null(),
          ]),
        ]),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldCompactSchema, {
          description:
            'Array of custom field values applied directly to the portfolio itself. These represent the values set on the portfolio, not the fields available for items in the portfolio.',
        }),
      ),
      members: Type.Optional(Type.Array(UserCompactSchema, { readOnly: true })),
      owner: Type.Optional(UserCompactSchema),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            {
              description:
                '*Create-only*. The workspace or organization that the portfolio belongs to.',
            },
          ),
        ]),
      ),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      privacy_setting: Type.Optional(
        Type.Union([Type.Literal('public_to_domain'), Type.Literal('members_only')], {
          description:
            'The privacy setting of the portfolio. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
          examples: ['members_only'],
        }),
      ),
      project_templates: Type.Optional(
        Type.Array(ProjectTemplateCompactSchema, {
          description: 'Array of project templates that are in the portfolio',
          readOnly: true,
        }),
      ),
      custom_type: Type.Optional(Type.Union([CustomTypeCompactSchema, Type.Null()])),
    }),
  ],
  { ref: 'PortfolioResponse' },
)

export type PortfolioResponse = Static<typeof PortfolioResponseSchema>

export const PortfolioItemCompactSchema = Type.Union(
  [ProjectCompactSchema, PortfolioCompactSchema],
  { ref: 'PortfolioItemCompact' },
)

export type PortfolioItemCompact = Static<typeof PortfolioItemCompactSchema>

export const PreviewSchema = Type.Object(
  {
    fallback: Type.Optional(
      Type.String({
        description: 'Some fallback text to display if unable to display the full preview.',
        examples: [
          'Greg: Great! I like this idea.\\n\\nhttps//a_company.slack.com/archives/ABCDEFG/12345678',
        ],
      }),
    ),
    footer: Type.Optional(
      Type.String({
        description: 'Text to display in the footer.',
        examples: ['Mar 17, 2019 1:25 PM'],
      }),
    ),
    header: Type.Optional(
      Type.String({ description: 'Text to display in the header.', examples: ['Asana for Slack'] }),
    ),
    header_link: Type.Optional(
      Type.String({
        description: 'Where the header will link to.',
        examples: ['https://asana.comn/apps/slack'],
      }),
    ),
    html_text: Type.Optional(
      Type.String({
        description:
          'HTML formatted text for the body of the preview. See [rich text](/docs/rich-text#reading-rich-text).',
        examples: ['<body>Great! I like this idea.</body>'],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'Text for the body of the preview.',
        examples: ['Great! I like this idea.'],
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Text to display as the title.', examples: ['Greg'] }),
    ),
    title_link: Type.Optional(
      Type.String({
        description: 'Where to title will link to.',
        examples: ['https://asana.slack.com/archives/ABCDEFG/12345678'],
      }),
    ),
  },
  {
    ref: 'Preview',
    description:
      'A collection of rich text that will be displayed as a preview to another app.\n\nThis is read-only except for a small group of whitelisted apps.',
    readOnly: true,
  },
)

export type Preview = Static<typeof PreviewSchema>

export const ProjectStatusCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['project_status'],
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the project status update.',
        examples: ['Status Update - Jun 15'],
      }),
    ),
  },
  {
    ref: 'ProjectStatusCompact',
    description:
      '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
  },
)

export type ProjectStatusCompact = Static<typeof ProjectStatusCompactSchema>

export const ProjectStatusBaseSchema = Type.Intersect(
  [
    ProjectStatusCompactSchema,
    Type.Object({
      text: Type.Optional(
        Type.String({
          description: 'The text content of the status update.',
          examples: ['The project is moving forward according to plan...'],
        }),
      ),
      html_text: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
          examples: [
            '<body>The project <strong>is</strong> moving forward according to plan...</body>',
          ],
        }),
      ),
      color: Type.Optional(
        Type.Union(
          [
            Type.Literal('green'),
            Type.Literal('yellow'),
            Type.Literal('red'),
            Type.Literal('blue'),
            Type.Literal('complete'),
          ],
          { description: 'The color associated with the status update.' },
        ),
      ),
    }),
  ],
  { ref: 'ProjectStatusBase' },
)

export type ProjectStatusBase = Static<typeof ProjectStatusBaseSchema>

export const ProjectStatusResponseSchema = Type.Intersect(
  [
    ProjectStatusBaseSchema,
    Type.Object({
      author: Type.Optional(UserCompactSchema),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      created_by: Type.Optional(UserCompactSchema),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the project status.*',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'ProjectStatusResponse' },
)

export type ProjectStatusResponse = Static<typeof ProjectStatusResponseSchema>

export const ProjectBaseSchema = Type.Intersect(
  [
    ProjectCompactSchema,
    Type.Object({
      archived: Type.Optional(
        Type.Boolean({
          description:
            'True if the project is archived, false if not. Archived projects do not show in the UI by default and may be treated differently for queries.',
          examples: [false],
        }),
      ),
      color: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('dark-pink'),
              Type.Literal('dark-green'),
              Type.Literal('dark-blue'),
              Type.Literal('dark-red'),
              Type.Literal('dark-teal'),
              Type.Literal('dark-brown'),
              Type.Literal('dark-orange'),
              Type.Literal('dark-purple'),
              Type.Literal('dark-warm-gray'),
              Type.Literal('light-pink'),
              Type.Literal('light-green'),
              Type.Literal('light-blue'),
              Type.Literal('light-red'),
              Type.Literal('light-teal'),
              Type.Literal('light-brown'),
              Type.Literal('light-orange'),
              Type.Literal('light-purple'),
              Type.Literal('light-warm-gray'),
              Type.Literal('none'),
            ],
            { description: 'Color of the project.', examples: ['light-green'] },
          ),
          Type.Null(),
        ]),
      ),
      icon: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('list'),
              Type.Literal('board'),
              Type.Literal('timeline'),
              Type.Literal('calendar'),
              Type.Literal('rocket'),
              Type.Literal('people'),
              Type.Literal('graph'),
              Type.Literal('star'),
              Type.Literal('bug'),
              Type.Literal('light_bulb'),
              Type.Literal('globe'),
              Type.Literal('gear'),
              Type.Literal('notebook'),
              Type.Literal('computer'),
              Type.Literal('check'),
              Type.Literal('target'),
              Type.Literal('html'),
              Type.Literal('megaphone'),
              Type.Literal('chat_bubbles'),
              Type.Literal('briefcase'),
              Type.Literal('page_layout'),
              Type.Literal('mountain_flag'),
              Type.Literal('puzzle'),
              Type.Literal('presentation'),
              Type.Literal('line_and_symbols'),
              Type.Literal('speed_dial'),
              Type.Literal('ribbon'),
              Type.Literal('shoe'),
              Type.Literal('shopping_basket'),
              Type.Literal('map'),
              Type.Literal('ticket'),
              Type.Literal('coins'),
            ],
            { description: 'The icon for a project.', examples: ['chat_bubbles'] },
          ),
          Type.Null(),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      current_status: Type.Optional(
        Type.Intersect([
          ProjectStatusResponseSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      current_status_update: Type.Optional(
        Type.Intersect([
          StatusUpdateCompactSchema,
          Type.Union([
            Type.Object({}, { description: 'The latest `status_update` posted to this project.' }),
            Type.Null(),
          ]),
        ]),
      ),
      custom_field_settings: Type.Optional(
        Type.Array(CustomFieldSettingResponseSchema, {
          description:
            'Array of custom field definitions that are enabled for the project. These represent which custom fields are available to be used on tasks within the project, but do not include any values.',
          readOnly: true,
        }),
      ),
      default_view: Type.Optional(
        Type.Union(
          [
            Type.Literal('list'),
            Type.Literal('board'),
            Type.Literal('calendar'),
            Type.Literal('timeline'),
          ],
          {
            description: 'The default view (list, board, calendar, or timeline) of a project.',
            examples: ['calendar'],
          },
        ),
      ),
      due_date: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description: '*Deprecated: new integrations should prefer the `due_on` field.*',
            examples: ['2019-09-15'],
          }),
          Type.Null(),
        ]),
      ),
      due_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'The day on which this project is due. This takes a date with format YYYY-MM-DD.',
            examples: ['2019-09-15'],
          }),
          Type.Null(),
        ]),
      ),
      html_notes: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/inputoutput-options). The notes of the project with formatting as HTML. See [rich text](/docs/rich-text).',
          examples: ['<body>These are things we need to purchase.</body>'],
        }),
      ),
      members: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: 'Array of users who are members of this project.',
          readOnly: true,
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time at which this project was last modified.\n*Note: This does not currently reflect any changes in associations such as tasks or comments that may have been added or removed from the project.*',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      notes: Type.Optional(
        Type.String({
          description:
            'Free-form textual information associated with the project (ie., its description).',
          examples: ['These are things we need to purchase.'],
        }),
      ),
      public: Type.Optional(
        Type.Boolean({
          description: '*Deprecated:* new integrations use `privacy_setting` instead.',
          examples: [false],
          deprecated: true,
        }),
      ),
      privacy_setting: Type.Optional(
        Type.Union(
          [
            Type.Literal('public_to_workspace'),
            Type.Literal('private_to_team'),
            Type.Literal('private'),
          ],
          {
            description:
              'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
            examples: ['public_to_workspace'],
          },
        ),
      ),
      start_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'The day on which work for this project begins, or null if the project has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
            examples: ['2019-09-14'],
          }),
          Type.Null(),
        ]),
      ),
      default_access_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admin'),
            Type.Literal('editor'),
            Type.Literal('commenter'),
            Type.Literal('viewer'),
          ],
          {
            description:
              'The default access for users or teams who join or are added as members to the project.',
            examples: ['admin'],
          },
        ),
      ),
      minimum_access_level_for_customization: Type.Optional(
        Type.Union([Type.Literal('admin'), Type.Literal('editor')], {
          description:
            "The minimum access level needed for project members to modify this project's workflow and appearance.",
          examples: ['admin'],
        }),
      ),
      minimum_access_level_for_sharing: Type.Optional(
        Type.Union([Type.Literal('admin'), Type.Literal('editor')], {
          description:
            'The minimum access level needed for project members to share the project and manage project memberships.',
          examples: ['admin'],
        }),
      ),
    }),
  ],
  { ref: 'ProjectBase' },
)

export type ProjectBase = Static<typeof ProjectBaseSchema>

export const ProjectBriefCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['project_brief'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ProjectBriefCompact',
    description:
      'A *Project Brief* allows you to explain the what and why of the project to your team.',
  },
)

export type ProjectBriefCompact = Static<typeof ProjectBriefCompactSchema>

export const ProjectBriefBaseSchema = Type.Intersect(
  [
    ProjectBriefCompactSchema,
    Type.Object({
      title: Type.Optional(
        Type.String({
          description: 'The title of the project brief.',
          examples: ['Stuff to buy — Project Brief'],
        }),
      ),
      html_text: Type.Optional(
        Type.String({
          description:
            'HTML formatted text for the project brief. See [rich text](/docs/rich-text).',
          examples: ['<body>This is a <strong>project brief</strong>.</body>'],
        }),
      ),
    }),
  ],
  { ref: 'ProjectBriefBase' },
)

export type ProjectBriefBase = Static<typeof ProjectBriefBaseSchema>

export const ProjectBriefRequestSchema = Type.Intersect(
  [
    ProjectBriefBaseSchema,
    Type.Object({
      text: Type.Optional(
        Type.String({
          description:
            'The plain text of the project brief. When writing to a project brief, you can specify either `html_text` (preferred) or `text`, but not both.',
          examples: ['This is a project brief.'],
        }),
      ),
    }),
  ],
  { ref: 'ProjectBriefRequest' },
)

export type ProjectBriefRequest = Static<typeof ProjectBriefRequestSchema>

export const ProjectBriefResponseSchema = Type.Intersect(
  [
    ProjectBriefBaseSchema,
    Type.Object({
      text: Type.Optional(
        Type.String({
          description: '[Opt In](/docs/inputoutput-options). The plain text of the project brief.',
          examples: ['This is a project brief.'],
        }),
      ),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/11111111/22222222'],
          readOnly: true,
        }),
      ),
      project: Type.Optional(
        Type.Intersect([
          ProjectCompactSchema,
          Type.Object(
            {},
            { description: 'The project with which this project brief is associated.' },
          ),
        ]),
      ),
    }),
  ],
  { ref: 'ProjectBriefResponse' },
)

export type ProjectBriefResponse = Static<typeof ProjectBriefResponseSchema>

export const ProjectDuplicateRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the new project.',
      examples: ['New Project Name'],
    }),
    include: Type.Optional(
      Type.String({
        pattern:
          '([allocations|forms|members|notes|permissions|task_assignee|task_attachments|task_dates|task_dependencies|task_followers|task_notes|task_projects|task_subtasks|task_tags|task_templates|task_type_default])(,\\1)*',
        description:
          'A comma-separated list of elements to include when duplicating a project.\nSome elements are automatically included and cannot be excluded,\nwhile others are **optional** and must be explicitly specified in this field.\n\n**Auto-included fields (non-configurable)**\n- Tasks\n- [Project Views](https://asana.com/features/project-management/project-views)\n(i.e., tabs in a project such as List, Board, Dashboard, etc.)\n- [Rules](https://help.asana.com/s/article/rules)\n\n*Note: The Owner of the Rules copied to the new project is the user who performs the API call.\nIf the duplication is performed using a [Service Account](/docs/authentication#/service-account),\nnote that Service Accounts cannot access the UI to modify or pause Rules.\nTo prevent unwanted automation behavior, consider pausing Rules in the source project before duplication —\ntheir active/paused state is preserved in the new project.*\n\n**Optional fields (configurable)**\n- allocations\n- forms\n- members\n- notes\n- permissions\n- task_assignee\n- task_attachments\n- task_dates\n- task_dependencies\n- task_followers\n- task_notes\n- task_projects\n- task_subtasks\n- task_tags\n- task_templates\n- task_type_default',
        examples: [
          [
            'allocations,forms,members,notes,permissions,task_assignee,task_attachments,task_dates,task_dependencies,task_followers,task_notes,task_projects,task_subtasks,task_tags,task_templates,task_type_default',
          ],
        ],
      }),
    ),
    schedule_dates: Type.Optional(
      Type.Object(
        {
          should_skip_weekends: Type.Optional(
            Type.Boolean({
              description:
                '**Required**: Determines if the auto-shifted dates should skip weekends.',
              examples: [true],
            }),
          ),
          due_on: Type.Optional(
            Type.String({
              description:
                'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
              examples: ['2019-05-21'],
            }),
          ),
          start_on: Type.Optional(
            Type.String({
              description:
                'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
              examples: ['2019-05-21'],
            }),
          ),
        },
        {
          description:
            'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires `should_skip_weekends` and either `start_on` or `due_on`, but not both.',
        },
      ),
    ),
  },
  { ref: 'ProjectDuplicateRequest' },
)

export type ProjectDuplicateRequest = Static<typeof ProjectDuplicateRequestSchema>

export const PortfolioDuplicateRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the new portfolio.',
      examples: ['New Portfolio Name'],
    }),
    include: Type.Optional(
      Type.String({
        description:
          'A comma-separated list of elements to include when duplicating a portfolio.\n\n**Auto-included fields (non-configurable)**\n- Custom field settings\n- Views (tabs)\n\n**Optional fields (configurable)**\n- description\n- members\n- permissions\n- templates\n- rules\n- child_projects\n- child_portfolios',
        examples: [
          ['description,members,permissions,templates,rules,child_projects,child_portfolios'],
        ],
      }),
    ),
  },
  { ref: 'PortfolioDuplicateRequest' },
)

export type PortfolioDuplicateRequest = Static<typeof PortfolioDuplicateRequestSchema>

export const CustomFieldMembershipBaseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipBase = Static<typeof CustomFieldMembershipBaseSchema>

export const CustomFieldMembershipResponseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipResponse = Static<typeof CustomFieldMembershipResponseSchema>

export const CustomTypeMembershipBaseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipBase = Static<typeof CustomTypeMembershipBaseSchema>

export const CustomTypeMembershipResponseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipResponse = Static<typeof CustomTypeMembershipResponseSchema>

export const TableMembershipResponseSchema = TableMembershipCompactSchema

export type TableMembershipResponse = Static<typeof TableMembershipResponseSchema>

export const RecordMembershipResponseSchema = RecordMembershipCompactSchema

export type RecordMembershipResponse = Static<typeof RecordMembershipResponseSchema>

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = Static<typeof ProjectMembershipBaseSchema>

export const ProjectMembershipNormalResponseSchema = Type.Intersect(
  [
    ProjectMembershipCompactSchema,
    Type.Object({
      user: Type.Optional(UserCompactSchema),
      project: Type.Optional(ProjectCompactSchema),
      resource_type: Type.Optional(
        Type.String({
          description: 'The base type of this resource.',
          examples: ['project_membership'],
        }),
      ),
      write_access: Type.Optional(
        Type.Union([Type.Literal('full_write'), Type.Literal('comment_only')], {
          description: 'Whether the member has full access or comment-only access to the project.',
          examples: ['full_write'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'ProjectMembershipNormalResponse' },
)

export type ProjectMembershipNormalResponse = Static<typeof ProjectMembershipNormalResponseSchema>

export const ProjectPortfolioSettingCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['project_portfolio_setting'],
        readOnly: true,
      }),
    ),
    project: Type.Optional(
      Type.Intersect([ProjectCompactSchema, Type.Object({})], {
        description: 'The project associated with this setting.',
      }),
    ),
    portfolio: Type.Optional(
      Type.Intersect([PortfolioCompactSchema, Type.Object({})], {
        description: 'The portfolio associated with this setting.',
      }),
    ),
    is_access_control_inherited: Type.Optional(
      Type.Boolean({
        description: 'When true, the portfolio members gain access to the project.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'ProjectPortfolioSettingCompact',
    description:
      'A project portfolio setting represents the relationship between a project and a portfolio, including configuration such as access control inheritance.',
  },
)

export type ProjectPortfolioSettingCompact = Static<typeof ProjectPortfolioSettingCompactSchema>

export const ProjectPortfolioSettingResponseSchema = Type.Intersect(
  [
    ProjectPortfolioSettingCompactSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this project portfolio setting was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'ProjectPortfolioSettingResponse' },
)

export type ProjectPortfolioSettingResponse = Static<typeof ProjectPortfolioSettingResponseSchema>

export const ProjectPortfolioSettingUpdateRequestSchema = Type.Object(
  {
    is_access_control_inherited: Type.Optional(
      Type.Boolean({
        description: 'When true, the portfolio members gain access to the project.',
        examples: [true],
      }),
    ),
  },
  { ref: 'ProjectPortfolioSettingUpdateRequest' },
)

export type ProjectPortfolioSettingUpdateRequest = Static<
  typeof ProjectPortfolioSettingUpdateRequestSchema
>

export const ProjectRequestSchema = Type.Intersect(
  [
    ProjectBaseSchema,
    Type.Object({
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description:
              '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
          {
            description:
              'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
            examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
          },
        ),
      ),
      html_custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
          }),
          {
            description:
              'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          },
        ),
      ),
      followers: Type.Optional(
        Type.String({
          description:
            '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          examples: ['12345,23456'],
        }),
      ),
      owner: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The current owner of the project, may be null.',
            examples: ['12345'],
          }),
          Type.Null(),
        ]),
      ),
      team: Type.Optional(
        Type.String({
          description:
            '*Deprecated:* The team to share this project with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` to share a project with a team after creation.',
          examples: ['12345'],
          deprecated: true,
        }),
      ),
      workspace: Type.Optional(
        Type.String({ description: 'The `gid` of a workspace.', examples: ['12345'] }),
      ),
      custom_type: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
            examples: ['12345'],
            readOnly: false,
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'ProjectRequest' },
)

export type ProjectRequest = Static<typeof ProjectRequestSchema>

export const ProjectUpdateRequestSchema = Type.Intersect(
  [
    ProjectBaseSchema,
    Type.Object({
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description:
              '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
          {
            description:
              'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
            examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
          },
        ),
      ),
      html_custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
          }),
          {
            description:
              'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          },
        ),
      ),
      followers: Type.Optional(
        Type.String({
          description:
            '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          examples: ['12345,23456'],
        }),
      ),
      owner: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The current owner of the project, may be null.',
            examples: ['12345'],
          }),
          Type.Null(),
        ]),
      ),
      team: Type.Optional(
        Type.String({
          description:
            '*Deprecated:* Updating the team a project is shared with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` instead to manage team sharing.',
          examples: ['12345'],
          deprecated: true,
        }),
      ),
      custom_type: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
            examples: ['12345'],
            readOnly: false,
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'ProjectUpdateRequest' },
)

export type ProjectUpdateRequest = Static<typeof ProjectUpdateRequestSchema>

export const ProjectResponseSchema = Type.Intersect(
  [
    ProjectBaseSchema,
    Type.Object({
      custom_fields: Type.Optional(
        Type.Array(CustomFieldCompactSchema, {
          description:
            'Array of custom field values applied directly to the project itself. These represent the values set on the project, not the fields available for tasks in the project.',
          readOnly: true,
        }),
      ),
      completed: Type.Optional(
        Type.Boolean({
          description: 'True if the project is currently marked complete, false if not.',
          examples: [false],
          readOnly: true,
        }),
      ),
      completed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The time at which this project was completed, or null if the project is not completed.',
            examples: ['2012-02-22T02:06:58.147Z'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      completed_by: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Union([
            Type.Any({
              description:
                'The user that marked this project complete, or null if the project is not completed.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ]),
      ),
      followers: Type.Optional(
        Type.Array(UserCompactSchema, {
          description:
            'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          readOnly: true,
        }),
      ),
      owner: Type.Optional(
        Type.Intersect([UserCompactSchema, Type.Union([Type.Object({}), Type.Null()])], {
          description: 'The current owner of the project, may be null.',
        }),
      ),
      team: Type.Optional(
        Type.Intersect([
          TeamCompactSchema,
          Type.Object({}, { description: 'The team that this project is shared with.' }),
        ]),
      ),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/1/12345/project/123456789'],
          readOnly: true,
        }),
      ),
      project_brief: Type.Optional(
        Type.Intersect([
          ProjectBriefCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  '[Opt In](/docs/inputoutput-options). The project brief associated with this project.',
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      created_from_template: Type.Optional(
        Type.Intersect([
          ProjectTemplateCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  '[Opt In](/docs/inputoutput-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            {
              description:
                '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time. If the workspace for your project is an organization, you must also supply a `team` in the request body.',
              readOnly: true,
            },
          ),
        ]),
      ),
      custom_type: Type.Optional(Type.Union([CustomTypeCompactSchema, Type.Null()])),
    }),
  ],
  { ref: 'ProjectResponse' },
)

export type ProjectResponse = Static<typeof ProjectResponseSchema>

export const ProjectSectionInsertRequestSchema = Type.Object(
  {
    section: Type.String({ description: 'The section to reorder.', examples: ['321654'] }),
    before_section: Type.Optional(
      Type.String({
        description:
          'Insert the given section immediately before the section specified by this parameter.',
        examples: ['86420'],
      }),
    ),
    after_section: Type.Optional(
      Type.String({
        description:
          'Insert the given section immediately after the section specified by this parameter.',
        examples: ['987654'],
      }),
    ),
  },
  { ref: 'ProjectSectionInsertRequest' },
)

export type ProjectSectionInsertRequest = Static<typeof ProjectSectionInsertRequestSchema>

export const ProjectStatusRequestSchema = Type.Intersect(
  [ProjectStatusBaseSchema, Type.Object({}, { required: ['color'] })],
  { ref: 'ProjectStatusRequest' },
)

export type ProjectStatusRequest = Static<typeof ProjectStatusRequestSchema>

export const DateVariableCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description:
          'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
        examples: ['1'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the date variable.',
        examples: ['Start Date'],
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of what the date variable is used for when instantiating a project.',
        examples: ['Choose a start date for your project.'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'DateVariableCompact' },
)

export type DateVariableCompact = Static<typeof DateVariableCompactSchema>

export const TemplateRoleSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the template role.', examples: ['Designer'] }),
    ),
  },
  {
    ref: 'TemplateRole',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type TemplateRole = Static<typeof TemplateRoleSchema>

export const ProjectTemplateBaseSchema = Type.Intersect(
  [
    ProjectTemplateCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: 'Free-form textual information associated with the project template',
          examples: ['These are things we need to pack for a trip.'],
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description:
            'The description of the project template with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).',
          examples: ['<body>These are things we need to pack for a trip.</body>'],
        }),
      ),
      public: Type.Optional(
        Type.Boolean({
          description: 'True if the project template is public to its team.',
          examples: [false],
        }),
      ),
      owner: Type.Optional(
        Type.Intersect([UserCompactSchema, Type.Union([Type.Object({}), Type.Null()])], {
          description: 'The current owner of the project template, may be null.',
        }),
      ),
      team: Type.Optional(TeamCompactSchema),
      requested_dates: Type.Optional(
        Type.Array(DateVariableCompactSchema, {
          description:
            'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
          readOnly: true,
        }),
      ),
      color: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('dark-pink'),
              Type.Literal('dark-green'),
              Type.Literal('dark-blue'),
              Type.Literal('dark-red'),
              Type.Literal('dark-teal'),
              Type.Literal('dark-brown'),
              Type.Literal('dark-orange'),
              Type.Literal('dark-purple'),
              Type.Literal('dark-warm-gray'),
              Type.Literal('light-pink'),
              Type.Literal('light-green'),
              Type.Literal('light-blue'),
              Type.Literal('light-red'),
              Type.Literal('light-teal'),
              Type.Literal('light-brown'),
              Type.Literal('light-orange'),
              Type.Literal('light-purple'),
              Type.Literal('light-warm-gray'),
            ],
            { description: 'Color of the project template.', examples: ['light-green'] },
          ),
          Type.Null(),
        ]),
      ),
      requested_roles: Type.Optional(
        Type.Array(TemplateRoleSchema, {
          description:
            'Array of template roles in this project template. User Ids can be provided for these variables when instantiating a project to assign template tasks to the user.',
        }),
      ),
    }),
  ],
  { ref: 'ProjectTemplateBase' },
)

export type ProjectTemplateBase = Static<typeof ProjectTemplateBaseSchema>

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = Static<typeof ProjectTemplateResponseSchema>

export const DateVariableRequestSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description:
          'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
        examples: ['1'],
      }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date with which the date variable should be replaced when instantiating a project. This takes a date with `YYYY-MM-DD` format.',
          examples: ['2022-01-01'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DateVariableRequest' },
)

export type DateVariableRequest = Static<typeof DateVariableRequestSchema>

export const RequestedRoleRequestSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the template role in the project template.',
        examples: ['1'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'A string identifying a user that should be assigned to the template role. This can either be the string "me", an email, or the gid of a user.',
        examples: ['123'],
      }),
    ),
  },
  { ref: 'RequestedRoleRequest' },
)

export type RequestedRoleRequest = Static<typeof RequestedRoleRequestSchema>

export const ProjectTemplateInstantiateProjectRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the new project.',
      examples: ['New Project Name'],
    }),
    team: Type.Optional(
      Type.String({
        description:
          '*Optional*. Sets the team of the new project. If the project template exists in an _organization_, you may specify a value for `team`. If no value is provided then it defaults to the same team as the project template.',
        examples: ['12345'],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description: '*Deprecated:* new integrations use `privacy_setting` instead.',
        examples: [true],
        deprecated: true,
      }),
    ),
    privacy_setting: Type.Optional(
      Type.Union(
        [
          Type.Literal('public_to_workspace'),
          Type.Literal('private_to_team'),
          Type.Literal('private'),
        ],
        {
          description:
            'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
          examples: ['public_to_workspace'],
        },
      ),
    ),
    is_strict: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
        examples: [true],
      }),
    ),
    requested_dates: Type.Optional(
      Type.Array(DateVariableRequestSchema, {
        description:
          '*Conditional*. Array of mappings of date variables to calendar dates. This property is required in the instantiation request if the project template includes dates (e.g., a start date on a task).',
      }),
    ),
    requested_roles: Type.Optional(
      Type.Array(RequestedRoleRequestSchema, {
        description: 'Array of mappings of template roles to users.',
      }),
    ),
  },
  { ref: 'ProjectTemplateInstantiateProjectRequest' },
)

export type ProjectTemplateInstantiateProjectRequest = Static<
  typeof ProjectTemplateInstantiateProjectRequestSchema
>

export const ProjectSaveAsTemplateRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the new project template.',
      examples: ['New Project Template'],
    }),
    team: Type.Optional(
      Type.String({
        description:
          'Sets the team of the new project template. If the project exists in an organization, specify team and not workspace.',
        examples: ['12345'],
      }),
    ),
    workspace: Type.Optional(
      Type.String({
        description:
          'Sets the workspace of the new project template. Only specify workspace if the project exists in a workspace.',
        examples: ['12345'],
      }),
    ),
    public: Type.Boolean({
      description: 'Sets the project template to public to its team.',
      examples: [true],
    }),
  },
  { ref: 'ProjectSaveAsTemplateRequest' },
)

export type ProjectSaveAsTemplateRequest = Static<typeof ProjectSaveAsTemplateRequestSchema>

export const RuleTriggerRequestSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'The ID of the resource. For the duration of the beta, this resource is always a task, and this task must exist in the project in which the rule is created.',
      examples: ['12345'],
    }),
    action_data: Type.Any({
      description:
        'The dynamic keys and values of the request. These fields are intended to be used in the action for the rule associated with this trigger.',
      examples: [{ jira_ticket_name: 'Test', jira_ticket_id: '123' }],
    }),
  },
  { ref: 'RuleTriggerRequest' },
)

export type RuleTriggerRequest = Static<typeof RuleTriggerRequestSchema>

export const RuleTriggerResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'Message providing more detail about the result',
        examples: ['Successfully saved the payload and ran the rule'],
      }),
    ),
  },
  { ref: 'RuleTriggerResponse' },
)

export type RuleTriggerResponse = Static<typeof RuleTriggerResponseSchema>

export const RemoveCustomFieldSettingRequestSchema = Type.Object(
  {
    custom_field: Type.String({
      description: 'The custom field to remove from this portfolio.',
      examples: ['14916'],
    }),
  },
  { ref: 'RemoveCustomFieldSettingRequest' },
)

export type RemoveCustomFieldSettingRequest = Static<typeof RemoveCustomFieldSettingRequestSchema>

export const RemoveFollowersRequestSchema = Type.Object(
  {
    followers: Type.String({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: ['521621,621373'],
    }),
  },
  { ref: 'RemoveFollowersRequest' },
)

export type RemoveFollowersRequest = Static<typeof RemoveFollowersRequestSchema>

export const RemoveMembersRequestSchema = Type.Object(
  {
    members: Type.String({
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: ['521621,621373'],
    }),
  },
  { ref: 'RemoveMembersRequest' },
)

export type RemoveMembersRequest = Static<typeof RemoveMembersRequestSchema>

export const ResourceExportFiltersSchema = Type.Object(
  {
    'assigned_by.any': Type.Optional(
      Type.Array(Type.String({ examples: ['12345'] }), {
        description:
          'Filter by the users who assigned the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
      }),
    ),
    'assignee.any': Type.Optional(
      Type.Array(Type.String({ examples: ['12345'] }), {
        description:
          'Filter by the users who are assigned to the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
      }),
    ),
    'commented_on_by.any': Type.Optional(
      Type.Array(Type.String({ examples: ['12345'] }), {
        description:
          'Filter by the users who commented on the resource. This array accepts a list of user GIDs.',
      }),
    ),
    'created_at.after': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Filter results to resources created after a specified date and time.',
        examples: ['2023-01-01T00:00:00Z'],
      }),
    ),
    'created_at.before': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Filter results to resources created before a specified date and time.',
        examples: ['2023-01-01T00:00:00Z'],
      }),
    ),
    'created_by.any': Type.Optional(
      Type.Array(Type.String({ examples: ['12345'] }), {
        description:
          'Filter by the users who created the resource. This array accepts a list of user GIDs.',
      }),
    ),
    'followers.any': Type.Optional(
      Type.Array(Type.String({ examples: ['12345'] }), {
        description:
          'Filter by the users who are following the resource. This array accepts a list of user GIDs.',
      }),
    ),
    'liked_by.any': Type.Optional(
      Type.Array(Type.String({ examples: ['12345'] }), {
        description:
          'Filter by the users who liked the resource. This array accepts a list of user GIDs.',
      }),
    ),
    'modified_at.after': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Filter results to resources modified after a specified date and time.',
        examples: ['2023-01-01T00:00:00Z'],
      }),
    ),
    'modified_at.before': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Filter results to resources modified before a specified date and time.',
        examples: ['2023-01-01T00:00:00Z'],
      }),
    ),
  },
  {
    ref: 'ResourceExportFilters',
    description:
      'Filters to apply to a resource that will be exported. These filters can be used to narrow down the resources that are included in the export.',
  },
)

export type ResourceExportFilters = Static<typeof ResourceExportFiltersSchema>

export const ResourceExportRequestParameterSchema = Type.Object(
  {
    resource_type: Type.Optional(
      Type.String({
        description:
          'The type of the resource to be exported. This can be a task, team, or message.',
        examples: ['task'],
      }),
    ),
    filters: Type.Optional(ResourceExportFiltersSchema),
    fields: Type.Optional(
      Type.Array(Type.String({ examples: ['gid'] }), {
        description:
          'An array of fields to include for the resource type. If not provided, all non-optional fields for the resource type will be included. This conforms to the fields optional parameter available for all Asana endpoints which is documented [here](https://developers.asana.com/docs/inputoutput-options)',
      }),
    ),
  },
  { ref: 'ResourceExportRequestParameter' },
)

export type ResourceExportRequestParameter = Static<typeof ResourceExportRequestParameterSchema>

export const ResourceExportRequestSchema = Type.Object(
  {
    workspace: Type.Optional(
      Type.String({ description: 'Gid of a workspace.', examples: ['12345'] }),
    ),
    export_request_parameters: Type.Optional(
      Type.Array(ResourceExportRequestParameterSchema, {
        description:
          'An object containing the parameters for the export request. The keys of this object are the GIDs of the resources to be exported. The values are objects with additional parameters for each resource.',
      }),
    ),
  },
  {
    ref: 'ResourceExportRequest',
    description:
      'A *resource_export* request starts a job to bulk export objects for one or more resources.',
  },
)

export type ResourceExportRequest = Static<typeof ResourceExportRequestSchema>

export const ResourceExportResponseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['job'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description:
          'A *resource_export* object represents a request to bulk export objects for one or more resources.',
        examples: ['export_request'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_started'),
          Type.Literal('in_progress'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
        ],
        { description: 'The current status of this job.', examples: ['succeeded'], readOnly: true },
      ),
    ),
    new_resource_export: Type.Optional(ResourceExportCompactSchema),
  },
  {
    ref: 'ResourceExportResponse',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type ResourceExportResponse = Static<typeof ResourceExportResponseSchema>

export const GraphExportRequestSchema = Type.Object(
  {
    parent: Type.Optional(
      Type.String({
        description: 'Globally unique ID of the parent object: goal, project, portfolio, or team.',
        examples: ['181636'],
      }),
    ),
  },
  {
    ref: 'GraphExportRequest',
    description:
      'A *graph_export* request starts a job to export data starting from a parent object.',
  },
)

export type GraphExportRequest = Static<typeof GraphExportRequestSchema>

export const GraphExportResponseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['job'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description:
          'A *graph_export* object represents a request to export the data starting from a parent object',
        examples: ['graph_export_request'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_started'),
          Type.Literal('in_progress'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
        ],
        { description: 'The current status of this job.', examples: ['succeeded'], readOnly: true },
      ),
    ),
    new_graph_export: Type.Optional(GraphExportCompactSchema),
  },
  {
    ref: 'GraphExportResponse',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type GraphExportResponse = Static<typeof GraphExportResponseSchema>

export const RateCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['rate'],
        readOnly: true,
      }),
    ),
    parent: Type.Optional(ProjectCompactSchema),
    resource: Type.Optional(UserCompactSchema),
    rate: Type.Optional(
      Type.Number({ description: 'The monetary value of the rate.', examples: [100] }),
    ),
    currency_code: Type.Optional(
      Type.String({
        description: 'The currency code of the rate, set at the domain level.',
        examples: ['USD'],
        readOnly: true,
      }),
    ),
    created_by: Type.Optional(UserCompactSchema),
  },
  {
    ref: 'RateCompact',
    description:
      'A *rate* is a monetary value assigned to a resource - `user` or `placeholder` - for a given `parent` object.',
  },
)

export type RateCompact = Static<typeof RateCompactSchema>

export const RateBaseSchema = RateCompactSchema

export type RateBase = Static<typeof RateBaseSchema>

export const RateRequestSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
    parent: Type.String({
      description: 'Globally unique ID of the parent object: project.',
      examples: ['12345'],
    }),
    resource: Type.String({
      description: 'Globally unique ID of the resource object: user or placeholder.',
      examples: ['12345'],
    }),
    rate: Type.Number({ description: 'The monetary value of the rate.', examples: [100] }),
  },
  {
    ref: 'RateRequest',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type RateRequest = Static<typeof RateRequestSchema>

export const RateUpdateRequestSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task'],
        readOnly: true,
      }),
    ),
    rate: Type.Optional(
      Type.Number({ description: 'The monetary value of the rate.', examples: [100] }),
    ),
  },
  {
    ref: 'RateUpdateRequest',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type RateUpdateRequest = Static<typeof RateUpdateRequestSchema>

export const RateResponseSchema = Type.Intersect([RateCompactSchema, Type.Object({})], {
  ref: 'RateResponse',
})

export type RateResponse = Static<typeof RateResponseSchema>

export const PlaceholderCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['user'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "The placeholder's name.",
        examples: ['Greg-Placeholder Sanchez'],
      }),
    ),
  },
  {
    ref: 'PlaceholderCompact',
    description:
      'A *placeholder* object represents a placeholder in Asana that can be used to represent a placeholder user.',
  },
)

export type PlaceholderCompact = Static<typeof PlaceholderCompactSchema>

export const PlaceholderRateCompactSchema = Type.Intersect(
  [RateCompactSchema, Type.Object({ resource: Type.Optional(PlaceholderCompactSchema) })],
  { ref: 'PlaceholderRateCompact' },
)

export type PlaceholderRateCompact = Static<typeof PlaceholderRateCompactSchema>

export const RateOrPlaceholderCompactSchema = Type.Union(
  [RateCompactSchema, PlaceholderRateCompactSchema],
  { ref: 'RateOrPlaceholderCompact' },
)

export type RateOrPlaceholderCompact = Static<typeof RateOrPlaceholderCompactSchema>

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = Static<typeof SectionBaseSchema>

export const SectionRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The text to be displayed as the section name. This cannot be an empty string.',
      examples: ['Next Actions'],
    }),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
        examples: ['86420'],
      }),
    ),
    insert_after: Type.Optional(
      Type.String({
        description:
          'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
        examples: ['987654'],
      }),
    ),
  },
  { ref: 'SectionRequest' },
)

export type SectionRequest = Static<typeof SectionRequestSchema>

export const SectionResponseSchema = Type.Intersect(
  [
    SectionCompactSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      project: Type.Optional(ProjectCompactSchema),
      projects: Type.Optional(
        Type.Array(ProjectCompactSchema, {
          description: '*Deprecated - please use project instead*',
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'SectionResponse' },
)

export type SectionResponse = Static<typeof SectionResponseSchema>

export const SectionTaskInsertRequestSchema = Type.Object(
  {
    task: Type.String({ description: 'The task to add to this section.', examples: ['123456'] }),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
        examples: ['86420'],
      }),
    ),
    insert_after: Type.Optional(
      Type.String({
        description:
          'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
        examples: ['987654'],
      }),
    ),
  },
  { ref: 'SectionTaskInsertRequest' },
)

export type SectionTaskInsertRequest = Static<typeof SectionTaskInsertRequestSchema>

export const StatusUpdateBaseSchema = Type.Intersect(
  [
    StatusUpdateCompactSchema,
    Type.Object({
      text: Type.String({
        description: 'The text content of the status update.',
        examples: ['The project is moving forward according to plan...'],
      }),
      html_text: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
          examples: [
            '<body>The project <strong>is</strong> moving forward according to plan...</body>',
          ],
        }),
      ),
      status_type: Type.Union(
        [
          Type.Literal('on_track'),
          Type.Literal('at_risk'),
          Type.Literal('off_track'),
          Type.Literal('on_hold'),
          Type.Literal('complete'),
          Type.Literal('achieved'),
          Type.Literal('partial'),
          Type.Literal('missed'),
          Type.Literal('dropped'),
        ],
        {
          description:
            'The type associated with the status update. This represents the current state of the object this object is on.\n\nThe valid values for `status_type` depend on the parent of the status update:\n- Projects: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Portfolios: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Goals: `on_track`, `at_risk`, `off_track`, `achieved`, `partial`, `missed`, `dropped`.',
        },
      ),
    }),
  ],
  { ref: 'StatusUpdateBase' },
)

export type StatusUpdateBase = Static<typeof StatusUpdateBaseSchema>

export const StatusUpdateRequestSchema = Type.Intersect(
  [
    StatusUpdateBaseSchema,
    Type.Object({
      parent: Type.String({
        description:
          'The id of parent to send this status update to. This can be a project, goal or portfolio.',
      }),
    }),
  ],
  { ref: 'StatusUpdateRequest' },
)

export type StatusUpdateRequest = Static<typeof StatusUpdateRequestSchema>

export const ReactionSummaryItemCompactSchema = Type.Object(
  {
    emoji_base: Type.Optional(
      Type.String({
        description: 'The emoji base character used in the reaction.',
        examples: ['👎'],
      }),
    ),
    variant: Type.Optional(
      Type.String({ description: 'The full emoji string used in the reaction.', examples: ['👎🏼'] }),
    ),
    count: Type.Optional(
      Type.Number({
        description: 'The number of reactions with the emoji variant on the object.',
        examples: [1],
      }),
    ),
    reacted: Type.Optional(
      Type.Boolean({
        description: 'Whether the current user has reacted with the emoji variant on the object.',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'ReactionSummaryItemCompact',
    description: 'A summary of an emoji reaction on an object.',
  },
)

export type ReactionSummaryItemCompact = Static<typeof ReactionSummaryItemCompactSchema>

export const StatusUpdateResponseSchema = Type.Intersect(
  [
    StatusUpdateBaseSchema,
    Type.Object({
      author: Type.Optional(UserCompactSchema),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      created_by: Type.Optional(UserCompactSchema),
      hearted: Type.Optional(
        Type.Boolean({
          description:
            '*Deprecated - please use liked instead* True if the status is hearted by the authorized user, false if not.',
          examples: [true],
          readOnly: true,
        }),
      ),
      hearts: Type.Optional(
        Type.Array(LikeSchema, {
          description:
            '*Deprecated - please use likes instead* Array of likes for users who have hearted this status.',
          readOnly: true,
        }),
      ),
      liked: Type.Optional(
        Type.Boolean({
          description: 'True if the status is liked by the authorized user, false if not.',
          examples: [true],
        }),
      ),
      likes: Type.Optional(
        Type.Array(LikeSchema, {
          description: 'Array of likes for users who have liked this status.',
          readOnly: true,
        }),
      ),
      reaction_summary: Type.Optional(
        Type.Array(ReactionSummaryItemCompactSchema, {
          description: 'Summary of emoji reactions on this status.',
          readOnly: true,
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the status.*',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      num_hearts: Type.Optional(
        Type.Integer({
          description:
            '*Deprecated - please use likes instead* The number of users who have hearted this status.',
          examples: [5],
          readOnly: true,
        }),
      ),
      num_likes: Type.Optional(
        Type.Integer({
          description: 'The number of users who have liked this status.',
          examples: [5],
          readOnly: true,
        }),
      ),
      parent: Type.Optional(
        Type.Intersect([
          ProjectCompactSchema,
          Type.Object(
            {},
            {
              description:
                'The parent of the status update. This can be a project, goal or portfolio, and indicates that this status was sent on that object.',
            },
          ),
        ]),
      ),
    }),
  ],
  { ref: 'StatusUpdateResponse' },
)

export type StatusUpdateResponse = Static<typeof StatusUpdateResponseSchema>

export const StoryBaseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['story'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        examples: ['comment_added'],
        readOnly: true,
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'The plain text of the comment to add. Cannot be used with html_text.',
        examples: ['This is a comment.'],
      }),
    ),
    html_text: Type.Optional(
      Type.String({
        description:
          '[Opt In](/docs/inputoutput-options). HTML formatted text for a comment. This will not include the name of the creator. See [rich text](/docs/rich-text).',
        examples: ['<body>This is a comment.</body>'],
      }),
    ),
    is_pinned: Type.Optional(
      Type.Boolean({
        description: '*Conditional*. Whether the story should be pinned on the resource.',
        examples: [false],
      }),
    ),
    sticker_name: Type.Optional(
      Type.Union(
        [
          Type.Literal('green_checkmark'),
          Type.Literal('people_dancing'),
          Type.Literal('dancing_unicorn'),
          Type.Literal('heart'),
          Type.Literal('party_popper'),
          Type.Literal('people_waving_flags'),
          Type.Literal('splashing_narwhal'),
          Type.Literal('trophy'),
          Type.Literal('yeti_riding_unicorn'),
          Type.Literal('celebrating_people'),
          Type.Literal('determined_climbers'),
          Type.Literal('phoenix_spreading_love'),
        ],
        {
          description: 'The name of the sticker in this story. `null` if there is no sticker.',
          examples: ['dancing_unicorn'],
        },
      ),
    ),
  },
  {
    ref: 'StoryBase',
    description: 'A story represents an activity associated with an object in the Asana system.',
  },
)

export type StoryBase = Static<typeof StoryBaseSchema>

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = Static<typeof StoryRequestSchema>

export const TaskStoryCreateRequestSchema = Type.Intersect(
  [
    StoryBaseSchema,
    Type.Object({
      parent_comment: Type.Optional(
        Type.String({
          description:
            'The GID of the top-level comment envelope to reply to, exposed as `comment_gid` on story reads. This is not the story `gid`. Retrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid`. The parent must belong to the task in the request URL and must not itself be a reply. Works with either `text` or `html_text`. Omit this input to create a top-level comment.',
          examples: ['12345'],
        }),
      ),
    }),
  ],
  { ref: 'TaskStoryCreateRequest' },
)

export type TaskStoryCreateRequest = Static<typeof TaskStoryCreateRequestSchema>

export const StoryResponseDatesSchema = Type.Object(
  {
    start_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
          examples: ['2019-09-14'],
        }),
        Type.Null(),
      ]),
    ),
    due_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
          examples: ['2019-09-15T02:06:58.158Z'],
        }),
        Type.Null(),
      ]),
    ),
    due_on: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
        examples: ['2019-09-15'],
      }),
    ),
  },
  { ref: 'StoryResponseDates', description: '*Conditional*', readOnly: true },
)

export type StoryResponseDates = Static<typeof StoryResponseDatesSchema>

export const TagCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['tag'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        examples: ['Stuff to buy'],
      }),
    ),
  },
  {
    ref: 'TagCompact',
    description:
      'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
  },
)

export type TagCompact = Static<typeof TagCompactSchema>

export const StoryResponseSchema = Type.Intersect(
  [
    StoryBaseSchema,
    Type.Object({
      comment_gid: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
            examples: ['12345'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      anchor_gid: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
            examples: ['12345'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      created_by: Type.Optional(UserCompactSchema),
      type: Type.Optional(
        Type.Union([Type.Literal('comment'), Type.Literal('system')], {
          examples: ['comment'],
          readOnly: true,
        }),
      ),
      is_editable: Type.Optional(
        Type.Boolean({
          description: '*Conditional*. Whether the text of the story can be edited after creation.',
          examples: [false],
          readOnly: true,
        }),
      ),
      is_edited: Type.Optional(
        Type.Boolean({
          description:
            '*Conditional*. Whether the text of the story has been edited after creation.',
          examples: [false],
          readOnly: true,
        }),
      ),
      hearted: Type.Optional(
        Type.Boolean({
          description:
            '*Deprecated - please use likes instead*\n*Conditional*. True if the story is hearted by the authorized user, false if not.',
          examples: [false],
          readOnly: true,
        }),
      ),
      hearts: Type.Optional(
        Type.Array(LikeSchema, {
          description:
            '*Deprecated - please use likes instead*\n\n*Conditional*. Array of likes for users who have hearted this story.',
          readOnly: true,
        }),
      ),
      num_hearts: Type.Optional(
        Type.Integer({
          description:
            '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
          examples: [5],
          readOnly: true,
        }),
      ),
      liked: Type.Optional(
        Type.Boolean({
          description:
            '*Conditional*. True if the story is liked by the authorized user, false if not.',
          examples: [false],
          readOnly: true,
        }),
      ),
      likes: Type.Optional(
        Type.Array(LikeSchema, {
          description: '*Conditional*. Array of likes for users who have liked this story.',
          readOnly: true,
        }),
      ),
      num_likes: Type.Optional(
        Type.Integer({
          description: '*Conditional*. The number of users who have liked this story.',
          examples: [5],
          readOnly: true,
        }),
      ),
      reaction_summary: Type.Optional(
        Type.Array(ReactionSummaryItemCompactSchema, {
          description: 'Summary of emoji reactions on this story.',
          readOnly: true,
        }),
      ),
      previews: Type.Optional(
        Type.Array(PreviewSchema, {
          description:
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>attachments:read</code></p>\n\n*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
          readOnly: true,
        }),
      ),
      old_name: Type.Optional(
        Type.String({
          description: '*Conditional* The previous name of the task before a name change.',
          examples: ['This was the old name'],
        }),
      ),
      new_name: Type.Optional(
        Type.Union([
          Type.String({
            description: '*Conditional* The updated name of the task after a name change.',
            examples: ['This is the new name'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      old_dates: Type.Optional(StoryResponseDatesSchema),
      new_dates: Type.Optional(StoryResponseDatesSchema),
      old_resource_subtype: Type.Optional(
        Type.String({ description: '*Conditional*', examples: ['default_task'], readOnly: true }),
      ),
      new_resource_subtype: Type.Optional(
        Type.String({ description: '*Conditional*', examples: ['milestone'], readOnly: true }),
      ),
      story: Type.Optional(StoryCompactSchema),
      assignee: Type.Optional(UserCompactSchema),
      follower: Type.Optional(UserCompactSchema),
      old_section: Type.Optional(SectionCompactSchema),
      new_section: Type.Optional(SectionCompactSchema),
      task: Type.Optional(TaskCompactSchema),
      project: Type.Optional(ProjectCompactSchema),
      tag: Type.Optional(TagCompactSchema),
      custom_field: Type.Optional(CustomFieldCompactSchema),
      old_text_value: Type.Optional(
        Type.String({
          description:
            '*Conditional* The previous value of a text-type field before it was updated.',
          examples: ['This was the old text'],
          readOnly: true,
        }),
      ),
      new_text_value: Type.Optional(
        Type.String({
          description: '*Conditional* The new value of a text-type field after it was updated.',
          examples: ['This is the new text'],
          readOnly: true,
        }),
      ),
      old_number_value: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              '*Conditional* The previous value of a number-type custom field before the update.',
            examples: [1],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      new_number_value: Type.Optional(
        Type.Integer({
          description:
            '*Conditional* The new value of a number-type custom field after the update.',
          examples: [2],
          readOnly: true,
        }),
      ),
      old_enum_value: Type.Optional(EnumOptionSchema),
      new_enum_value: Type.Optional(EnumOptionSchema),
      old_date_value: Type.Optional(
        Type.Intersect(
          [
            StoryResponseDatesSchema,
            Type.Any({ description: '*Conditional*. The old value of a date custom field story.' }),
          ],
          { readOnly: true },
        ),
      ),
      new_date_value: Type.Optional(
        Type.Intersect(
          [
            StoryResponseDatesSchema,
            Type.Any({ description: '*Conditional* The new value of a date custom field story.' }),
          ],
          { readOnly: true },
        ),
      ),
      old_people_value: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: '*Conditional*. The old value of a people custom field story.',
          readOnly: true,
        }),
      ),
      new_people_value: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: '*Conditional*. The new value of a people custom field story.',
          readOnly: true,
        }),
      ),
      old_multi_enum_values: Type.Optional(
        Type.Array(EnumOptionSchema, {
          description: '*Conditional*. The old value of a multi-enum custom field story.',
          readOnly: true,
        }),
      ),
      new_multi_enum_values: Type.Optional(
        Type.Array(EnumOptionSchema, {
          description: '*Conditional*. The new value of a multi-enum custom field story.',
          readOnly: true,
        }),
      ),
      new_approval_status: Type.Optional(
        Type.String({
          description: '*Conditional*. The new value of approval status.',
          examples: ['approved'],
          readOnly: true,
        }),
      ),
      old_approval_status: Type.Optional(
        Type.String({
          description: '*Conditional*. The old value of approval status.',
          examples: ['pending'],
          readOnly: true,
        }),
      ),
      duplicate_of: Type.Optional(TaskCompactSchema),
      duplicated_from: Type.Optional(TaskCompactSchema),
      dependency: Type.Optional(TaskCompactSchema),
      source: Type.Optional(
        Type.Union(
          [
            Type.Literal('web'),
            Type.Literal('email'),
            Type.Literal('mobile'),
            Type.Literal('api'),
            Type.Literal('unknown'),
          ],
          {
            description: 'The component of the Asana product the user used to trigger the story.',
            examples: ['web'],
            readOnly: true,
          },
        ),
      ),
      target: Type.Optional(
        Type.Intersect([
          TaskCompactSchema,
          Type.Object(
            {},
            {
              description:
                'The object this story is associated with. Currently may only be a task.',
              readOnly: true,
            },
          ),
        ]),
      ),
    }),
  ],
  { ref: 'StoryResponse' },
)

export type StoryResponse = Static<typeof StoryResponseSchema>

export const RecordItemBaseSchema = RecordItemCompactSchema

export type RecordItemBase = Static<typeof RecordItemBaseSchema>

export const RecordItemRequestSchema = Type.Intersect(
  [
    RecordItemCompactSchema,
    Type.Object({
      table: Type.String({
        description: 'The table in which this record will be created.',
        examples: ['1337'],
      }),
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description:
              '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
          {
            description:
              "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
            examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
          },
        ),
      ),
      unique_fingerprint: Type.Optional(
        Type.String({
          description:
            'An optional client-provided identifier used to deduplicate record creation within a table. If a record already exists in the table with the same `unique_fingerprint`, the request fails with a `409 Conflict` error rather than creating a duplicate.',
          examples: ['sfdc-opportunity-0061'],
        }),
      ),
      default_access_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admin'),
            Type.Literal('editor'),
            Type.Literal('commenter'),
            Type.Literal('viewer'),
          ],
          {
            description:
              "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
            examples: ['viewer'],
          },
        ),
      ),
      name: Type.Unknown(),
    }),
  ],
  { ref: 'RecordItemRequest' },
)

export type RecordItemRequest = Static<typeof RecordItemRequestSchema>

export const RecordItemUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the record.', examples: ['Q3 renewal'] }),
    ),
    default_access_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('admin'),
          Type.Literal('editor'),
          Type.Literal('commenter'),
          Type.Literal('viewer'),
        ],
        {
          description:
            "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
          examples: ['viewer'],
        },
      ),
    ),
    custom_fields: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
        {
          description:
            "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
        },
      ),
    ),
  },
  { ref: 'RecordItemUpdateRequest' },
)

export type RecordItemUpdateRequest = Static<typeof RecordItemUpdateRequestSchema>

export const RecordItemResponseSchema = Type.Intersect(
  [
    RecordItemCompactSchema,
    Type.Object({
      table: Type.Optional(
        Type.Intersect([
          TableCompactSchema,
          Type.Union([
            Type.Any({
              description:
                "The table that this record belongs to. Omitted if you don't have access to the table, or null if the record has no associated table.",
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ]),
      ),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object({}, { description: 'The workspace this record belongs to.', readOnly: true }),
        ]),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldResponseSchema, {
          description: 'Array of custom field values applied to the record.',
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this record was last modified.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      deleted_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The time at which this resource was deleted, or null if it has not been deleted.',
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      created_by: Type.Optional(UserCompactSchema),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123'],
          readOnly: true,
        }),
      ),
      comment_count: Type.Optional(
        Type.Integer({
          description: 'The number of comments on the record.',
          examples: [3],
          readOnly: true,
        }),
      ),
      is_in_archived_table: Type.Optional(
        Type.Boolean({
          description: "True if the record's table is archived, false if not.",
          examples: [false],
          readOnly: true,
        }),
      ),
      default_access_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admin'),
            Type.Literal('editor'),
            Type.Literal('commenter'),
            Type.Literal('viewer'),
          ],
          {
            description:
              "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
            examples: ['viewer'],
          },
        ),
      ),
    }),
  ],
  { ref: 'RecordItemResponse' },
)

export type RecordItemResponse = Static<typeof RecordItemResponseSchema>

export const TableBaseSchema = TableCompactSchema

export type TableBase = Static<typeof TableBaseSchema>

export const TableRequestSchema = Type.Intersect(
  [
    TableCompactSchema,
    Type.Object({
      workspace: Type.String({
        description:
          '*Create-only*. The workspace or organization in which this table will be created. Once created, tables cannot be moved to a different workspace.',
        examples: ['1331'],
      }),
      name: Type.Unknown(),
    }),
  ],
  { ref: 'TableRequest' },
)

export type TableRequest = Static<typeof TableRequestSchema>

export const TableUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the table.', examples: ['Vendor contracts'] }),
    ),
    default_access_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('admin'),
          Type.Literal('editor'),
          Type.Literal('commenter'),
          Type.Literal('viewer'),
        ],
        {
          description:
            'The default access level for users who join or are added as members of the table.',
          examples: ['viewer'],
        },
      ),
    ),
  },
  { ref: 'TableUpdateRequest' },
)

export type TableUpdateRequest = Static<typeof TableUpdateRequestSchema>

export const CustomFieldTableSettingCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['custom_field_setting'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CustomFieldTableSettingCompact',
    description:
      'A *custom field table setting* represents the many-to-many join of a custom field and a table, storing information relevant to that particular pairing.',
  },
)

export type CustomFieldTableSettingCompact = Static<typeof CustomFieldTableSettingCompactSchema>

export const CustomFieldTableSettingBaseSchema = CustomFieldTableSettingCompactSchema

export type CustomFieldTableSettingBase = Static<typeof CustomFieldTableSettingBaseSchema>

export const CustomFieldTableSettingResponseSchema = Type.Intersect(
  [
    CustomFieldTableSettingCompactSchema,
    Type.Object({
      custom_field: Type.Optional(
        Type.Intersect([
          CustomFieldCompactSchema,
          Type.Object(
            {},
            { description: 'The custom field that is applied to the table.', readOnly: true },
          ),
        ]),
      ),
      is_important: Type.Optional(
        Type.Boolean({
          description:
            '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a table.',
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'CustomFieldTableSettingResponse' },
)

export type CustomFieldTableSettingResponse = Static<typeof CustomFieldTableSettingResponseSchema>

export const TableResponseSchema = Type.Intersect(
  [
    TableCompactSchema,
    Type.Object({
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this table was last modified.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            {
              description:
                '*Create-only*. The workspace or organization this table is associated with. Once created, tables cannot be moved to a different workspace. This attribute can only be specified at creation time.',
              readOnly: true,
            },
          ),
        ]),
      ),
      custom_field_settings: Type.Optional(
        Type.Array(CustomFieldTableSettingResponseSchema, {
          description:
            'Array of custom field definitions that are enabled for the table. These represent which custom fields are available to records in the table, but do not include any values.',
          readOnly: true,
        }),
      ),
      default_access_level: Type.Optional(
        Type.Union(
          [
            Type.Literal('admin'),
            Type.Literal('editor'),
            Type.Literal('commenter'),
            Type.Literal('viewer'),
          ],
          {
            description:
              'The default access level for users who join or are added as members of the table.',
            examples: ['viewer'],
          },
        ),
      ),
    }),
  ],
  { ref: 'TableResponse' },
)

export type TableResponse = Static<typeof TableResponseSchema>

export const TagBaseSchema = Type.Intersect(
  [
    TagCompactSchema,
    Type.Object({
      color: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('dark-pink'),
              Type.Literal('dark-green'),
              Type.Literal('dark-blue'),
              Type.Literal('dark-red'),
              Type.Literal('dark-teal'),
              Type.Literal('dark-brown'),
              Type.Literal('dark-orange'),
              Type.Literal('dark-purple'),
              Type.Literal('dark-warm-gray'),
              Type.Literal('light-pink'),
              Type.Literal('light-green'),
              Type.Literal('light-blue'),
              Type.Literal('light-red'),
              Type.Literal('light-teal'),
              Type.Literal('light-brown'),
              Type.Literal('light-orange'),
              Type.Literal('light-purple'),
              Type.Literal('light-warm-gray'),
            ],
            { description: 'Color of the tag.', examples: ['light-green'] },
          ),
          Type.Null(),
        ]),
      ),
      notes: Type.Optional(
        Type.String({
          description:
            'Free-form textual information associated with the tag (i.e. its description).',
          examples: ['Mittens really likes the stuff from Humboldt.'],
        }),
      ),
    }),
  ],
  { ref: 'TagBase' },
)

export type TagBase = Static<typeof TagBaseSchema>

export const TagCreateTagForWorkspaceRequestSchema = Type.Intersect(
  [
    TagBaseSchema,
    Type.Object({
      followers: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
          examples: [['12345', '42563']],
        }),
      ),
    }),
  ],
  { ref: 'TagCreateTagForWorkspaceRequest' },
)

export type TagCreateTagForWorkspaceRequest = Static<typeof TagCreateTagForWorkspaceRequestSchema>

export const TagBaseRequestSchema = TagBaseSchema

export type TagBaseRequest = Static<typeof TagBaseRequestSchema>

export const TagCreateRequestSchema = Type.Intersect(
  [
    TagBaseSchema,
    Type.Object({
      followers: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
          examples: [['12345', '42563']],
        }),
      ),
      workspace: Type.Optional(
        Type.String({ description: 'Gid of an object.', examples: ['12345'] }),
      ),
    }),
  ],
  { ref: 'TagCreateRequest' },
)

export type TagCreateRequest = Static<typeof TagCreateRequestSchema>

export const TagUpdateRequestSchema = TagBaseSchema

export type TagUpdateRequest = Static<typeof TagUpdateRequestSchema>

export const TagResponseSchema = Type.Intersect(
  [
    TagBaseSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      followers: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: 'Array of users following this tag.',
          readOnly: true,
        }),
      ),
      workspace: Type.Optional(WorkspaceCompactSchema),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'TagResponse' },
)

export type TagResponse = Static<typeof TagResponseSchema>

export const TaskAddFollowersRequestSchema = Type.Object(
  {
    followers: Type.Array(Type.String(), {
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: [['13579', '321654']],
    }),
  },
  { ref: 'TaskAddFollowersRequest' },
)

export type TaskAddFollowersRequest = Static<typeof TaskAddFollowersRequestSchema>

export const TaskAddProjectRequestSchema = Type.Object(
  {
    project: Type.String({ description: 'The project to add the task to.', examples: ['13579'] }),
    insert_after: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A task in the project to insert the task after, or `null` to insert at the beginning of the list. When used with `section`, `null` will insert at the beginning of the specified section, otherwise the task must be in the specified section.',
          examples: ['124816'],
        }),
        Type.Null(),
      ]),
    ),
    insert_before: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A task in the project to insert the task before, or `null` to insert at the end of the list. When used with `section`, `null` will insert at the end of the specified section, otherwise the task must be in the specified section.',
          examples: ['432134'],
        }),
        Type.Null(),
      ]),
    ),
    section: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A section in the project to insert the task into. The task will be inserted at the bottom of the section unless combined with `insert_before: null` (end of section) or `insert_after: null` (beginning of section). Can also be combined with non-null `insert_before` or `insert_after` to position relative to a task within the section.',
          examples: ['987654'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TaskAddProjectRequest' },
)

export type TaskAddProjectRequest = Static<typeof TaskAddProjectRequestSchema>

export const TaskAddTagRequestSchema = Type.Object(
  { tag: Type.String({ description: "The tag's gid to add to the task.", examples: ['13579'] }) },
  { ref: 'TaskAddTagRequest' },
)

export type TaskAddTagRequest = Static<typeof TaskAddTagRequestSchema>

export const TaskBaseSchema = Type.Intersect(
  [
    TaskCompactSchema,
    Type.Object({
      approval_status: Type.Optional(
        Type.Union(
          [
            Type.Literal('pending'),
            Type.Literal('approved'),
            Type.Literal('rejected'),
            Type.Literal('changes_requested'),
          ],
          {
            description:
              '*Conditional* Reflects the approval status of this task. This field is kept in sync with `completed`, meaning `pending` translates to false while `approved`, `rejected`, and `changes_requested` translate to true. If you set completed to true, this field will be set to `approved`.',
            examples: ['pending'],
          },
        ),
      ),
      assignee_status: Type.Optional(
        Type.Union(
          [
            Type.Literal('today'),
            Type.Literal('upcoming'),
            Type.Literal('later'),
            Type.Literal('new'),
            Type.Literal('inbox'),
          ],
          {
            description:
              '*Deprecated* Scheduling status of this task for the user it is assigned to. This field can only be set if the assignee is non-null. Setting this field to "inbox" or "upcoming" inserts it at the top of the section, while the other options will insert at the bottom.',
            examples: ['upcoming'],
          },
        ),
      ),
      assigned_by: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Union([
            Type.Any({
              description:
                'The user who assigned the task. This field is only returned when requesting it via opt_fields, and will be null if the task has no specific assigner (e.g., tasks created without an explicit assigner).',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ]),
      ),
      completed: Type.Optional(
        Type.Boolean({
          description: 'True if the task is currently marked complete, false if not.',
          examples: [false],
        }),
      ),
      completed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The time at which this task was completed, or null if the task is incomplete.',
            examples: ['2012-02-22T02:06:58.147Z'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      completed_by: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Union([Type.Any({ readOnly: true }), Type.Null()]),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      dependencies: Type.Optional(
        Type.Array(AsanaResourceSchema, {
          description:
            '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
          readOnly: true,
        }),
      ),
      dependents: Type.Optional(
        Type.Array(AsanaResourceSchema, {
          description:
            '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
          readOnly: true,
        }),
      ),
      due_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
            examples: ['2019-09-15T02:06:58.147Z'],
          }),
          Type.Null(),
        ]),
      ),
      due_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'The localized date on which this task is due, or null if the task has no due date. This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`.',
            examples: ['2019-09-15'],
          }),
          Type.Null(),
        ]),
      ),
      external: Type.Optional(
        Type.Object(
          {
            gid: Type.Optional(Type.String({ examples: ['1234'] })),
            data: Type.Optional(Type.String({ examples: ['A blob of information.'] })),
          },
          {
            description:
              '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In](/docs/inputoutput-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
            examples: [{ gid: 'my_gid', data: 'A blob of information' }],
          },
        ),
      ),
      html_notes: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/inputoutput-options). The notes of the text with formatting as HTML. See [rich text](/docs/rich-text).',
          examples: ['<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>'],
        }),
      ),
      hearted: Type.Optional(
        Type.Boolean({
          description:
            '*Deprecated - please use liked instead* True if the task is hearted by the authorized user, false if not.',
          examples: [true],
          readOnly: true,
        }),
      ),
      hearts: Type.Optional(
        Type.Array(LikeSchema, {
          description:
            '*Deprecated - please use likes instead* Array of likes for users who have hearted this task.',
          readOnly: true,
        }),
      ),
      has_subtasks_date_mismatch: Type.Optional(
        Type.Boolean({
          description:
            "[Opt In](/docs/inputoutput-options). True when one or more descendant subtasks have dates outside the task's own date range. This field reflects the latest computed rollup state and returns false when no rollup has been computed.",
          examples: [true],
          readOnly: true,
        }),
      ),
      is_rendered_as_separator: Type.Optional(
        Type.Boolean({
          description:
            '[Opt In](/docs/inputoutput-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/reference/sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`. This parameter only applies to regular tasks with `resource_subtype` of `default_task`. Tasks with `resource_subtype` of `milestone`, `approval`, or custom task types will not have this property and cannot be rendered as separators.',
          examples: [false],
          readOnly: true,
        }),
      ),
      liked: Type.Optional(
        Type.Boolean({
          description: 'True if the task is liked by the authorized user, false if not.',
          examples: [true],
        }),
      ),
      likes: Type.Optional(
        Type.Array(LikeSchema, {
          description: 'Array of likes for users who have liked this task.',
          readOnly: true,
        }),
      ),
      memberships: Type.Optional(
        Type.Array(TaskMembershipSchema, {
          description:
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\n*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
          readOnly: true,
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time at which this task was last modified.\n\nThe following conditions will change `modified_at`:\n\n- story is created on a task\n- story is trashed on a task\n- attachment is trashed on a task\n- task is assigned or unassigned\n- custom field value is changed\n- the task itself is trashed\n- Or if any of the following fields are updated:\n  - completed\n  - name\n  - due_date\n  - description\n  - attachments\n  - items\n  - schedule_status\n\nThe following conditions will _not_ change `modified_at`:\n\n- moving to a new container (project, portfolio, etc)\n- comments being added to the task (but the stories they generate\n  _will_ affect `modified_at`)',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      name: Type.Optional(
        Type.String({
          description:
            'Name of the task. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
          examples: ['Buy catnip'],
        }),
      ),
      notes: Type.Optional(
        Type.String({
          description:
            'Free-form textual information associated with the task (i.e. its description).',
          examples: ['Mittens really likes the stuff from Humboldt.'],
        }),
      ),
      num_hearts: Type.Optional(
        Type.Integer({
          description:
            '*Deprecated - please use likes instead* The number of users who have hearted this task.',
          examples: [5],
          readOnly: true,
        }),
      ),
      num_likes: Type.Optional(
        Type.Integer({
          description: 'The number of users who have liked this task.',
          examples: [5],
          readOnly: true,
        }),
      ),
      num_subtasks: Type.Optional(
        Type.Integer({
          description:
            '[Opt In](/docs/inputoutput-options). The number of subtasks on this task.\n',
          examples: [3],
          readOnly: true,
        }),
      ),
      start_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'Date and time on which work begins for the task, or null if the task has no start time. This takes an ISO 8601 date string in UTC and should not be used together with `start_on`.\n*Note: `due_at` must be present in the request when setting or unsetting the `start_at` parameter.*',
            examples: ['2019-09-14T02:06:58.147Z'],
          }),
          Type.Null(),
        ]),
      ),
      start_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'The day on which work begins for the task , or null if the task has no start date. This takes a date with `YYYY-MM-DD` format and should not be used together with `start_at`.\n*Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter.*',
            examples: ['2019-09-14'],
          }),
          Type.Null(),
        ]),
      ),
      actual_time_minutes: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_entries:read</code></p>\n\nThis value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
            examples: [200],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'TaskBase' },
)

export type TaskBase = Static<typeof TaskBaseSchema>

export const TaskTemplateCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['task_template'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the task template.', examples: ['Packing list'] }),
    ),
  },
  {
    ref: 'TaskTemplateCompact',
    description:
      'A *task template* is an object that allows new tasks to be created with a predefined setup.',
  },
)

export type TaskTemplateCompact = Static<typeof TaskTemplateCompactSchema>

export const TaskTemplateBaseSchema = TaskTemplateCompactSchema

export type TaskTemplateBase = Static<typeof TaskTemplateBaseSchema>

export const TaskTemplateRecipeCompactSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Name of the task that will be created from this template.',
        examples: ['Bug Report'],
      }),
    ),
    task_resource_subtype: Type.Optional(
      Type.Union(
        [
          Type.Literal('default_task'),
          Type.Literal('milestone_task'),
          Type.Literal('approval_task'),
        ],
        {
          description: 'The subtype of the task that will be created from this template.',
          examples: ['default_task'],
        },
      ),
    ),
  },
  { ref: 'TaskTemplateRecipeCompact' },
)

export type TaskTemplateRecipeCompact = Static<typeof TaskTemplateRecipeCompactSchema>

export const TaskTemplateRecipeSchema = Type.Intersect(
  [
    TaskTemplateRecipeCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: 'Description of the task that will be created from this template.',
          examples: ['Please describe the bug you found and how to reproduce it.'],
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description:
            'HTML description of the task that will be created from this template. See [rich text](/docs/rich-text#reading-rich-text).',
          examples: ['Please describe the bug you found and how to reproduce it.'],
        }),
      ),
      memberships: Type.Optional(
        Type.Array(ProjectCompactSchema, {
          description:
            'Array of projects that the task created from this template will be added to',
        }),
      ),
      relative_start_on: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The number of days after the task has been instantiated on which that the task will start',
            examples: [1],
          }),
          Type.Null(),
        ]),
      ),
      relative_due_on: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The number of days after the task has been instantiated on which that the task will be due',
            examples: [2],
          }),
          Type.Null(),
        ]),
      ),
      due_time: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The time of day that the task will be due',
            examples: ['13:15:00.000Z'],
          }),
          Type.Null(),
        ]),
      ),
      dependencies: Type.Optional(
        Type.Array(TaskTemplateRecipeCompactSchema, {
          description:
            'Array of task templates that the task created from this template will depend on',
        }),
      ),
      dependents: Type.Optional(
        Type.Array(TaskTemplateRecipeCompactSchema, {
          description:
            'Array of task templates that will depend on the task created from this template',
        }),
      ),
      followers: Type.Optional(
        Type.Array(UserCompactSchema, {
          description:
            'Array of users that will be added as followers to the task created from this template',
        }),
      ),
      attachments: Type.Optional(
        Type.Array(AttachmentCompactSchema, {
          description:
            'Array of attachments that will be added to the task created from this template',
        }),
      ),
      subtasks: Type.Optional(
        Type.Array(TaskTemplateRecipeCompactSchema, {
          description:
            'Array of subtasks that will be added to the task created from this template',
        }),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldCompactSchema, {
          description:
            'Array of custom fields that will be added to the task created from this template',
        }),
      ),
    }),
  ],
  { ref: 'TaskTemplateRecipe' },
)

export type TaskTemplateRecipe = Static<typeof TaskTemplateRecipeSchema>

export const TaskTemplateResponseSchema = Type.Intersect(
  [
    TaskTemplateBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          description: 'Name of the task template.',
          examples: ['Bug Report Template'],
        }),
      ),
      project: Type.Optional(Type.Union([ProjectCompactSchema, Type.Null()])),
      template: Type.Optional(TaskTemplateRecipeSchema),
      created_by: Type.Optional(UserCompactSchema),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this task template was created.',
          examples: ['2019-01-01T00:00:00.000Z'],
        }),
      ),
    }),
  ],
  { ref: 'TaskTemplateResponse' },
)

export type TaskTemplateResponse = Static<typeof TaskTemplateResponseSchema>

export const TaskCountResponseSchema = Type.Object(
  {
    num_tasks: Type.Optional(
      Type.Integer({ description: 'The number of tasks in a project.', examples: [200] }),
    ),
    num_incomplete_tasks: Type.Optional(
      Type.Integer({ description: 'The number of incomplete tasks in a project.', examples: [50] }),
    ),
    num_completed_tasks: Type.Optional(
      Type.Integer({ description: 'The number of completed tasks in a project.', examples: [150] }),
    ),
    num_milestones: Type.Optional(
      Type.Integer({ description: 'The number of milestones in a project.', examples: [10] }),
    ),
    num_incomplete_milestones: Type.Optional(
      Type.Integer({
        description: 'The number of incomplete milestones in a project.',
        examples: [7],
      }),
    ),
    num_completed_milestones: Type.Optional(
      Type.Integer({
        description: 'The number of completed milestones in a project.',
        examples: [3],
      }),
    ),
  },
  {
    ref: 'TaskCountResponse',
    description: 'A response object returned from the task count endpoint.',
  },
)

export type TaskCountResponse = Static<typeof TaskCountResponseSchema>

export const TaskDuplicateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the new task.', examples: ['New Task Name'] }),
    ),
    include: Type.Optional(
      Type.String({
        pattern:
          '([notes|assignee|subtasks|attachments|tags|followers|projects|dates|dependencies|parent])(,\\1)*',
        description:
          'A comma-separated list of fields that will be duplicated to the new task.\n##### Fields\n- assignee\n- attachments\n- dates\n- dependencies\n- followers\n- notes\n- parent\n- projects\n- subtasks\n- tags',
        examples: [
          ['notes,assignee,subtasks,attachments,tags,followers,projects,dates,dependencies,parent'],
        ],
      }),
    ),
  },
  { ref: 'TaskDuplicateRequest' },
)

export type TaskDuplicateRequest = Static<typeof TaskDuplicateRequestSchema>

export const TaskRemoveFollowersRequestSchema = Type.Object(
  {
    followers: Type.Array(Type.String(), {
      description:
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      examples: [['13579', '321654']],
    }),
  },
  { ref: 'TaskRemoveFollowersRequest' },
)

export type TaskRemoveFollowersRequest = Static<typeof TaskRemoveFollowersRequestSchema>

export const TaskRemoveProjectRequestSchema = Type.Object(
  {
    project: Type.String({
      description: 'The project to remove the task from.',
      examples: ['13579'],
    }),
  },
  { ref: 'TaskRemoveProjectRequest' },
)

export type TaskRemoveProjectRequest = Static<typeof TaskRemoveProjectRequestSchema>

export const TaskRemoveTagRequestSchema = Type.Object(
  {
    tag: Type.String({
      description: "The tag's gid to remove from the task.",
      examples: ['13579'],
    }),
  },
  { ref: 'TaskRemoveTagRequest' },
)

export type TaskRemoveTagRequest = Static<typeof TaskRemoveTagRequestSchema>

export const TaskTemplateInstantiateTaskRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the new task. If not provided, the name of the task template will be used.',
        examples: ['New Task'],
      }),
    ),
  },
  { ref: 'TaskTemplateInstantiateTaskRequest' },
)

export type TaskTemplateInstantiateTaskRequest = Static<
  typeof TaskTemplateInstantiateTaskRequestSchema
>

export const TaskRequestBaseSchema = Type.Intersect(
  [
    TaskBaseSchema,
    Type.Object({
      assignee: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
            examples: ['12345'],
            readOnly: false,
          }),
          Type.Null(),
        ]),
      ),
      assignee_section: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
            examples: ['12345'],
          }),
          Type.Null(),
        ]),
      ),
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description:
              '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
          {
            description:
              'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, object, or array (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
            examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
          },
        ),
      ),
      custom_type: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "*Conditional:* You can only set custom_type if task `resource_subtype` is `custom`. GID or globally-unique identifier of a task's custom type. The type must be valid for tasks, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
            examples: ['12345'],
            readOnly: false,
          }),
          Type.Null(),
        ]),
      ),
      custom_type_status_option: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "*Conditional:* You can only set custom_type_status_option if task `resource_subtype` is `custom` GID or globally-unique identifier of a custom type's status option.",
            examples: ['12345'],
            readOnly: false,
          }),
          Type.Null(),
        ]),
      ),
      html_custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
          }),
          {
            description:
              'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          },
        ),
      ),
      parent: Type.Optional(
        Type.Union([
          Type.String({ description: 'Gid of a task.', examples: ['12345'], readOnly: false }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'TaskRequestBase' },
)

export type TaskRequestBase = Static<typeof TaskRequestBaseSchema>

export const TaskCreateRequestSchema = Type.Intersect(
  [
    TaskRequestBaseSchema,
    Type.Object({
      followers: Type.Optional(
        Type.Array(
          Type.String({
            description:
              'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          }),
          {
            description:
              '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
            examples: [['12345']],
          },
        ),
      ),
      projects: Type.Optional(
        Type.Array(Type.String({ description: 'Gid of a project.' }), {
          description:
            '*Create-Only* Array of project gids. In order to change projects on an existing task use `addProject` and `removeProject`.',
          examples: [['12345']],
        }),
      ),
      tags: Type.Optional(
        Type.Array(Type.String({ description: 'Gid of a tag.' }), {
          description:
            '*Create-Only* Array of tag gids. In order to change tags on an existing task use `addTag` and `removeTag`.',
          examples: [['12345']],
        }),
      ),
      workspace: Type.Optional(
        Type.String({ description: 'Gid of a workspace.', examples: ['12345'], readOnly: false }),
      ),
    }),
  ],
  { ref: 'TaskCreateRequest' },
)

export type TaskCreateRequest = Static<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = TaskRequestBaseSchema

export type TaskUpdateRequest = Static<typeof TaskUpdateRequestSchema>

export const TaskResponseSchema = Type.Intersect(
  [
    TaskBaseSchema,
    Type.Object({
      assignee: Type.Optional(Type.Union([UserCompactSchema, Type.Null()])),
      assignee_section: Type.Optional(
        Type.Intersect([
          SectionCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldResponseSchema, {
          description:
            'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field_gid` endpoint. The array includes custom fields from projects the task belongs to directly and from projects inherited from its full ancestor chain.',
          readOnly: true,
        }),
      ),
      custom_type: Type.Optional(Type.Union([CustomTypeCompactSchema, Type.Null()])),
      custom_type_status_option: Type.Optional(
        Type.Union([CustomTypeStatusOptionCompactSchema, Type.Null()]),
      ),
      followers: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: 'Array of users following this task.',
          readOnly: true,
        }),
      ),
      parent: Type.Optional(
        Type.Intersect([
          TaskCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'The parent of this task, or `null` if this is not a subtask. This property cannot be modified using a PUT request but you can change it with the `setParent` endpoint. You can create subtasks by using the subtasks endpoint.',
                readOnly: true,
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      projects: Type.Optional(
        Type.Array(ProjectCompactSchema, {
          description:
            '*Create-only.* Array of projects this task is directly associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
          readOnly: true,
        }),
      ),
      effective_memberships: Type.Optional(
        Type.Array(EffectiveTaskMembershipSchema, {
          description:
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\nOpt-in, read-only. The union of direct and inherited memberships for this task. If the task is both directly associated with and inherits the same project, the direct membership takes precedence.',
          readOnly: true,
        }),
      ),
      tags: Type.Optional(
        Type.Array(TagCompactSchema, {
          description:
            'Array of tags associated with this task. In order to change tags on an existing task use `addTag` and `removeTag`.',
          examples: [[{ gid: '59746', name: 'Grade A' }]],
          readOnly: true,
        }),
      ),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            {
              description:
                '*Create-only*. The workspace this task is associated with. Once created, task cannot be moved to a different workspace. This attribute can only be specified at creation time.',
              readOnly: true,
            },
          ),
        ]),
      ),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/1/12345/task/123456789'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'TaskResponse' },
)

export type TaskResponse = Static<typeof TaskResponseSchema>

export const TaskSetParentRequestSchema = Type.Object(
  {
    parent: Type.String({
      description: 'The new parent of the task, or `null` for no parent.',
      examples: ['987654'],
    }),
    insert_after: Type.Optional(
      Type.String({
        description:
          'A subtask of the parent to insert the task after, or `null` to insert at the beginning of the list.',
        examples: ['null'],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          'A subtask of the parent to insert the task before, or `null` to insert at the end of the list.',
        examples: ['124816'],
      }),
    ),
  },
  { ref: 'TaskSetParentRequest' },
)

export type TaskSetParentRequest = Static<typeof TaskSetParentRequestSchema>

export const TeamAddUserRequestSchema = Type.Object(
  {
    user: Type.Optional(
      Type.String({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      }),
    ),
  },
  {
    ref: 'TeamAddUserRequest',
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  },
)

export type TeamAddUserRequest = Static<typeof TeamAddUserRequestSchema>

export const TeamBaseSchema = TeamCompactSchema

export type TeamBase = Static<typeof TeamBaseSchema>

export const TeamMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['team_membership'],
        readOnly: true,
      }),
    ),
    user: Type.Optional(UserCompactSchema),
    team: Type.Optional(TeamCompactSchema),
    is_guest: Type.Optional(
      Type.Boolean({
        description: 'Describes if the user is a guest in the team.',
        examples: [false],
      }),
    ),
    is_limited_access: Type.Optional(
      Type.Boolean({
        description: 'Describes if the user has limited access to the team.',
        examples: [false],
        readOnly: true,
      }),
    ),
    is_admin: Type.Optional(
      Type.Boolean({ description: 'Describes if the user is a team admin.', examples: [false] }),
    ),
  },
  {
    ref: 'TeamMembershipCompact',
    description: "This object represents a user's connection to a team.",
  },
)

export type TeamMembershipCompact = Static<typeof TeamMembershipCompactSchema>

export const TeamMembershipBaseSchema = TeamMembershipCompactSchema

export type TeamMembershipBase = Static<typeof TeamMembershipBaseSchema>

export const TeamMembershipResponseSchema = TeamMembershipCompactSchema

export type TeamMembershipResponse = Static<typeof TeamMembershipResponseSchema>

export const TeamRemoveUserRequestSchema = Type.Object(
  {
    user: Type.Optional(
      Type.String({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      }),
    ),
  },
  {
    ref: 'TeamRemoveUserRequest',
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  },
)

export type TeamRemoveUserRequest = Static<typeof TeamRemoveUserRequestSchema>

export const TeamRequestSchema = Type.Intersect(
  [
    TeamCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: 'The description of the team.\n',
          examples: ['All developers should be members of this team.'],
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description:
            'The description of the team with formatting as HTML. See [rich text](/docs/rich-text).\n',
          examples: ['<body><em>All</em> developers should be members of this team.</body>'],
        }),
      ),
      organization: Type.Optional(
        Type.String({
          description:
            'The organization/workspace the team belongs to. This must be the same organization you are in and cannot be changed once set.\n',
          examples: ['123456789'],
        }),
      ),
      visibility: Type.Optional(
        Type.Union(
          [Type.Literal('secret'), Type.Literal('request_to_join'), Type.Literal('public')],
          { description: 'The visibility of the team to users in the same organization\n' },
        ),
      ),
      edit_team_name_or_description_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can edit team name and description\n',
        }),
      ),
      edit_team_visibility_or_trash_team_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can edit team visibility and trash teams\n',
        }),
      ),
      member_invite_management_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can accept or deny member invites for a given team\n',
        }),
      ),
      guest_invite_management_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can accept or deny guest invites for a given team\n',
        }),
      ),
      join_request_management_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description:
            "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
        }),
      ),
      team_member_removal_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can remove team members\n',
        }),
      ),
      team_content_management_access_level: Type.Optional(
        Type.Union([Type.Literal('no_restriction'), Type.Literal('only_team_admins')], {
          description: 'Controls who can create and share content with the team\n',
        }),
      ),
      endorsed: Type.Optional(
        Type.Boolean({ description: 'Whether the team has been endorsed\n', examples: [false] }),
      ),
    }),
  ],
  { ref: 'TeamRequest' },
)

export type TeamRequest = Static<typeof TeamRequestSchema>

export const TeamResponseSchema = Type.Intersect(
  [
    TeamCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: '[Opt In](/docs/inputoutput-options). The description of the team.\n',
          examples: ['All developers should be members of this team.'],
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/inputoutput-options). The description of the team with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).\n',
          examples: ['<body><em>All</em> developers should be members of this team.</body>'],
        }),
      ),
      organization: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object({}, { description: 'The organization/workspace the team belongs to.\n' }),
        ]),
      ),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      visibility: Type.Optional(
        Type.Union(
          [Type.Literal('secret'), Type.Literal('request_to_join'), Type.Literal('public')],
          { description: 'The visibility of the team to users in the same organization\n' },
        ),
      ),
      edit_team_name_or_description_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can edit team name and description\n',
        }),
      ),
      edit_team_visibility_or_trash_team_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can edit team visibility and trash teams\n',
        }),
      ),
      member_invite_management_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can accept or deny member invites for a given team\n',
        }),
      ),
      guest_invite_management_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can accept or deny guest invites for a given team\n',
        }),
      ),
      join_request_management_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description:
            "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
        }),
      ),
      team_member_removal_access_level: Type.Optional(
        Type.Union([Type.Literal('all_team_members'), Type.Literal('only_team_admins')], {
          description: 'Controls who can remove team members\n',
        }),
      ),
      team_content_management_access_level: Type.Optional(
        Type.Union([Type.Literal('no_restriction'), Type.Literal('only_team_admins')], {
          description: 'Controls who can create and share content with the team\n',
        }),
      ),
      endorsed: Type.Optional(
        Type.Boolean({ description: 'Whether the team has been endorsed\n', examples: [false] }),
      ),
      custom_field_settings: Type.Optional(
        Type.Array(CustomFieldSettingResponseSchema, {
          description: 'Array of Custom Field Settings applied to the team.',
        }),
      ),
    }),
  ],
  { ref: 'TeamResponse' },
)

export type TeamResponse = Static<typeof TeamResponseSchema>

export const TimePeriodBaseSchema = Type.Intersect(
  [
    TimePeriodCompactSchema,
    Type.Object({ parent: Type.Optional(Type.Union([TimePeriodCompactSchema, Type.Null()])) }),
  ],
  { ref: 'TimePeriodBase' },
)

export type TimePeriodBase = Static<typeof TimePeriodBaseSchema>

export const TimePeriodResponseSchema = TimePeriodBaseSchema

export type TimePeriodResponse = Static<typeof TimePeriodResponseSchema>

export const UserBaseSchema = UserCompactSchema

export type UserBase = Static<typeof UserBaseSchema>

export const UserRequestSchema = UserCompactSchema

export type UserRequest = Static<typeof UserRequestSchema>

export const UserUpdateRequestSchema = Type.Intersect(
  [
    UserCompactSchema,
    Type.Object({
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description:
              '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
          {
            description:
              'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
            examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
          },
        ),
      ),
      html_custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
          }),
          {
            description:
              'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          },
        ),
      ),
    }),
  ],
  { ref: 'UserUpdateRequest' },
)

export type UserUpdateRequest = Static<typeof UserUpdateRequestSchema>

export const UserBaseResponseSchema = Type.Intersect(
  [
    UserCompactSchema,
    Type.Object({
      email: Type.Optional(
        Type.String({
          format: 'email',
          description: "The user's email address.",
          examples: ['gsanchez@example.com'],
          readOnly: true,
        }),
      ),
      photo: Type.Optional(
        Type.Union([
          Type.Object(
            {
              image_21x21: Type.Optional(
                Type.String({
                  format: 'uri',
                  description: 'PNG image of the user at 21x21 pixels.',
                }),
              ),
              image_27x27: Type.Optional(
                Type.String({
                  format: 'uri',
                  description: 'PNG image of the user at 27x27 pixels.',
                }),
              ),
              image_36x36: Type.Optional(
                Type.String({
                  format: 'uri',
                  description: 'PNG image of the user at 36x36 pixels.',
                }),
              ),
              image_60x60: Type.Optional(
                Type.String({
                  format: 'uri',
                  description: 'PNG image of the user at 60x60 pixels.',
                }),
              ),
              image_128x128: Type.Optional(
                Type.String({
                  format: 'uri',
                  description: 'PNG image of the user at 128x128 pixels.',
                }),
              ),
              image_1024x1024: Type.Optional(
                Type.String({
                  format: 'uri',
                  description: 'JPEG image of the user at 1024x1024 pixels.',
                }),
              ),
            },
            {
              description:
                "A map of the user's profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).",
              examples: [
                {
                  image_21x21: 'https://...',
                  image_27x27: 'https://...',
                  image_36x36: 'https://...',
                  image_60x60: 'https://...',
                  image_128x128: 'https://...',
                  image_1024x1024: 'https://...',
                },
              ],
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'UserBaseResponse' },
)

export type UserBaseResponse = Static<typeof UserBaseResponseSchema>

export const UserResponseSchema = Type.Intersect(
  [
    UserBaseResponseSchema,
    Type.Object({
      workspaces: Type.Optional(
        Type.Array(WorkspaceCompactSchema, {
          description:
            'Workspaces and organizations this user may access.\nNote\\: The API will only return workspaces and organizations that also contain the authenticated user.',
          readOnly: true,
        }),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldCompactSchema, { description: 'Array of Custom Fields.' }),
      ),
    }),
  ],
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const UserTaskListCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['user_task_list'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the user task list.',
        examples: ['My tasks in My Workspace'],
      }),
    ),
    owner: Type.Optional(UserCompactSchema),
    workspace: Type.Optional(WorkspaceCompactSchema),
  },
  {
    ref: 'UserTaskListCompact',
    description:
      'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
  },
)

export type UserTaskListCompact = Static<typeof UserTaskListCompactSchema>

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = Static<typeof UserTaskListBaseSchema>

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = Static<typeof UserTaskListRequestSchema>

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = Static<typeof UserTaskListResponseSchema>

export const WebhookCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['webhook'],
        readOnly: true,
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          'If true, the webhook will send events - if false it is considered inactive and will not generate events.',
        examples: [false],
        readOnly: true,
      }),
    ),
    resource: Type.Optional(AsanaNamedResourceSchema),
    target: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL to receive the HTTP POST.',
        examples: ['https://example.com/receive-webhook/7654'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'WebhookCompact',
    description:
      'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [event](/reference/events) schema.',
  },
)

export type WebhookCompact = Static<typeof WebhookCompactSchema>

export const WebhookFilterSchema = Type.Object(
  {
    resource_type: Type.Optional(
      Type.String({
        description:
          'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
        examples: ['task'],
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description:
          'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
        examples: ['milestone'],
      }),
    ),
    action: Type.Optional(
      Type.String({
        description:
          'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [event](/reference/events) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
        examples: ['changed'],
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`\n*Note: Subscriptions created on higher-level resources such as a Workspace, Team, or Portfolio do not support fields.*',
        examples: [['due_at', 'due_on', 'dependencies']],
      }),
    ),
  },
  {
    ref: 'WebhookFilter',
    description:
      'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [event](/reference/events)',
  },
)

export type WebhookFilter = Static<typeof WebhookFilterSchema>

export const WebhookRequestSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'A resource ID to subscribe to. Many Asana resources are valid to create webhooks on, but higher-level resources require filters.',
      examples: ['12345'],
    }),
    target: Type.String({
      format: 'uri',
      description:
        'The URL to receive the HTTP POST. The full URL will be used to deliver events from this webhook (including parameters) which allows encoding of application-specific state when the webhook is created.',
      examples: ['https://example.com/receive-webhook/7654?app_specific_param=app_specific_value'],
    }),
    filters: Type.Optional(
      Type.Array(
        Type.Intersect([
          WebhookFilterSchema,
          Type.Any({
            description:
              'A set of filters to specify a whitelist for what types of events will be delivered.',
          }),
          Type.Object({}),
        ]),
        {
          description:
            'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
        },
      ),
    ),
  },
  { ref: 'WebhookRequest' },
)

export type WebhookRequest = Static<typeof WebhookRequestSchema>

export const WebhookResponseSchema = Type.Intersect(
  [
    WebhookCompactSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      last_failure_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The timestamp when the webhook last received an error when sending an event to the target.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      last_failure_content: Type.Optional(
        Type.String({
          description:
            'The contents of the last error response sent to the webhook when attempting to deliver events to the target.',
          examples: ['500 Server Error\\n\\nCould not complete the request'],
          readOnly: true,
        }),
      ),
      last_success_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The timestamp when the webhook last successfully sent an event to the target.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      delivery_retry_count: Type.Optional(
        Type.Integer({
          description:
            'The number of times the webhook has retried delivery of events to the target (resets after a successful attempt).',
          examples: [3],
          readOnly: true,
        }),
      ),
      next_attempt_after: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The timestamp after which the webhook will next attempt to deliver an event to the target.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      failure_deletion_timestamp: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The timestamp when the webhook will be deleted if there is no successful attempt to deliver events to the target',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      filters: Type.Optional(
        Type.Array(
          Type.Intersect([
            WebhookFilterSchema,
            Type.Any({
              description:
                'A set of filters to specify a whitelist for what types of events will be delivered.',
            }),
            Type.Object({}),
          ]),
          {
            description:
              'Whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
          },
        ),
      ),
    }),
  ],
  { ref: 'WebhookResponse' },
)

export type WebhookResponse = Static<typeof WebhookResponseSchema>

export const WebhookUpdateRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Array(
        Type.Intersect([
          WebhookFilterSchema,
          Type.Any({
            description:
              'A set of filters to specify a whitelist for what types of events will be delivered.',
          }),
          Type.Object({}),
        ]),
        {
          description:
            'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
        },
      ),
    ),
  },
  { ref: 'WebhookUpdateRequest' },
)

export type WebhookUpdateRequest = Static<typeof WebhookUpdateRequestSchema>

export const WorkspaceAddUserRequestSchema = Type.Object(
  {
    user: Type.Optional(
      Type.String({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      }),
    ),
  },
  {
    ref: 'WorkspaceAddUserRequest',
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  },
)

export type WorkspaceAddUserRequest = Static<typeof WorkspaceAddUserRequestSchema>

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export type WorkspaceBase = Static<typeof WorkspaceBaseSchema>

export const WorkspaceMembershipCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['workspace_membership'],
        readOnly: true,
      }),
    ),
    user: Type.Optional(UserCompactSchema),
    workspace: Type.Optional(WorkspaceCompactSchema),
  },
  {
    ref: 'WorkspaceMembershipCompact',
    description: 'This object determines if a user is a member of a workspace.',
  },
)

export type WorkspaceMembershipCompact = Static<typeof WorkspaceMembershipCompactSchema>

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = Static<typeof WorkspaceMembershipBaseSchema>

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = Static<typeof WorkspaceMembershipRequestSchema>

export const WorkspaceMembershipResponseSchema = Type.Intersect(
  [
    WorkspaceMembershipCompactSchema,
    Type.Object({
      user_task_list: Type.Optional(UserTaskListCompactSchema),
      is_active: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether the user is currently associated with the workspace. Returns `true` for users who have joined the workspace or have been invited but not yet accepted.',
          readOnly: true,
        }),
      ),
      is_admin: Type.Optional(
        Type.Boolean({
          description: 'Reflects if this user is an admin of the workspace.',
          readOnly: true,
        }),
      ),
      is_guest: Type.Optional(
        Type.Boolean({
          description: 'Reflects if this user is a guest of the workspace.',
          readOnly: true,
        }),
      ),
      is_view_only: Type.Optional(
        Type.Boolean({
          description: 'Reflects if this user has view only license in the workspace.',
          readOnly: true,
        }),
      ),
      vacation_dates: Type.Optional(
        Type.Union([
          Type.Object(
            {
              start_on: Type.Optional(
                Type.String({
                  description:
                    "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
                  examples: ['2022-11-05'],
                  deprecated: true,
                }),
              ),
              end_on: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
                    examples: ['2022-11-07'],
                    deprecated: true,
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                '*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
              deprecated: true,
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'WorkspaceMembershipResponse' },
)

export type WorkspaceMembershipResponse = Static<typeof WorkspaceMembershipResponseSchema>

export const WorkspaceRemoveUserRequestSchema = Type.Object(
  {
    user: Type.Optional(
      Type.String({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      }),
    ),
  },
  {
    ref: 'WorkspaceRemoveUserRequest',
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  },
)

export type WorkspaceRemoveUserRequest = Static<typeof WorkspaceRemoveUserRequestSchema>

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export type WorkspaceRequest = Static<typeof WorkspaceRequestSchema>

export const WorkspaceResponseSchema = Type.Intersect(
  [
    WorkspaceCompactSchema,
    Type.Object({
      email_domains: Type.Optional(
        Type.Array(Type.String({ format: 'uri' }), {
          description: 'The email domains that are associated with this workspace.',
          examples: [['asana.com']],
        }),
      ),
      is_organization: Type.Optional(
        Type.Boolean({
          description: 'Whether the workspace is an *organization*.',
          examples: [false],
        }),
      ),
    }),
  ],
  { ref: 'WorkspaceResponse' },
)

export type WorkspaceResponse = Static<typeof WorkspaceResponseSchema>

export const GoalMembershipResponseSchema = Type.Intersect(
  [
    GoalMembershipBaseSchema,
    Type.Object({
      user: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Object(
            {},
            {
              description:
                '*Deprecated: new integrations should prefer the `member` field.* A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
              deprecated: true,
              readOnly: true,
            },
          ),
        ]),
      ),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            {
              description:
                '*Deprecated:* A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
              deprecated: true,
              readOnly: true,
            },
          ),
        ]),
      ),
    }),
  ],
  { ref: 'GoalMembershipResponse' },
)

export type GoalMembershipResponse = Static<typeof GoalMembershipResponseSchema>

export const MembershipUpdateRequestSchema = Type.Object(
  {
    access_level: Type.Optional(
      Type.String({
        description:
          'The role given to the member. Goals can have access levels `editor` or `commenter`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`.',
        examples: ['editor'],
      }),
    ),
  },
  { ref: 'MembershipUpdateRequest' },
)

export type MembershipUpdateRequest = Static<typeof MembershipUpdateRequestSchema>

export const MembershipRequestSchema = Type.Object(
  {
    access_level: Type.Optional(
      Type.String({
        description:
          'Sets the access level for the member. Goals can have access levels `viewer`, `commenter`, `editor` or `admin`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`. Custom Fields can have access levels `admin`, `editor` or `user`. Tables accept `admin`, `editor`, or `viewer` on creation. Records accept `admin`, `editor`, `commenter`, or `viewer`.',
        examples: ['editor'],
      }),
    ),
  },
  { ref: 'MembershipRequest' },
)

export type MembershipRequest = Static<typeof MembershipRequestSchema>

export const CreateMembershipRequestSchema = Type.Intersect(
  [
    MembershipRequestSchema,
    Type.Object({
      member: Type.Optional(
        Type.String({ description: 'The gid of the user or team.', examples: [12345] }),
      ),
      parent: Type.Optional(
        Type.String({
          description:
            'The gid of the `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` to add the member to.',
          examples: ['987654'],
        }),
      ),
      role: Type.Optional(
        Type.String({
          description:
            '*Deprecated: new integrations should use access_level* The role given to the member. Optional argument, will default to `commenter` for goals and the default project role for projects. Can be `editor` or `commenter` for goals. Can be `admin`,`editor` or `commenter` for projects.',
          examples: ['editor'],
          deprecated: true,
        }),
      ),
    }),
  ],
  { ref: 'CreateMembershipRequest' },
)

export type CreateMembershipRequest = Static<typeof CreateMembershipRequestSchema>

export const MembershipResponseSchema = Type.Union(
  [
    GoalMembershipResponseSchema,
    ProjectMembershipCompactResponseSchema,
    PortfolioMembershipCompactSchema,
    CustomFieldMembershipCompactSchema,
    CustomTypeMembershipCompactSchema,
    TableMembershipCompactSchema,
    RecordMembershipCompactSchema,
  ],
  { ref: 'MembershipResponse' },
)

export type MembershipResponse = Static<typeof MembershipResponseSchema>

export const UpdateTimeTrackingEntryRequestSchema = Type.Object(
  {
    duration_minutes: Type.Optional(
      Type.Integer({
        description: '*Optional*. Time in minutes tracked by the entry',
        examples: [12],
      }),
    ),
    entered_on: Type.Optional(
      Type.String({
        format: 'date',
        description:
          '*Optional*. The day that this entry is logged on. Defaults to today if no day specified',
        examples: ['2023-03-19'],
      }),
    ),
    attributable_to: Type.Optional(
      Type.String({
        description: '*Optional*. The gid of the project which the time is attributable to.',
        examples: ['987654'],
      }),
    ),
    assignee: Type.Optional(
      Type.String({
        description: '*Optional*. The gid of the user which the time is attributed to.',
        examples: ['12345'],
      }),
    ),
    billable_status: Type.Optional(
      Type.Union(
        [Type.Literal('billable'), Type.Literal('nonBillable'), Type.Literal('notApplicable')],
        {
          description:
            '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
          examples: ['billable'],
        },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: ['My description of work done on this entry'],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: [['12345']],
      }),
    ),
  },
  { ref: 'UpdateTimeTrackingEntryRequest' },
)

export type UpdateTimeTrackingEntryRequest = Static<typeof UpdateTimeTrackingEntryRequestSchema>

export const CreateTimeTrackingEntryRequestSchema = Type.Object(
  {
    duration_minutes: Type.Optional(
      Type.Integer({
        description: 'Time in minutes tracked by the entry. Must be greater than 0',
        examples: [12],
      }),
    ),
    entered_on: Type.Optional(
      Type.String({
        format: 'date',
        description:
          '*Optional*. The day that this entry is logged on. Defaults to today if not specified',
        examples: ['2023-03-19'],
      }),
    ),
    attributable_to: Type.Optional(
      Type.String({
        description: '*Optional*. The gid of the project which the time is attributable to.',
        examples: ['987654'],
      }),
    ),
    assignee: Type.Optional(
      Type.String({
        description:
          "*Optional*. The gid of the user this entry's logged time is attributed to. Defaults to the current user; can only be set to another user if you're their time reviewer or an admin. Reviewer-submitter relationships require the Timesheets and Budgets add-on.",
        examples: ['12345'],
      }),
    ),
    billable_status: Type.Optional(
      Type.Union(
        [Type.Literal('billable'), Type.Literal('nonBillable'), Type.Literal('notApplicable')],
        {
          description:
            '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
          examples: ['billable'],
        },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: ['My description of work done on this entry'],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        examples: [['12345']],
      }),
    ),
  },
  { ref: 'CreateTimeTrackingEntryRequest' },
)

export type CreateTimeTrackingEntryRequest = Static<typeof CreateTimeTrackingEntryRequestSchema>

export const TimeTrackingCategoryCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['time_tracking_category'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the time tracking category.',
        examples: ['Development'],
      }),
    ),
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('red'),
          Type.Literal('orange'),
          Type.Literal('yellow-orange'),
          Type.Literal('yellow'),
          Type.Literal('yellow-green'),
          Type.Literal('green'),
          Type.Literal('blue-green'),
          Type.Literal('aqua'),
          Type.Literal('blue'),
          Type.Literal('indigo'),
          Type.Literal('purple'),
          Type.Literal('magenta'),
          Type.Literal('hot-pink'),
          Type.Literal('pink'),
          Type.Literal('cool-gray'),
        ],
        {
          description: 'The color associated with this category for display purposes.',
          examples: ['blue'],
        },
      ),
    ),
  },
  {
    ref: 'TimeTrackingCategoryCompact',
    description:
      "A *time tracking category* is a label that can be assigned to time tracking entries. Categories are workspace-scoped and allow users to classify logged time (e.g., 'Development', 'Meetings').",
  },
)

export type TimeTrackingCategoryCompact = Static<typeof TimeTrackingCategoryCompactSchema>

export const TimeTrackingEntryCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['time_tracking_entry'],
        readOnly: true,
      }),
    ),
    duration_minutes: Type.Optional(
      Type.Integer({ description: 'Time in minutes tracked by the entry.', examples: [12] }),
    ),
    entered_on: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The day that this entry is logged on.',
        examples: ['2015-03-14'],
      }),
    ),
    attributable_to: Type.Optional(
      Type.Intersect([
        ProjectCompactSchema,
        Type.Object(
          {},
          {
            description:
              "The attributable to project specifies which project's budget a time entry should be counted toward, if the task belongs to more than one project. If it only belongs to one project, it should be that project.",
          },
        ),
      ]),
    ),
    assignee: Type.Optional(
      Type.Intersect([
        UserCompactSchema,
        Type.Object({}, { description: "The user this entry's logged time is attributed to." }),
      ]),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserCompactSchema,
        Type.Object(
          {},
          { description: 'User that created a time tracking entry.', readOnly: true },
        ),
      ]),
    ),
    categories: Type.Optional(
      Type.Array(TimeTrackingCategoryCompactSchema, {
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_categories:read</code></p>\n\nThe categories linked to this time tracking entry.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TimeTrackingEntryCompact',
    description: 'A generic Asana Resource, containing a globally unique identifier.',
  },
)

export type TimeTrackingEntryCompact = Static<typeof TimeTrackingEntryCompactSchema>

export const TimeTrackingEntryBaseSchema = Type.Intersect(
  [
    TimeTrackingEntryCompactSchema,
    Type.Object({
      task: Type.Optional(TaskCompactSchema),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this resource was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      approval_status: Type.Optional(
        Type.Union(
          [
            Type.Literal('DRAFT'),
            Type.Literal('SUBMITTED'),
            Type.Literal('APPROVED'),
            Type.Literal('REJECTED'),
          ],
          {
            description: '*Optional*. The current approval status of the entry.',
            examples: ['DRAFT'],
            readOnly: true,
          },
        ),
      ),
      billable_status: Type.Optional(
        Type.Union(
          [Type.Literal('billable'), Type.Literal('nonBillable'), Type.Literal('notApplicable')],
          {
            description: '*Optional*. The current billable status of the entry.',
            examples: ['billable'],
            readOnly: true,
          },
        ),
      ),
      description: Type.Optional(
        Type.String({
          description: '*Optional*. The description of the entry.',
          examples: ['My description of work done on this entry'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'TimeTrackingEntryBase' },
)

export type TimeTrackingEntryBase = Static<typeof TimeTrackingEntryBaseSchema>

export const TimeTrackingCategoryResponseSchema = Type.Intersect(
  [
    TimeTrackingCategoryCompactSchema,
    Type.Object({
      is_archived: Type.Optional(
        Type.Boolean({
          description:
            'Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
          examples: [false],
        }),
      ),
    }),
  ],
  { ref: 'TimeTrackingCategoryResponse' },
)

export type TimeTrackingCategoryResponse = Static<typeof TimeTrackingCategoryResponseSchema>

export const TimeTrackingCategoryBaseRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: "The name of the time tracking category (e.g., 'Development', 'Meetings').",
        examples: ['Development'],
      }),
    ),
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('red'),
          Type.Literal('orange'),
          Type.Literal('yellow-orange'),
          Type.Literal('yellow'),
          Type.Literal('yellow-green'),
          Type.Literal('green'),
          Type.Literal('blue-green'),
          Type.Literal('aqua'),
          Type.Literal('blue'),
          Type.Literal('indigo'),
          Type.Literal('purple'),
          Type.Literal('magenta'),
          Type.Literal('hot-pink'),
          Type.Literal('pink'),
          Type.Literal('cool-gray'),
        ],
        {
          description: 'The color associated with this category for display purposes.',
          examples: ['blue'],
        },
      ),
    ),
  },
  { ref: 'TimeTrackingCategoryBaseRequest' },
)

export type TimeTrackingCategoryBaseRequest = Static<typeof TimeTrackingCategoryBaseRequestSchema>

export const TimeTrackingCategoryCreateRequestSchema = Type.Intersect(
  [
    TimeTrackingCategoryBaseRequestSchema,
    Type.Object({
      workspace: Type.String({
        description: 'Globally unique identifier for the workspace.',
        examples: ['12345'],
      }),
      name: Type.Unknown(),
    }),
  ],
  { ref: 'TimeTrackingCategoryCreateRequest' },
)

export type TimeTrackingCategoryCreateRequest = Static<
  typeof TimeTrackingCategoryCreateRequestSchema
>

export const TimeTrackingCategoryUpdateRequestSchema = Type.Intersect(
  [
    TimeTrackingCategoryBaseRequestSchema,
    Type.Object({
      is_archived: Type.Optional(
        Type.Boolean({
          description:
            '*Optional*. Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
          examples: [false],
        }),
      ),
    }),
  ],
  { ref: 'TimeTrackingCategoryUpdateRequest' },
)

export type TimeTrackingCategoryUpdateRequest = Static<
  typeof TimeTrackingCategoryUpdateRequestSchema
>

export const CreateTimesheetApprovalStatusRequestSchema = Type.Object(
  {
    user: Type.String({
      description: 'Globally unique identifier for the user whose timesheet this is.',
      examples: ['12345'],
    }),
    workspace: Type.String({
      description: 'Globally unique identifier for the workspace.',
      examples: ['12345'],
    }),
    start_date: Type.String({
      format: 'date',
      description: 'The start date of the timesheet week (must be a Monday or Sunday).',
      examples: ['2025-01-06'],
    }),
    end_date: Type.String({
      format: 'date',
      description:
        'The end date of the timesheet week (must be the following Sunday for Monday starts, or the following Saturday for Sunday starts).',
      examples: ['2025-01-12'],
    }),
  },
  {
    ref: 'CreateTimesheetApprovalStatusRequest',
    description: 'A request to create a timesheet approval status.',
  },
)

export type CreateTimesheetApprovalStatusRequest = Static<
  typeof CreateTimesheetApprovalStatusRequestSchema
>

export const UpdateTimesheetApprovalStatusRequestSchema = Type.Object(
  {
    approval_status: Type.Union(
      [
        Type.Literal('submitted'),
        Type.Literal('draft'),
        Type.Literal('approved'),
        Type.Literal('rejected'),
      ],
      {
        description:
          'The desired approval status to transition to. Valid transitions depend on the current status of the timesheet approval status.',
        examples: ['submitted'],
      },
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Optional message to include with the transition (e.g., reason for approval or rejection).',
        examples: ['Approved by manager'],
      }),
    ),
  },
  {
    ref: 'UpdateTimesheetApprovalStatusRequest',
    description: 'A request to update a timesheet approval status.',
  },
)

export type UpdateTimesheetApprovalStatusRequest = Static<
  typeof UpdateTimesheetApprovalStatusRequestSchema
>

export const TimesheetApprovalStatusCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['timesheet_approval_status'],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which this resource was created.',
        examples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    user: Type.Optional(UserCompactSchema),
    workspace: Type.Optional(WorkspaceCompactSchema),
    start_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The start date of the timesheet week.',
        examples: ['2025-01-06'],
        readOnly: true,
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The end date of the timesheet week.',
        examples: ['2025-01-12'],
        readOnly: true,
      }),
    ),
    approval_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('DRAFT'),
          Type.Literal('SUBMITTED'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
        ],
        {
          description: 'The current approval status of the timesheet.',
          examples: ['DRAFT'],
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'TimesheetApprovalStatusCompact',
    description:
      "A *timesheet approval status* object represents the approval status for a user's timesheet for a given week. It tracks whether the timesheet is in draft, submitted, approved, or rejected status.",
  },
)

export type TimesheetApprovalStatusCompact = Static<typeof TimesheetApprovalStatusCompactSchema>

export const TimesheetApprovalStatusResponseSchema = Type.Intersect(
  [
    TimesheetApprovalStatusCompactSchema,
    Type.Object(
      {},
      { description: 'A full *timesheet approval status* object with all available fields.' },
    ),
  ],
  { ref: 'TimesheetApprovalStatusResponse' },
)

export type TimesheetApprovalStatusResponse = Static<typeof TimesheetApprovalStatusResponseSchema>

export const AccessRequestTargetIdCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['project'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AccessRequestTargetIdCompact',
    description:
      'A *target id* object represents the target resource that the requester wants access to.',
  },
)

export type AccessRequestTargetIdCompact = Static<typeof AccessRequestTargetIdCompactSchema>

export const AccessRequestResponseSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['access_request'],
        readOnly: true,
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'The message included in the access request, if any.',
        examples: ['Please grant me access to this resource.'],
      }),
    ),
    approval_status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('approved'), Type.Literal('denied')], {
        description: 'The current approval status of the request.',
        examples: ['pending'],
      }),
    ),
    requester: Type.Optional(UserCompactSchema),
    target: Type.Optional(AccessRequestTargetIdCompactSchema),
  },
  {
    ref: 'AccessRequestResponse',
    description:
      "A *access request* object represents a request to access a shareable resource within Asana. It includes the requester's information, approval status, and target resource details.",
  },
)

export type AccessRequestResponse = Static<typeof AccessRequestResponseSchema>

export const AccessRequestCreateRequestSchema = Type.Object(
  {
    target: Type.String({
      description:
        'The access requestable object that the user is requesting access to. This is the gid of the target. Supports projects and portfolios.',
      examples: ['12345'],
    }),
    message: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The optional message to include with the access request. This can be used to provide context or additional information about the request.',
          examples: ["I'm looking to request access to this item."],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AccessRequestCreateRequest',
    description: 'A request to create shareable access for a user.',
  },
)

export type AccessRequestCreateRequest = Static<typeof AccessRequestCreateRequestSchema>

export const AccessRequestApproveRequestSchema = Type.Object(
  {
    access_request_gid: Type.Optional(
      Type.String({
        description: 'The ID of the access request that the user is approving.',
        examples: ['12345'],
      }),
    ),
  },
  { ref: 'AccessRequestApproveRequest', description: 'A request to approve access for a user.' },
)

export type AccessRequestApproveRequest = Static<typeof AccessRequestApproveRequestSchema>

export const AccessRequestRejectRequestSchema = Type.Object(
  {
    access_request_gid: Type.Optional(
      Type.String({
        description: 'The ID of the access request that the user is rejecting.',
        examples: ['12345'],
      }),
    ),
  },
  { ref: 'AccessRequestRejectRequest', description: 'A request to reject access for a user.' },
)

export type AccessRequestRejectRequest = Static<typeof AccessRequestRejectRequestSchema>

export const ReactionCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({ description: 'The ID of the reaction object.', examples: ['12345'] }),
    ),
    emoji: Type.Optional(
      Type.String({ description: 'The emoji string used in the reaction.', examples: ['👍'] }),
    ),
    user: Type.Optional(UserCompactSchema),
  },
  { ref: 'ReactionCompact', description: 'An emoji reaction on an object.' },
)

export type ReactionCompact = Static<typeof ReactionCompactSchema>

export const RbacRoleCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['role'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the role.', examples: ['Developer'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the role.',
        examples: ['This role has exclusive access to create app and PAT tokens.'],
      }),
    ),
    is_standard_role: Type.Optional(
      Type.Boolean({
        description: 'Whether the role is a standard role or a custom role. Defaults to `false`.',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'RbacRoleCompact',
    description:
      'A *role* represents a group of permissions that can be assigned to a user or team.',
  },
)

export type RbacRoleCompact = Static<typeof RbacRoleCompactSchema>

export const RbacRoleBaseSchema = Type.Intersect(
  [
    RbacRoleCompactSchema,
    Type.Object({
      creation_time: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this role was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which this role was last modified.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      base_role_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('guest'),
            Type.Literal('member'),
            Type.Literal('admin'),
            Type.Literal('super_admin'),
            Type.Literal('csm'),
          ],
          { description: 'The base role type of the role.' },
        ),
      ),
      permissions: Type.Optional(
        Type.Object(
          {
            create_app_authorization: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can create app authorizations',
                examples: [true],
              }),
            ),
            create_pat_authorization: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can create PAT authorizations',
                examples: [true],
              }),
            ),
            share_goal_with_domain: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can create company-wide goals',
                examples: [true],
              }),
            ),
            share_portfolios_with_org: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can create portfolios that are shared with the organization and share existing portfolios to the organization',
                examples: [true],
              }),
            ),
            assign_roles: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can assign guest, member, and admin roles to other users',
                examples: [true],
              }),
            ),
            manage_roles: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can create, edit, and delete roles',
                examples: [true],
              }),
            ),
            export_project_data: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can export project data',
                examples: [true],
              }),
            ),
            task_deletion_policy: Type.Optional(
              Type.Union([Type.Literal('all'), Type.Literal('owned'), Type.Literal('none')], {
                description: 'Determines what tasks users with this role are allowed to delete',
                examples: ['all'],
              }),
            ),
            download_mobile_attachments: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can download attachments from mobile app',
                examples: [true],
              }),
            ),
            import_data: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can import data into the domain',
                examples: [true],
              }),
            ),
            create_global_custom_fields: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can create global custom fields',
                examples: [true],
              }),
            ),
            upload_attachments: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can upload attachments',
                examples: [true],
              }),
            ),
            create_team: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can create teams',
                examples: [true],
              }),
            ),
            allowed_guest_invites: Type.Optional(
              Type.Union([Type.Literal('all'), Type.Literal('none')], {
                description:
                  'Controls what type of email users with this role are allowed to invite',
                examples: ['all'],
              }),
            ),
            create_and_edit_ai_automations: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can create and edit AI automations',
                examples: [true],
              }),
            ),
            proactive_ai: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can use proactive AI features',
                examples: [true],
              }),
            ),
            standard_ai: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can use standard AI features',
                examples: [true],
              }),
            ),
            create_and_edit_ai_teammates: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can create and edit AI teammates',
                examples: [true],
              }),
            ),
            share_teams_with_org: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can share teams with the organization',
                examples: [true],
              }),
            ),
            create_goal: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can create goals',
                examples: [true],
              }),
            ),
            create_project: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can create projects',
                examples: [true],
              }),
            ),
            create_read_only_link: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can create read-only links',
                examples: [true],
              }),
            ),
            create_portfolio: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can create portfolios',
                examples: [true],
              }),
            ),
            view_public_teams: Type.Optional(
              Type.Boolean({
                description: 'Controls whether users with this role can view public teams',
                examples: [true],
              }),
            ),
            view_shared_with_org_projects: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can view projects shared with the organization',
                examples: [true],
              }),
            ),
            view_shared_with_org_tasks: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can view tasks shared with the organization',
                examples: [true],
              }),
            ),
            view_shared_with_org_portfolios: Type.Optional(
              Type.Boolean({
                description:
                  'Controls whether users with this role can view portfolios shared with the organization',
                examples: [true],
              }),
            ),
          },
          { description: 'The permissions of the role.' },
        ),
      ),
    }),
  ],
  { ref: 'RbacRoleBase' },
)

export type RbacRoleBase = Static<typeof RbacRoleBaseSchema>

export const RbacRoleResponseSchema = Type.Intersect(
  [
    RbacRoleBaseSchema,
    Type.Object({
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            {
              description:
                '*Create-only*. The workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
              readOnly: true,
            },
          ),
        ]),
      ),
    }),
  ],
  { ref: 'RbacRoleResponse' },
)

export type RbacRoleResponse = Static<typeof RbacRoleResponseSchema>

export const RbacRoleRequestSchema = Type.Intersect(
  [
    RbacRoleBaseSchema,
    Type.Object({
      base_role_type: Type.Union(
        [Type.Literal('guest'), Type.Literal('member'), Type.Literal('admin')],
        { description: 'The base role type of the role.' },
      ),
      workspace: Type.String({
        description:
          '*Create-only*. The GID of the workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
        examples: ['12345'],
      }),
      name: Type.Unknown(),
      description: Type.Unknown(),
    }),
  ],
  { ref: 'RbacRoleRequest' },
)

export type RbacRoleRequest = Static<typeof RbacRoleRequestSchema>

export const RbacRoleUpdateRequestSchema = RbacRoleBaseSchema

export type RbacRoleUpdateRequest = Static<typeof RbacRoleUpdateRequestSchema>

export const AiStudioRunCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['ai_studio_run'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AiStudioRunCompact',
    description:
      'A single AI Studio run (rule execution), representing the credits consumed by one execution of an AI Studio rule.',
  },
)

export type AiStudioRunCompact = Static<typeof AiStudioRunCompactSchema>

export const AiStudioRunResponseSchema = Type.Intersect(
  [
    AiStudioRunCompactSchema,
    Type.Object(
      {
        rule: Type.Optional(
          Type.Union([
            Type.Object(
              {
                gid: Type.Optional(Type.String({ examples: ['1208111111111111'], readOnly: true })),
                resource_type: Type.Optional(Type.String({ examples: ['rule'], readOnly: true })),
                name: Type.Optional(
                  Type.String({ examples: ['Auto-summarize incoming requests'], readOnly: true }),
                ),
              },
              {
                description:
                  'The rule (AutomationStep) that ran, as a compact reference. Non-null for both standalone rules and multi-step automation steps as long as the step still exists. `null` if the step was deleted after the run. The Rules API is not yet public, so this is not dereferenceable today, but the shape is forward-compatible (consumers can key off `rule.gid`).',
                readOnly: true,
              },
            ),
            Type.Null(),
          ]),
        ),
        automation: Type.Optional(
          Type.Union([
            Type.Object(
              {
                gid: Type.Optional(Type.String({ examples: ['1208222222222222'], readOnly: true })),
                resource_type: Type.Optional(
                  Type.String({ examples: ['automation'], readOnly: true }),
                ),
                name: Type.Optional(
                  Type.String({ examples: ['Intake triage automation'], readOnly: true }),
                ),
              },
              {
                description:
                  'The multi-step automation (AutomationWorkflow) the step belonged to when it ran. `null` for standalone rules. Non-null for workflow steps regardless of whether the step itself was later deleted. Each step of a multi-step automation run is returned as its own row with the same `automation`, so group by `automation.gid` to reconstruct per-automation usage. Not dereferenceable yet (no public Automations API).',
                readOnly: true,
              },
            ),
            Type.Null(),
          ]),
        ),
        rule_owner: Type.Optional(
          Type.Intersect([
            UserCompactSchema,
            Type.Object(
              {
                email: Type.Optional(
                  Type.String({ examples: ['owner@example.com'], readOnly: true }),
                ),
              },
              { description: 'The user who owns the rule.', readOnly: true },
            ),
          ]),
        ),
        triggered_by: Type.Optional(
          Type.Intersect([
            UserCompactSchema,
            Type.Object(
              {
                email: Type.Optional(
                  Type.String({ examples: ['runner@example.com'], readOnly: true }),
                ),
              },
              {
                description:
                  'The user the run executed as, and to whom the credits are attributed. Usually the same as `rule_owner`, but can differ for chained or AI-teammate-triggered runs.',
                readOnly: true,
              },
            ),
          ]),
        ),
        triggering_container: Type.Optional(
          Type.Union([
            Type.Object(
              {
                gid: Type.Optional(Type.String({ examples: ['1206000000000001'], readOnly: true })),
                resource_type: Type.Optional(
                  Type.Union([Type.Literal('project'), Type.Literal('portfolio')], {
                    examples: ['project'],
                    readOnly: true,
                  }),
                ),
              },
              {
                description:
                  'The object the rule lives in (its container) — a project or portfolio — as a compact reference. `null` if the container is unavailable.',
                readOnly: true,
              },
            ),
            Type.Null(),
          ]),
        ),
        division: Type.Optional(
          Type.Union([
            Type.Object(
              {
                gid: Type.Optional(Type.String({ examples: ['1205000000000003'], readOnly: true })),
                resource_type: Type.Optional(
                  Type.String({ examples: ['division'], readOnly: true }),
                ),
                name: Type.Optional(Type.String({ examples: ['Engineering'], readOnly: true })),
              },
              {
                description:
                  "The division the actor belonged to at the time of the run, as a compact reference. `null` when division metering is not enabled for the domain. Not dereferenceable yet (no public Division API); `name` reflects the division's current state.",
                readOnly: true,
              },
            ),
            Type.Null(),
          ]),
        ),
        run_started_at: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'When the run was triggered.',
              examples: ['2026-05-01T14:03:12.000Z'],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        run_completed_at: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                "When the run finished. `null` for runs that did not complete (e.g. cancelled). Runs still in progress don't appear in this endpoint (a usage record exists only once a run is metered), so this is non-null for every success/failed run.",
              examples: ['2026-05-01T14:03:15.220Z'],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('success'), Type.Literal('failed'), Type.Literal('cancelled')], {
            description: 'The outcome of the run.',
            readOnly: true,
          }),
        ),
        model: Type.Optional(
          Type.String({
            description: 'The LLM model used for the run.',
            examples: ['claude-sonnet-4-6'],
            readOnly: true,
          }),
        ),
        credits_used: Type.Optional(
          Type.Number({
            description: 'The number of credits consumed by the run.',
            examples: [12],
            readOnly: true,
          }),
        ),
        credit_source: Type.Optional(
          Type.Union([Type.Literal('paid'), Type.Literal('free')], {
            description: 'Whether the credits were drawn from a paid or free balance.',
            readOnly: true,
          }),
        ),
      },
      {
        description:
          'A single AI Studio run (rule execution). The `gid` is stable and serves as the de-duplication key for incremental loads.',
      },
    ),
  ],
  { ref: 'AiStudioRunResponse' },
)

export type AiStudioRunResponse = Static<typeof AiStudioRunResponseSchema>

export const AiStudioSeatCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['ai_studio_seat'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AiStudioSeatCompact',
    description:
      "A single AI Studio seat allocation, representing one user's access to AI Studio in the workspace.",
  },
)

export type AiStudioSeatCompact = Static<typeof AiStudioSeatCompactSchema>

export const AiStudioSeatResponseSchema = Type.Intersect(
  [
    AiStudioSeatCompactSchema,
    Type.Object(
      {
        user: Type.Optional(
          Type.Intersect([
            UserCompactSchema,
            Type.Object(
              {
                email: Type.Optional(
                  Type.String({ examples: ['user@example.com'], readOnly: true }),
                ),
              },
              { description: 'The user who holds the seat.', readOnly: true },
            ),
          ]),
        ),
        license: Type.Optional(
          Type.Union(
            [
              Type.Literal('ai_studio_plus'),
              Type.Literal('ai_studio_pro'),
              Type.Literal('ai_studio_max'),
            ],
            {
              description:
                "The user's effective AI Studio license tier. `/seats` returns only paid seats, so the free tier is not included.",
              readOnly: true,
            },
          ),
        ),
        state: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('revoked'), Type.Literal('expired')], {
            description: 'The state of the seat.',
            readOnly: true,
          }),
        ),
        assigned_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'When the seat was granted/assigned.',
            examples: ['2026-03-01T00:00:00.000Z'],
            readOnly: true,
          }),
        ),
        revoked_at: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'When the seat was revoked or expired. `null` for active seats.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        assigned_by: Type.Optional(
          Type.Intersect([
            UserCompactSchema,
            Type.Union([
              Type.Object(
                {},
                {
                  description:
                    'The user who assigned the seat. `null` when assigned by the system.',
                  readOnly: true,
                },
              ),
              Type.Null(),
            ]),
          ]),
        ),
      },
      { description: 'A single AI Studio seat allocation (current snapshot).' },
    ),
  ],
  { ref: 'AiStudioSeatResponse' },
)

export type AiStudioSeatResponse = Static<typeof AiStudioSeatResponseSchema>

export const CommandCodingAgentSessionCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_coding_agent_session'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('launching'),
          Type.Literal('active'),
          Type.Literal('completed'),
          Type.Literal('failed'),
        ],
        { description: 'The status of the session.', examples: ['active'] },
      ),
    ),
  },
  {
    ref: 'CommandCodingAgentSessionCompact',
    description:
      'A *coding agent session* is a run of a coding agent on a Command ticket or to-do.',
  },
)

export type CommandCodingAgentSessionCompact = Static<typeof CommandCodingAgentSessionCompactSchema>

export const CommandCodeChangeSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_code_change'],
        readOnly: true,
      }),
    ),
    provider: Type.Optional(
      Type.Union([Type.Literal('github'), Type.Literal('gitlab')], {
        description:
          'The code hosting integration the code change comes from. New integrations add values, so accept unknown ones.',
        examples: ['github'],
        readOnly: true,
      }),
    ),
    number: Type.Optional(
      Type.Integer({
        description: 'The number of the code change in its repository.',
        examples: [42],
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the code change.',
        examples: ['Add code_changes to the ticket object'],
        readOnly: true,
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A link to the code change on the code hosting site.',
        examples: ['https://github.com/octo-org/octo-repo/pull/42'],
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('open'),
            Type.Literal('queued'),
            Type.Literal('merged'),
            Type.Literal('closed'),
          ],
          { description: 'The state of the code change.', examples: ['open'], readOnly: true },
        ),
        Type.Null(),
      ]),
    ),
    repository: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The name of the repository.', examples: ['octo-repo'] }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'A link to the repository.',
              examples: ['https://github.com/octo-org/octo-repo'],
            }),
          ),
        },
        { description: 'The repository the code change belongs to.', readOnly: true },
      ),
    ),
    author: Type.Optional(
      Type.Union([
        Type.Object(
          {
            username: Type.Optional(
              Type.String({
                description: "The author's username on the code hosting site.",
                examples: ['octocat'],
              }),
            ),
          },
          {
            description: "The account that opened the code change, or `null` when it isn't known.",
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    coding_agent_session: Type.Optional(
      Type.Intersect([
        CommandCodingAgentSessionCompactSchema,
        Type.Union([
          Type.Object(
            {},
            {
              description:
                'The coding agent session that opened the code change, or `null` when no coding agent session opened it.',
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ]),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which the code change was opened on the code hosting site.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    merged_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The time at which the code change was merged, or `null` if it isn't merged.",
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CommandCodeChange',
    description:
      'A *code change* is a pull request or merge request linked to a Command ticket by a code hosting integration.',
  },
)

export type CommandCodeChange = Static<typeof CommandCodeChangeSchema>

export const CommandCodingAgentCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_coding_agent'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The display name of the coding agent.', examples: ['Cursor'] }),
    ),
  },
  {
    ref: 'CommandCodingAgentCompact',
    description:
      'A *coding agent* is a third-party agent, such as Cursor, that can work on Command tickets and to-dos.',
  },
)

export type CommandCodingAgentCompact = Static<typeof CommandCodingAgentCompactSchema>

export const CommandCodingAgentResponseSchema = Type.Intersect(
  [
    CommandCodingAgentCompactSchema,
    Type.Object({
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            { description: 'The workspace the coding agent is set up in.', readOnly: true },
          ),
        ]),
      ),
    }),
  ],
  { ref: 'CommandCodingAgentResponse' },
)

export type CommandCodingAgentResponse = Static<typeof CommandCodingAgentResponseSchema>

export const CommandTicketCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_ticket'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the ticket.',
        examples: ['Add the to-do endpoints'],
      }),
    ),
    short_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Human-readable ID made of the teamspace's ticket prefix and a number. `null` when the ticket has no teamspace.",
          examples: ['CODE-42'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CommandTicketCompact',
    description: 'A *ticket* is a piece of work in a Command teamspace, a release, or both.',
  },
)

export type CommandTicketCompact = Static<typeof CommandTicketCompactSchema>

export const CommandTodoCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_todo'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the to-do.', examples: ['Write the tests'] }),
    ),
  },
  { ref: 'CommandTodoCompact', description: 'A *to-do* is a checklist item on a Command ticket.' },
)

export type CommandTodoCompact = Static<typeof CommandTodoCompactSchema>

export const CommandCodingAgentSessionResponseSchema = Type.Intersect(
  [
    CommandCodingAgentSessionCompactSchema,
    Type.Object({
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object({}, { description: 'The workspace the session runs in.', readOnly: true }),
        ]),
      ),
      coding_agent: Type.Optional(
        Type.Intersect([
          CommandCodingAgentCompactSchema,
          Type.Object({}, { description: 'The coding agent running the session.', readOnly: true }),
        ]),
      ),
      target: Type.Optional(
        Type.Union([CommandTicketCompactSchema, CommandTodoCompactSchema], {
          description: 'The ticket or to-do the session works on.',
          readOnly: true,
        }),
      ),
      fail_reason: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('missing_api_key'),
              Type.Literal('missing_teamspace'),
              Type.Literal('missing_settings'),
              Type.Literal('provider_error'),
            ],
            {
              description: 'Why the session failed. `null` unless `status` is `failed`.',
              examples: ['missing_settings'],
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ),
      external_url: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "A link to the session in the coding agent's own app, once the agent has started it.",
            examples: ['https://cursor.com/agents/bc-123'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Union([
            Type.Object({}, { description: 'The user who started the session.', readOnly: true }),
            Type.Null(),
          ]),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the session was started.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'CommandCodingAgentSessionResponse' },
)

export type CommandCodingAgentSessionResponse = Static<
  typeof CommandCodingAgentSessionResponseSchema
>

export const CommandCodingAgentSessionCreateRequestSchema = Type.Object(
  {
    target: Type.String({
      description: 'The gid of the ticket or to-do to start the session on.',
      examples: ['12345'],
    }),
    coding_agent: Type.String({
      description:
        "The gid of the coding agent to run the session. It must be set up in the target's workspace.",
      examples: ['12345'],
    }),
    repository_urls: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        description:
          "The URLs of the repositories the coding agent works in. Each must be a repository the user's coding agent connection can access. Coding agents that work in a single repository accept at most one URL. Defaults to the repositories set for the target's teamspace and the user.",
        examples: [['https://github.com/acme/frontend']],
      }),
    ),
  },
  { ref: 'CommandCodingAgentSessionCreateRequest' },
)

export type CommandCodingAgentSessionCreateRequest = Static<
  typeof CommandCodingAgentSessionCreateRequestSchema
>

export const CommandLabelCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_label'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the label.', examples: ['Bug bash'] }),
    ),
    color: Type.Optional(
      Type.String({
        description: 'The color of the label. Defaults to `none`.',
        examples: ['blue'],
      }),
    ),
  },
  {
    ref: 'CommandLabelCompact',
    description: 'A *label* categorizes Command tickets. Each teamspace has its own labels.',
  },
)

export type CommandLabelCompact = Static<typeof CommandLabelCompactSchema>

export const CommandLabelCreateRequestSchema = Type.Object(
  {
    teamspace: Type.String({
      description: 'The gid of the teamspace to add the label to.',
      examples: ['67890'],
    }),
    name: Type.String({
      description: 'The name of the label. Leading and trailing spaces are removed.',
      examples: ['Bug bash'],
    }),
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('red'),
          Type.Literal('orange'),
          Type.Literal('yellow-orange'),
          Type.Literal('yellow'),
          Type.Literal('yellow-green'),
          Type.Literal('green'),
          Type.Literal('blue-green'),
          Type.Literal('aqua'),
          Type.Literal('blue'),
          Type.Literal('indigo'),
          Type.Literal('purple'),
          Type.Literal('magenta'),
          Type.Literal('hot-pink'),
          Type.Literal('pink'),
          Type.Literal('cool-gray'),
        ],
        { description: 'The color of the label. Defaults to `none`.', examples: ['blue'] },
      ),
    ),
  },
  { ref: 'CommandLabelCreateRequest' },
)

export type CommandLabelCreateRequest = Static<typeof CommandLabelCreateRequestSchema>

export const CommandReleaseCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_release'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the release.', examples: ['Command API v1'] }),
    ),
  },
  {
    ref: 'CommandReleaseCompact',
    description: 'A *release* groups Command tickets that ship together.',
  },
)

export type CommandReleaseCompact = Static<typeof CommandReleaseCompactSchema>

export const CommandTeamspaceCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_teamspace'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the teamspace.', examples: ['Platform'] }),
    ),
    is_archived: Type.Optional(
      Type.Boolean({
        description: '*Read-only*. True if the teamspace is archived, false if not.',
        examples: [false],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CommandTeamspaceCompact',
    description: 'A *teamspace* is where a software team plans and tracks its work in Command.',
  },
)

export type CommandTeamspaceCompact = Static<typeof CommandTeamspaceCompactSchema>

export const CommandReleaseResponseSchema = Type.Intersect(
  [
    CommandReleaseCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: "The release's description as plain text.",
          examples: ['Everything that ships with the first Command API.'],
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description:
            "The release's description with formatting as HTML. See [rich text](/docs/rich-text).",
          examples: ['<body>Everything that ships with the first Command API.</body>'],
        }),
      ),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object({}, { description: 'The workspace the release belongs to.', readOnly: true }),
        ]),
      ),
      owner: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Union([Type.Object({}, { description: 'The release owner.' }), Type.Null()]),
        ]),
      ),
      start_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description: 'The day work on the release starts.',
            examples: ['2026-11-02'],
          }),
          Type.Null(),
        ]),
      ),
      due_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description: 'The day the release is due.',
            examples: ['2026-12-14'],
          }),
          Type.Null(),
        ]),
      ),
      is_completed: Type.Optional(
        Type.Boolean({ description: 'Whether the release is complete.', examples: [false] }),
      ),
      completed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              "The time at which the release was completed, or `null` if it isn't completed.",
            examples: ['2012-02-22T02:06:58.147Z'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      status: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('on_track'),
              Type.Literal('at_risk'),
              Type.Literal('off_track'),
              Type.Literal('on_hold'),
              Type.Literal('not_started'),
              Type.Literal('complete'),
              Type.Literal('dropped'),
            ],
            {
              description:
                "The release's status, or `null` if it has none. Where release status is set by users, this is the status of the latest status update. Otherwise Command derives it from the forecast.",
              examples: ['on_track'],
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ),
      forecast: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              "The day Command forecasts work on the release to complete, or `null` if the release is complete or Command can't forecast it yet.",
            examples: ['2026-12-10'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      teamspaces: Type.Optional(
        Type.Array(CommandTeamspaceCompactSchema, {
          description: 'The teamspaces the release is linked to.',
          readOnly: true,
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the release was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the release was last changed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the release in Command.',
          examples: ['https://app.asana.com/1/12345/dev/release/987654'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'CommandReleaseResponse' },
)

export type CommandReleaseResponse = Static<typeof CommandReleaseResponseSchema>

export const CommandReleaseCreateRequestSchema = Type.Object(
  {
    workspace: Type.String({
      description: 'The gid of the workspace to create the release in.',
      examples: ['12345'],
    }),
    name: Type.String({ description: 'The name of the release.', examples: ['Command API v1'] }),
    description: Type.Optional(
      Type.String({
        description:
          "The release's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Everything that ships with the first Command API.'],
      }),
    ),
    html_description: Type.Optional(
      Type.String({
        description:
          "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Everything that ships with the first Command API.</body>'],
      }),
    ),
    owner: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The release owner. This can either be the string "me", an email, or the gid of a user. Defaults to the user who creates the release. `null` creates the release without an owner.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    start_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day work on the release starts. Needs a `due_on` and can't be after it.",
          examples: ['2026-11-02'],
        }),
        Type.Null(),
      ]),
    ),
    due_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The day the release is due.',
          examples: ['2026-12-14'],
        }),
        Type.Null(),
      ]),
    ),
    teamspaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The gids of the teamspaces to link the release to. The user needs admin access to each one.',
        examples: [['67890']],
      }),
    ),
  },
  { ref: 'CommandReleaseCreateRequest' },
)

export type CommandReleaseCreateRequest = Static<typeof CommandReleaseCreateRequestSchema>

export const CommandReleaseUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the release.', examples: ['Command API v1'] }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The release's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Everything that ships with the first Command API.'],
      }),
    ),
    html_description: Type.Optional(
      Type.String({
        description:
          "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Everything that ships with the first Command API.</body>'],
      }),
    ),
    owner: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The release owner. This can either be the string "me", an email, or the gid of a user. `null` clears the owner.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    start_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "The day work on the release starts. Needs a `due_on` and can't be after it. `null` clears it.",
          examples: ['2026-11-02'],
        }),
        Type.Null(),
      ]),
    ),
    due_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The day the release is due. `null` clears it.',
          examples: ['2026-12-14'],
        }),
        Type.Null(),
      ]),
    ),
    is_completed: Type.Optional(
      Type.Boolean({
        description: '`true` completes the release, `false` reopens it.',
        examples: [true],
      }),
    ),
  },
  { ref: 'CommandReleaseUpdateRequest' },
)

export type CommandReleaseUpdateRequest = Static<typeof CommandReleaseUpdateRequestSchema>

export const CommandReleaseTicketsRequestSchema = Type.Object(
  {
    tickets: Type.Array(Type.String(), {
      description: 'The gids of the tickets.',
      examples: [['12345', '67890']],
    }),
  },
  { ref: 'CommandReleaseTicketsRequest' },
)

export type CommandReleaseTicketsRequest = Static<typeof CommandReleaseTicketsRequestSchema>

export const CommandReleaseTeamspacesRequestSchema = Type.Object(
  {
    teamspaces: Type.Array(Type.String(), {
      description: 'The gids of the teamspaces. The user needs edit access to each one.',
      examples: [['12345', '67890']],
    }),
  },
  { ref: 'CommandReleaseTeamspacesRequest' },
)

export type CommandReleaseTeamspacesRequest = Static<typeof CommandReleaseTeamspacesRequestSchema>

export const CommandWorkStageCompactSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource, as a string.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The base type of this resource.',
        examples: ['command_work_stage'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the work stage.', examples: ['In review'] }),
    ),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('unplanned'),
          Type.Literal('not_started'),
          Type.Literal('in_progress'),
          Type.Literal('completed'),
          Type.Literal('canceled'),
        ],
        { description: 'The category of the work stage.', examples: ['in_progress'] },
      ),
    ),
  },
  {
    ref: 'CommandWorkStageCompact',
    description:
      "A *work stage* is a step of a Command teamspace's workflow, such as In progress or In review.",
  },
)

export type CommandWorkStageCompact = Static<typeof CommandWorkStageCompactSchema>

export const CommandTeamspaceResponseSchema = Type.Intersect(
  [
    CommandTeamspaceCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: "The teamspace's description as plain text.",
          examples: ['Everything the platform team is working on.'],
          readOnly: true,
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description:
            "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text).",
          examples: ['<body>Everything the platform team is working on.</body>'],
          readOnly: true,
        }),
      ),
      ticket_prefix: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The prefix of the ticket IDs in this teamspace: `CODE` gives `CODE-42`.',
            examples: ['CODE'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            { description: 'The workspace the teamspace belongs to.', readOnly: true },
          ),
        ]),
      ),
      owner: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Union([
            Type.Object({}, { description: 'The teamspace owner.', readOnly: true }),
            Type.Null(),
          ]),
        ]),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the teamspace was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the teamspace was last changed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the teamspace in Command.',
          examples: ['https://app.asana.com/1/12345/dev/space/67890'],
          readOnly: true,
        }),
      ),
      cycle_length_weeks: Type.Optional(
        Type.Integer({
          description: 'The length of each cycle in weeks.',
          examples: [2],
          readOnly: true,
        }),
      ),
      cycle_start_on: Type.Optional(
        Type.String({
          format: 'date',
          description: 'The start date of one cycle. All other cycles line up with it.',
          examples: ['2026-11-02'],
          readOnly: true,
        }),
      ),
      current_cycle: Type.Optional(
        Type.Object(
          {
            start_on: Type.Optional(
              Type.String({
                format: 'date',
                description: "The cycle's first day.",
                examples: ['2026-11-02'],
              }),
            ),
            end_on: Type.Optional(
              Type.String({
                format: 'date',
                description: "The cycle's last day.",
                examples: ['2026-11-15'],
              }),
            ),
          },
          { description: 'The cycle that includes today (UTC).', readOnly: true },
        ),
      ),
      work_stages: Type.Optional(
        Type.Array(CommandWorkStageCompactSchema, {
          description:
            "[Opt In](/docs/inputoutput-options). The teamspace's work stages. Use their gids to set a ticket's work stage.",
          readOnly: true,
        }),
      ),
      labels: Type.Optional(
        Type.Array(CommandLabelCompactSchema, {
          description:
            "[Opt In](/docs/inputoutput-options). The teamspace's labels that aren't archived. Use their gids to label the teamspace's tickets.",
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'CommandTeamspaceResponse' },
)

export type CommandTeamspaceResponse = Static<typeof CommandTeamspaceResponseSchema>

export const CommandTeamspaceCreateRequestSchema = Type.Object(
  {
    workspace: Type.String({
      description: 'The gid of the workspace to create the teamspace in.',
      examples: ['12345'],
    }),
    name: Type.String({
      description: 'The name of the teamspace, 1 to 200 characters.',
      examples: ['Platform'],
    }),
    description: Type.Optional(
      Type.String({
        description:
          "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Everything the platform team is working on.'],
      }),
    ),
    html_description: Type.Optional(
      Type.String({
        description:
          "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Everything the platform team is working on.</body>'],
      }),
    ),
    ticket_prefix: Type.Optional(
      Type.String({
        description:
          "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Defaults to a prefix derived from `name`.",
        examples: ['CODE'],
      }),
    ),
    cycle_length_weeks: Type.Optional(
      Type.Integer({
        description: 'The length of each cycle in weeks, 1 to 12. Defaults to 1.',
        examples: [2],
      }),
    ),
    cycle_start_on: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The start date of one cycle; all other cycles line up with it. Defaults to the Monday of the current week (UTC). No earlier than today minus (7 x `cycle_length_weeks` - 1) days.',
        examples: ['2026-11-02'],
      }),
    ),
  },
  { ref: 'CommandTeamspaceCreateRequest' },
)

export type CommandTeamspaceCreateRequest = Static<typeof CommandTeamspaceCreateRequestSchema>

export const CommandTeamspaceUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the teamspace, 1 to 200 characters.',
        examples: ['Platform'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Everything the platform team is working on.'],
      }),
    ),
    html_description: Type.Optional(
      Type.String({
        description:
          "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Everything the platform team is working on.</body>'],
      }),
    ),
    ticket_prefix: Type.Optional(
      Type.String({
        description:
          "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Changing it changes the prefix of every existing ticket ID in the teamspace; the numbers stay the same.",
        examples: ['CODE'],
      }),
    ),
    cycle_length_weeks: Type.Optional(
      Type.Integer({
        description:
          'The length of each cycle in weeks, 1 to 12. When only `cycle_length_weeks` changes, the current start date is kept and, if the cycle it starts no longer includes today, moved forward by whole cycles.',
        examples: [2],
      }),
    ),
    cycle_start_on: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The start date of one cycle; all other cycles line up with it. No earlier than today minus (7 x `cycle_length_weeks` - 1) days, so the cycle it starts includes today or begins later.',
        examples: ['2026-11-02'],
      }),
    ),
  },
  { ref: 'CommandTeamspaceUpdateRequest' },
)

export type CommandTeamspaceUpdateRequest = Static<typeof CommandTeamspaceUpdateRequestSchema>

export const CommandTicketResponseSchema = Type.Intersect(
  [
    CommandTicketCompactSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          description: "The ticket's description as plain text.",
          examples: ['Return the full ticket object.'],
          readOnly: true,
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description:
            "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text).",
          examples: ['<body>Return the full ticket object.</body>'],
          readOnly: true,
        }),
      ),
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            {
              description:
                'The workspace the ticket belongs to, which is the workspace of its teamspace and releases.',
              readOnly: true,
            },
          ),
        ]),
      ),
      teamspace: Type.Optional(
        Type.Intersect([
          CommandTeamspaceCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'The teamspace the ticket belongs to. `null` when the ticket is only in releases.',
                readOnly: true,
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      type: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('feature'), Type.Literal('bug'), Type.Literal('chore')], {
            description: "The ticket's type.",
            examples: ['feature'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      size: Type.Optional(
        Type.Union([
          Type.Union(
            [Type.Literal('s'), Type.Literal('m'), Type.Literal('l'), Type.Literal('xl')],
            {
              description:
                "[Opt In](/docs/inputoutput-options). The ticket's size, or `null` when the ticket has no size.",
              examples: ['m'],
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
      ),
      work_stage: Type.Optional(
        Type.Intersect([
          CommandWorkStageCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  "The ticket's work stage, one of its teamspace's work stages. `null` when the ticket has no teamspace.",
                readOnly: true,
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      is_completed: Type.Optional(
        Type.Boolean({
          description:
            "`true` when the ticket's work stage is in the completed or canceled category.",
          examples: [false],
          readOnly: true,
        }),
      ),
      completed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              "The time at which the ticket was completed, or `null` if it isn't completed.",
            examples: ['2012-02-22T02:06:58.147Z'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      assignee: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Union([
            Type.Object({}, { description: 'The user the ticket is assigned to.', readOnly: true }),
            Type.Null(),
          ]),
        ]),
      ),
      labels: Type.Optional(
        Type.Array(CommandLabelCompactSchema, {
          description:
            "[Opt In](/docs/inputoutput-options). The ticket's labels, from its teamspace's labels. Empty for a ticket without a teamspace. Set them on create with `labels` in the request body, and change them later with `/labels/add` and `/labels/remove`.",
          readOnly: true,
        }),
      ),
      releases: Type.Optional(
        Type.Array(CommandReleaseCompactSchema, {
          description: 'The releases the ticket belongs to.',
          readOnly: true,
        }),
      ),
      dependencies: Type.Optional(
        Type.Array(
          Type.Union([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]),
          {
            description:
              '[Opt In](/docs/inputoutput-options). What this ticket waits on: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependencies` and `/tasks/{task_gid}/removeDependencies`.',
            readOnly: true,
          },
        ),
      ),
      dependents: Type.Optional(
        Type.Array(
          Type.Union([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]),
          {
            description:
              '[Opt In](/docs/inputoutput-options). What waits on this ticket: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependents` and `/tasks/{task_gid}/removeDependents`.',
            readOnly: true,
          },
        ),
      ),
      todos: Type.Optional(
        Type.Array(CommandTodoCompactSchema, {
          description: "The ticket's to-dos, in the order the ticket shows them.",
          readOnly: true,
        }),
      ),
      delegated_coding_agents: Type.Optional(
        Type.Array(CommandCodingAgentCompactSchema, {
          description:
            "[Opt In](/docs/inputoutput-options). Coding agents the ticket or one of its to-dos was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
          readOnly: true,
        }),
      ),
      coding_agent_sessions: Type.Optional(
        Type.Array(CommandCodingAgentSessionCompactSchema, {
          description:
            "[Opt In](/docs/inputoutput-options). Coding agent sessions started on the ticket or one of its to-dos that aren't archived, newest first.",
          readOnly: true,
        }),
      ),
      code_changes: Type.Optional(
        Type.Array(CommandCodeChangeSchema, {
          description:
            '[Opt In](/docs/inputoutput-options). Pull requests and merge requests linked to the ticket by a code hosting integration. A pull request linked to several tickets appears on each of them.',
          readOnly: true,
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the ticket was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the ticket was last changed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      permalink_url: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'A url that points directly to the ticket in Command. `null` when the ticket has no teamspace.',
            examples: ['https://app.asana.com/1/12345/dev/space/67890/ticket/321654'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      predicted_start_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              "[Opt In](/docs/inputoutput-options). The day Command's forecast expects work on the ticket to start, or `null` when there's no forecast.",
            examples: ['2026-11-02'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      predicted_completion_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              "[Opt In](/docs/inputoutput-options). The day Command's forecast expects the ticket to be completed, or `null` when there's no forecast.",
            examples: ['2026-11-13'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'CommandTicketResponse' },
)

export type CommandTicketResponse = Static<typeof CommandTicketResponseSchema>

export const CommandTicketCreateRequestSchema = Type.Object(
  {
    silent: Type.Optional(
      Type.Boolean({
        description:
          'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
        default: false,
      }),
    ),
    name: Type.String({
      description: 'The name of the ticket.',
      examples: ['Add the to-do endpoints'],
    }),
    teamspace: Type.Optional(
      Type.String({
        description:
          'The gid of the teamspace to create the ticket in. Send `teamspace`, `releases` or both.',
        examples: ['12345'],
      }),
    ),
    releases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The gids of the releases to add the ticket to. Required when `teamspace` isn't sent. A release that isn't linked to the ticket's teamspace yet gets linked.",
        examples: [['12345']],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The ticket's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Return the full ticket object.'],
      }),
    ),
    html_description: Type.Optional(
      Type.String({
        description:
          "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Return the full ticket object.</body>'],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('feature'), Type.Literal('bug'), Type.Literal('chore')], {
        description: "The ticket's type. Defaults to `feature`.",
        examples: ['bug'],
      }),
    ),
    size: Type.Optional(
      Type.Union([Type.Literal('s'), Type.Literal('m'), Type.Literal('l'), Type.Literal('xl')], {
        description: "The ticket's size. Needs the workspace's Size field.",
        examples: ['m'],
      }),
    ),
    work_stage: Type.Optional(
      Type.String({
        description:
          "The gid of one of the teamspace's work stages. If omitted, defaults to the teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise.",
        examples: ['12345'],
      }),
    ),
    assignee: Type.Optional(
      Type.String({
        description:
          'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: "Gids of the teamspace's labels to put on the ticket. Needs a teamspace.",
        examples: [['12345']],
      }),
    ),
  },
  { ref: 'CommandTicketCreateRequest' },
)

export type CommandTicketCreateRequest = Static<typeof CommandTicketCreateRequestSchema>

export const CommandTicketLabelsRequestSchema = Type.Object(
  {
    labels: Type.Array(Type.String(), {
      description: 'The gids of the labels.',
      examples: [['12345', '67890']],
    }),
  },
  { ref: 'CommandTicketLabelsRequest' },
)

export type CommandTicketLabelsRequest = Static<typeof CommandTicketLabelsRequestSchema>

export const CommandTicketUpdateRequestSchema = Type.Object(
  {
    silent: Type.Optional(
      Type.Boolean({
        description:
          'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
        default: false,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the ticket.',
        examples: ['Add the to-do endpoints'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The ticket's description as plain text. Send `description` or `html_description`, not both.",
        examples: ['Return the full ticket object.'],
      }),
    ),
    html_description: Type.Optional(
      Type.String({
        description:
          "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        examples: ['<body>Return the full ticket object.</body>'],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('feature'), Type.Literal('bug'), Type.Literal('chore')], {
        description: "The ticket's type.",
        examples: ['bug'],
      }),
    ),
    size: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('s'), Type.Literal('m'), Type.Literal('l'), Type.Literal('xl')], {
          description: "The ticket's size. `null` clears it. Needs the workspace's Size field.",
          examples: ['m'],
        }),
        Type.Null(),
      ]),
    ),
    work_stage: Type.Optional(
      Type.String({
        description: "The gid of one of the ticket's teamspace work stages.",
        examples: ['12345'],
      }),
    ),
    assignee: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the ticket.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    teamspace: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The gid of the teamspace to put the ticket in, or `null` to take the ticket out of its teamspace. Moving a ticket to another teamspace sets its work stage to the new teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise. An explicit `work_stage` in the same request takes precedence. `null` needs the ticket to be in at least one release.",
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CommandTicketUpdateRequest' },
)

export type CommandTicketUpdateRequest = Static<typeof CommandTicketUpdateRequestSchema>

export const CommandTodoCreateRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the to-do.', examples: ['Write the tests'] }),
    assignee: Type.Optional(
      Type.String({
        description:
          'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user.',
        examples: ['12345'],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          "A to-do of the ticket to insert the new to-do before. Send `insert_before` or `insert_after`, not both. Without either, the to-do goes at the end of the ticket's to-dos.",
        examples: ['124816'],
      }),
    ),
    insert_after: Type.Optional(
      Type.String({
        description:
          'A to-do of the ticket to insert the new to-do after. Send `insert_before` or `insert_after`, not both.',
        examples: ['987654'],
      }),
    ),
  },
  { ref: 'CommandTodoCreateRequest' },
)

export type CommandTodoCreateRequest = Static<typeof CommandTodoCreateRequestSchema>

export const CommandTodoUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the to-do.', examples: ['Write the tests'] }),
    ),
    assignee: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the to-do.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    is_completed: Type.Optional(
      Type.Boolean({
        description: '`true` completes the to-do, `false` reopens it.',
        examples: [true],
      }),
    ),
  },
  { ref: 'CommandTodoUpdateRequest' },
)

export type CommandTodoUpdateRequest = Static<typeof CommandTodoUpdateRequestSchema>

export const CommandTodoResponseSchema = Type.Intersect(
  [
    CommandTodoCompactSchema,
    Type.Object({
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
            {},
            {
              description: "The workspace the to-do belongs to, which is its ticket's workspace.",
              readOnly: true,
            },
          ),
        ]),
      ),
      ticket: Type.Optional(
        Type.Intersect([
          CommandTicketCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'The ticket the to-do belongs to. `null` when the to-do has no ticket you can see, for example because the ticket is in the trash.',
                readOnly: true,
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      assignee: Type.Optional(
        Type.Intersect([
          UserCompactSchema,
          Type.Union([
            Type.Object({}, { description: 'The user the to-do is assigned to.' }),
            Type.Null(),
          ]),
        ]),
      ),
      is_completed: Type.Optional(
        Type.Boolean({ description: 'Whether the to-do is done.', examples: [false] }),
      ),
      completed_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              "The time at which the to-do was completed, or `null` if it isn't completed.",
            examples: ['2012-02-22T02:06:58.147Z'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      delegated_coding_agents: Type.Optional(
        Type.Array(CommandCodingAgentCompactSchema, {
          description:
            "[Opt In](/docs/inputoutput-options). Coding agents the to-do was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
          readOnly: true,
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the to-do was created.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time at which the to-do was last changed.',
          examples: ['2012-02-22T02:06:58.147Z'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'CommandTodoResponse' },
)

export type CommandTodoResponse = Static<typeof CommandTodoResponseSchema>

export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const PrettyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const SearchLimitParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const OffsetParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ArchivedQueryParamParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const AccessRequestGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AgentPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AttachmentPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BudgetPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomFieldPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomTypeGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomTypeQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GoalPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GoalRelationshipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JobPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OrganizationExportPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectBriefPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectTemplatePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectMembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectPortfolioSettingPathGidParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ProjectStatusPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RatePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusUpdatePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PortfolioPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PortfolioMembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PortfolioQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RuleTriggerPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SectionPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StoryPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TargetQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TaskPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TaskTemplatePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamMembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ReleasePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamspacePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CodingAgentSessionPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LabelPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TicketPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimePeriodPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimeTrackingCategoryPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimeTrackingEntryPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimesheetApprovalStatusPathGidParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const TodoPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserTaskListPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WebhookPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkspacePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkspaceQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkspaceMembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuditLogStartAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const AuditLogEndAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const AuditLogEventTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuditLogActorTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('user'),
      Type.Literal('asana'),
      Type.Literal('asana_support'),
      Type.Literal('anonymous'),
      Type.Literal('external_administrator'),
    ]),
  ),
)
export const AuditLogActorGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuditLogResourceGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CompletedSinceParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StoryResourceSubtypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('comment_added')),
)
export const StorySortAscendingParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const StoryCreatedAfterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const MemberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MessagePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OooEntryPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AllocationPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RolePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TablePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RecordPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AiStudioStartAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const AiStudioEndAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const AiStudioSeatStateParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('active'), Type.Literal('revoked')])),
)
export const AiStudioDivisionGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const PersonalAccessTokenSecurityScheme = {
  type: 'http',
  description:
    'A personal access token allows access to the api for the user who created it. This should be kept a secret and be treated like a password.',
  scheme: 'bearer',
}
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'We require that applications designed to access the Asana API on behalf of multiple users implement OAuth 2.0.\nAsana supports the Authorization Code Grant flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.asana.com/-/oauth_authorize',
      tokenUrl: 'https://app.asana.com/-/oauth_token',
      refreshUrl: 'https://app.asana.com/-/oauth_token',
      scopes: {
        default:
          'Provides access to all endpoints documented in our API reference. If no scopes are requested, this scope is assumed by default.',
        openid:
          'Provides access to OpenID Connect ID tokens and the OpenID Connect user info endpoint.',
        email: 'Provides access to the user’s email through the OpenID Connect user info endpoint.',
        profile:
          'Provides access to the user’s name and profile photo through the OpenID Connect user info endpoint.',
        'attachments:read': 'View access to attachments',
        'attachments:write': 'Create and modify access to attachments',
        'attachments:delete': 'Delete access to attachments',
        'command_coding_agent_sessions:read': 'View access to Command coding agent sessions',
        'command_coding_agent_sessions:write': 'Start Command coding agent sessions',
        'command_coding_agents:read': 'View access to Command coding agents',
        'command_labels:write': 'Create access to Command labels',
        'command_labels:delete': 'Delete access to Command labels',
        'command_releases:read': 'View access to Command releases',
        'command_releases:write': 'Create and modify access to Command releases',
        'command_releases:delete': 'Delete access to Command releases',
        'command_teamspaces:read': 'View access to Command teamspaces',
        'command_teamspaces:write': 'Create and modify access to Command teamspaces',
        'command_teamspaces:delete': 'Delete access to Command teamspaces',
        'command_tickets:read': 'View access to Command tickets and their to-dos',
        'command_tickets:write': 'Create and modify access to Command tickets and their to-dos',
        'command_tickets:delete': 'Delete access to Command tickets and their to-dos',
        'custom_fields:read': 'View access to custom fields',
        'custom_fields:write': 'Create and modify access to custom fields',
        'custom_types:read': 'View access to custom types',
        'goals:read': 'View access to goals',
        'jobs:read': 'View access to jobs',
        'notifications:read': 'View access to notifications',
        'notifications:write': 'Create and modify access to notifications',
        'ooo_entries:read': 'View access to OOO entries',
        'ooo_entries:write': 'Create and modify access to OOO entries',
        'ooo_entries:delete': 'Delete access to OOO entries',
        'tasks:read': 'View access to tasks',
        'tasks:write': 'Create and modify access to tasks',
        'tasks:delete': 'Delete access to tasks',
        'task_custom_types:read': 'View access to task custom types',
        'task_templates:read': 'View access to task templates',
        'team_memberships:read': 'View access to team memberships',
        'portfolios:read': 'View access to portfolios',
        'portfolios:write': 'Create and modify access to portfolios',
        'project_templates:read': 'View access to project templates',
        'project_portfolio_settings:read': 'View access to project portfolio settings',
        'project_portfolio_settings:write':
          'Create and modify access to project portfolio settings',
        'projects:delete': 'Delete access to projects',
        'projects:read': 'View access to projects',
        'projects:write': 'Create and modify access to projects',
        'records:read': 'View access to records',
        'records:write': 'Create and modify access to records',
        'records:delete': 'Delete access to records',
        'roles:read': 'View access to roles',
        'roles:write': 'Create and modify access to roles',
        'roles:delete': 'Delete access to roles',
        'users:read': 'View access to users',
        'teams:read': 'View access to teams',
        'time_tracking_categories:read': 'View access to time tracking categories',
        'time_tracking_categories:write': 'Create and modify access to time tracking categories',
        'time_tracking_categories:delete': 'Delete access to time tracking categories',
        'time_tracking_entries:read': 'View access to time tracking entries',
        'timesheet_approval_statuses:read': 'View access to timesheet approval statuses',
        'timesheet_approval_statuses:write':
          'Create and modify access to timesheet approval statuses',
        'stories:read': 'View access to stories',
        'stories:write': 'Create and modify access to stories',
        'tables:read': 'View access to tables',
        'tables:write': 'Create and modify access to tables',
        'tables:delete': 'Delete access to tables',
        'tags:read': 'View access to tags',
        'tags:write': 'Create and modify access to tags',
        'webhooks:read': 'View access to webhooks',
        'webhooks:write': 'Create and modify access to webhooks',
        'webhooks:delete': 'Delete access to webhooks',
        'workspaces:read': 'View access to workspaces',
      },
    },
  },
}

export const GenericErrorResponseResponse = {
  description:
    'Sadly, sometimes requests to the API are not successful. Failures can occur for a wide range of reasons. In all cases, the API should return an HTTP Status Code that indicates the nature of the failure, with a response body in JSON format containing additional information. In the event of a server error the response body will contain an error phrase. These phrases are automatically generated using the [node-asana-phrase library](https://github.com/Asana/node-asana-phrase) and can be used by Asana support to quickly look up the incident that caused the server error.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const BadRequestResponse = {
  description:
    'This usually occurs because of a missing or malformed parameter. Check the documentation and the syntax of your request and try again.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const UnauthorizedResponse = {
  description:
    'A valid authentication token was not provided with the request, so the API could not associate a user with the request.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const PaymentRequiredResponse = {
  description:
    'The request was valid, but the queried object or object mutation specified in the request is above your current premium level.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ForbiddenResponse = {
  description:
    'The authentication and request syntax was valid but the server is refusing to complete the request. This can happen if you try to read or write to objects or properties that the user does not have access to.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const NotFoundResponse = {
  description:
    'Either the request method and path supplied do not specify a known action in the API, or the object specified by the request does not exist.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ConflictResponse = {
  description:
    'The request could not be completed because it conflicts with the current state of the target resource.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const TooManyRequestsResponse = {
  description:
    'You have exceeded one of the enforced rate limits in the API. See the [documentation on rate limiting](https://developers.asana.com/docs/#rate-limits) for more information.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const InternalServerErrorResponse = {
  description:
    'There was a problem on Asana’s end. In the event of a server error the response body should contain an error phrase. These phrases can be used by Asana support to quickly look up the incident that caused the server error. Some errors are due to server load, and will not supply an error phrase.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const BadGatewayResponse = {
  description: "There is an issue between the load balancers and Asana's API.",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ServiceUnavailableResponse = {
  description:
    'Either the upstream service is unavailable to the API, or the API has been intentionally shut off.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const GatewayTimeoutResponse = {
  description: 'This request took too long to complete.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
