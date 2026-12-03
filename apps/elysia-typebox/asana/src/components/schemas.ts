import { t } from 'elysia'

export const AgentCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'agent',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.Literal('asana_teammate', {
        example: 'asana_teammate',
        description: 'The subtype of the agent. `asana_teammate` is an Asana-built teammate.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        example: 'Developer Blog Writer',
        description: 'The display name of the agent.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const WorkspaceCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'workspace',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'My Company Workspace', description: 'The name of the workspace.' }),
    ),
  },
  {
    description:
      'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
  },
)

export const AgentResponseSchema = t.Intersect([
  AgentCompactSchema,
  t.Object({
    description: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'A brief description of what the agent does.', readOnly: true }),
        t.Null(),
      ]),
    ),
    behavior_guidance: t.ReadonlyOptional(
      t.Union([
        t.String({ description: "A description of the agent's behavior.", readOnly: true }),
        t.Null(),
      ]),
    ),
    workspace: t.Readonly(
      t.Intersect([WorkspaceCompactSchema, t.Object({})], {
        description: 'The workspace this agent is instantiated within.',
        readOnly: true,
      }),
    ),
    photo: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            image_21x21: t.Optional(
              t.String({ format: 'uri', description: 'PNG image at 21x21 pixels.' }),
            ),
            image_27x27: t.Optional(
              t.String({ format: 'uri', description: 'PNG image at 27x27 pixels.' }),
            ),
            image_36x36: t.Optional(
              t.String({ format: 'uri', description: 'PNG image at 36x36 pixels.' }),
            ),
            image_60x60: t.Optional(
              t.String({ format: 'uri', description: 'PNG image at 60x60 pixels.' }),
            ),
            image_128x128: t.Optional(
              t.String({ format: 'uri', description: 'PNG image at 128x128 pixels.' }),
            ),
            image_1024x1024: t.Optional(
              t.String({ format: 'uri', description: 'JPEG image at 1024x1024 pixels.' }),
            ),
          },
          {
            example: {
              image_21x21: 'https://...',
              image_27x27: 'https://...',
              image_36x36: 'https://...',
              image_60x60: 'https://...',
              image_128x128: 'https://...',
              image_1024x1024: 'https://...',
            },
            description:
              "A map of the agent's avatar image in various sizes, or null if no photo is set.",
            readOnly: true,
          },
        ),
        t.Null(),
      ]),
    ),
  }),
])

export const AllocationBaseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'allocation',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    start_date: t.Optional(
      t.Date({
        example: '2024-02-28',
        description: 'The localized day on which the allocation starts.',
      }),
    ),
    end_date: t.Optional(
      t.Date({
        example: '2024-02-28',
        description: 'The localized day on which the allocation ends.',
      }),
    ),
    effort: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.Optional(
              t.UnionEnum(['hours', 'percent'], {
                description:
                  'The units used for tracking effort on an allocation, either "hours" or "percent".',
                default: undefined,
              }),
            ),
            value: t.Optional(
              t.Number({ example: 50, description: 'The numeric effort value on the allocation.' }),
            ),
          },
          {
            description:
              'The amount of time associated with the allocation, represented as a percentage or number of hours.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const UserCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'user', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({
        example: 'Greg Sanchez',
        description: "*Read-only except when same user as requester*. The user's name.",
      }),
    ),
  },
  {
    description:
      'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
  },
)

export const ProjectCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'project',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Stuff to buy',
        description:
          'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
      }),
    ),
    resource_subtype: t.Optional(
      t.UnionEnum(['default_project', 'custom'], {
        example: 'default_project',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
  },
)

export const AllocationResponseSchema = t.Intersect([
  AllocationBaseSchema,
  t.Object({
    assignee: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Object(
          {
            name: t.Optional(
              t.String({
                example: 'Greg Sanchez',
                description: 'The name of allocation resource.',
              }),
            ),
          },
          { description: 'The user or placeholder assigned to the allocation.' },
        ),
      ]),
    ),
    created_by: t.Optional(UserCompactSchema),
    parent: t.Optional(ProjectCompactSchema),
    resource_subtype: t.Optional(
      t.String({ example: 'project_allocation', description: 'The subtype of the allocation.' }),
    ),
  }),
])

export const AllocationRequestSchema = t.Intersect([
  AllocationBaseSchema,
  t.Object({
    assignee: t.Optional(
      t.String({
        description:
          'Globally unique identifier for the user or placeholder assigned to the allocation.',
      }),
    ),
    parent: t.Optional(
      t.String({ description: 'Globally unique identifier for the project the allocation is on.' }),
    ),
  }),
])

export const EnumOptionSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'enum_option',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ example: 'Low', description: 'The name of the enum option.' })),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether or not the enum option is a selectable value for the custom field.',
      }),
    ),
    color: t.Optional(
      t.String({
        example: 'blue',
        description: 'The color of the enum option. Defaults to `none`.',
      }),
    ),
  },
  {
    description:
      'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
  },
)

export const CustomFieldCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'custom_field',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ example: 'Status', description: 'The name of the custom field.' })),
    type: t.ReadonlyOptional(
      t.UnionEnum(['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference'], {
        description:
          '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
        readOnly: true,
        default: undefined,
      }),
    ),
    enum_options: t.Optional(
      t.Array(EnumOptionSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
      }),
    ),
    enabled: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          '*Conditional*. This field applies only to [custom field values](/docs/custom-fields-guide#/accessing-custom-field-values-on-tasks-or-projects) and is not available for [custom field definitions](/docs/custom-fields-guide#/accessing-custom-field-definitions).\nDetermines if the custom field is enabled or not. For more details, see the [Custom Fields documentation](/docs/custom-fields-guide#/enabled-and-disabled-values).',
        readOnly: true,
      }),
    ),
    representation_type: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'text',
          'enum',
          'multi_enum',
          'number',
          'date',
          'people',
          'formula',
          'custom_id',
          'reference',
        ],
        {
          example: 'number',
          description: 'This field tells the type of the custom field.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    id_prefix: t.Optional(
      t.Union([
        t.String({
          example: 'ID',
          description: 'This field is the unique custom ID string for the custom field.',
        }),
        t.Null(),
      ]),
    ),
    input_restrictions: t.Optional(
      t.Array(
        t.UnionEnum(['task', 'project', 'portfolio', 'goal', 'team', 'record'], {
          description:
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
          default: undefined,
        }),
        { example: ['task'] },
      ),
    ),
    is_formula_field: t.Optional(
      t.Boolean({
        example: false,
        description:
          '*Conditional*. This flag describes whether a custom field is a formula custom field.',
      }),
    ),
    is_lookup_field: t.Optional(
      t.Boolean({
        example: false,
        description:
          '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
      }),
    ),
    date_value: t.Optional(
      t.Union([
        t.Object(
          {
            date: t.Optional(
              t.String({
                example: '2024-08-23',
                description: 'A string representing the date in YYYY-MM-DD format.',
              }),
            ),
            date_time: t.Optional(
              t.String({
                example: '2024-08-23T22:00:00.000Z',
                description:
                  'A string representing the date in ISO 8601 format. If no time value is selected, the value of `date-time` will be `null`.',
              }),
            ),
          },
          {
            description:
              '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
          },
        ),
        t.Null(),
      ]),
    ),
    enum_value: t.Optional(
      t.Intersect([
        EnumOptionSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    multi_enum_values: t.Optional(
      t.Array(EnumOptionSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
      }),
    ),
    number_value: t.Optional(
      t.Union([
        t.Number({
          example: 5.2,
          description: '*Conditional*. This number is the value of a `number` custom field.',
        }),
        t.Null(),
      ]),
    ),
    text_value: t.Optional(
      t.Union([
        t.String({
          example: 'Some Value',
          description: '*Conditional*. This string is the value of a `text` custom field.',
        }),
        t.Null(),
      ]),
    ),
    display_value: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'blue',
          description:
            "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [custom fields](/reference/custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
  },
)

export const CustomFieldBaseSchema = t.Intersect([
  CustomFieldCompactSchema,
  t.Object({
    description: t.Optional(
      t.String({
        example: 'Development team priority',
        description: '[Opt In](/docs/inputoutput-options). The description of the custom field.',
      }),
    ),
    enum_options: t.Optional(
      t.Array(EnumOptionSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
      }),
    ),
    precision: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'Only relevant for custom fields of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
      }),
    ),
    format: t.Optional(
      t.UnionEnum(['currency', 'identifier', 'percentage', 'custom', 'duration', 'none'], {
        example: 'custom',
        description: 'The format of this custom field.',
        default: undefined,
      }),
    ),
    currency_code: t.Optional(
      t.Union([
        t.String({
          example: 'EUR',
          description:
            'ISO 4217 currency code to format this custom field. This will be null if the `format` is not `currency`.',
        }),
        t.Null(),
      ]),
    ),
    custom_label: t.Optional(
      t.Union([
        t.String({
          example: 'gold pieces',
          description:
            'This is the string that appears next to the custom field value. This will be null if the `format` is not `custom`.',
        }),
        t.Null(),
      ]),
    ),
    custom_label_position: t.Optional(
      t.Union([
        t.Union([t.Literal('prefix'), t.Literal('suffix'), t.Null()], {
          example: 'suffix',
          description:
            'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
        }),
        t.Null(),
      ]),
    ),
    is_global_to_workspace: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
        readOnly: true,
      }),
    ),
    has_notifications_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
      }),
    ),
    asana_created_field: t.ReadonlyOptional(
      t.Union([
        t.Union(
          [
            t.Literal('a_v_requirements'),
            t.Literal('account_name'),
            t.Literal('actionable'),
            t.Literal('align_shipping_link'),
            t.Literal('align_status'),
            t.Literal('allotted_time'),
            t.Literal('appointment'),
            t.Literal('approval_stage'),
            t.Literal('approved'),
            t.Literal('article_series'),
            t.Literal('board_committee'),
            t.Literal('browser'),
            t.Literal('campaign_audience'),
            t.Literal('campaign_project_status'),
            t.Literal('campaign_regions'),
            t.Literal('channel_primary'),
            t.Literal('client_topic_type'),
            t.Literal('complete_by'),
            t.Literal('contact'),
            t.Literal('contact_email_address'),
            t.Literal('content_channels'),
            t.Literal('content_channels_needed'),
            t.Literal('content_stage'),
            t.Literal('content_type'),
            t.Literal('contract'),
            t.Literal('contract_status'),
            t.Literal('cost'),
            t.Literal('creation_stage'),
            t.Literal('creative_channel'),
            t.Literal('creative_needed'),
            t.Literal('creative_needs'),
            t.Literal('data_sensitivity'),
            t.Literal('deal_size'),
            t.Literal('delivery_appt'),
            t.Literal('delivery_appt_date'),
            t.Literal('department'),
            t.Literal('department_responsible'),
            t.Literal('design_request_needed'),
            t.Literal('design_request_type'),
            t.Literal('discussion_category'),
            t.Literal('do_this_task'),
            t.Literal('editorial_content_status'),
            t.Literal('editorial_content_tag'),
            t.Literal('editorial_content_type'),
            t.Literal('effort'),
            t.Literal('effort_level'),
            t.Literal('est_completion_date'),
            t.Literal('estimated_time'),
            t.Literal('estimated_value'),
            t.Literal('expected_cost'),
            t.Literal('external_steps_needed'),
            t.Literal('favorite_idea'),
            t.Literal('feedback_type'),
            t.Literal('financial'),
            t.Literal('funding_amount'),
            t.Literal('grant_application_process'),
            t.Literal('hiring_candidate_status'),
            t.Literal('idea_status'),
            t.Literal('ids_link'),
            t.Literal('ids_patient_link'),
            t.Literal('implementation_stage'),
            t.Literal('insurance'),
            t.Literal('interview_area'),
            t.Literal('interview_question_score'),
            t.Literal('itero_scan_link'),
            t.Literal('job_s_applied_to'),
            t.Literal('lab'),
            t.Literal('launch_status'),
            t.Literal('lead_status'),
            t.Literal('localization_language'),
            t.Literal('localization_market_team'),
            t.Literal('localization_status'),
            t.Literal('meeting_minutes'),
            t.Literal('meeting_needed'),
            t.Literal('minutes'),
            t.Literal('mrr'),
            t.Literal('must_localize'),
            t.Literal('name_of_foundation'),
            t.Literal('need_to_follow_up'),
            t.Literal('next_appointment'),
            t.Literal('next_steps_sales'),
            t.Literal('num_people'),
            t.Literal('number_of_user_reports'),
            t.Literal('office_location'),
            t.Literal('onboarding_activity'),
            t.Literal('owner'),
            t.Literal('participants_needed'),
            t.Literal('patient_date_of_birth'),
            t.Literal('patient_email'),
            t.Literal('patient_phone'),
            t.Literal('patient_status'),
            t.Literal('phone_number'),
            t.Literal('planning_category'),
            t.Literal('point_of_contact'),
            t.Literal('position'),
            t.Literal('post_format'),
            t.Literal('prescription'),
            t.Literal('priority'),
            t.Literal('priority_level'),
            t.Literal('product'),
            t.Literal('product_stage'),
            t.Literal('progress'),
            t.Literal('project_size'),
            t.Literal('project_status'),
            t.Literal('proposed_budget'),
            t.Literal('publish_status'),
            t.Literal('reason_for_scan'),
            t.Literal('referral'),
            t.Literal('request_type'),
            t.Literal('research_status'),
            t.Literal('responsible_department'),
            t.Literal('responsible_team'),
            t.Literal('risk_assessment_status'),
            t.Literal('room_name'),
            t.Literal('sales_counterpart'),
            t.Literal('sentiment'),
            t.Literal('shipping_link'),
            t.Literal('social_channels'),
            t.Literal('stage'),
            t.Literal('status'),
            t.Literal('status_design'),
            t.Literal('status_of_initiative'),
            t.Literal('system_setup'),
            t.Literal('task_progress'),
            t.Literal('team'),
            t.Literal('team_marketing'),
            t.Literal('team_responsible'),
            t.Literal('time_it_takes_to_complete_tasks'),
            t.Literal('timeframe'),
            t.Literal('treatment_type'),
            t.Literal('type_work_requests_it'),
            t.Literal('use_agency'),
            t.Literal('user_name'),
            t.Literal('vendor_category'),
            t.Literal('vendor_type'),
            t.Literal('word_count'),
            t.Null(),
          ],
          {
            example: 'priority',
            description:
              '*Conditional*. A unique identifier to associate this field with the template source of truth.',
            readOnly: true,
          },
        ),
        t.Null(),
      ]),
    ),
  }),
])

export const CustomFieldRequestSchema = t.Intersect([
  CustomFieldBaseSchema,
  t.Object({
    workspace: t.String({
      example: '1331',
      description: '*Create-Only* The workspace to create a custom field in.',
    }),
    owned_by_app: t.Optional(
      t.Boolean({
        description:
          '*Allow-listed*. Instructs the API that this Custom Field is app-owned. This parameter is allow-listed to specific apps at this point in time. For apps that are not allow-listed, providing this parameter will result in a `403 Forbidden`.',
      }),
    ),
    people_value: t.Optional(
      t.Array(
        t.String({
          description:
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        }),
        {
          example: ['12345'],
          description:
            '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs, emails, or the string "me", reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
        },
      ),
    ),
    reference_value: t.Optional(
      t.Array(t.String({ description: 'The GID of an object.' }), {
        example: ['12345'],
        description:
          '*Conditional*. Only relevant for custom fields of type `reference`. This array of GIDs reflects the objects to be written to a `reference` custom field. Note that *write* operations will replace existing objects (if any) in the custom field with the objects specified in this array.',
      }),
    ),
  }),
])

export const CustomFieldCreateRequestSchema = t.Intersect([
  CustomFieldRequestSchema,
  t.Object({
    resource_subtype: t.UnionEnum(
      ['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference'],
      {
        example: 'text',
        description: 'The type of the custom field. Must be one of the given values.',
        default: undefined,
      },
    ),
  }),
])

export const AddCustomFieldSettingRequestSchema = t.Object({
  custom_field: t.Union([
    t.String({
      example: '14916',
      description: 'The custom field to associate with this container.',
    }),
    CustomFieldCreateRequestSchema,
  ]),
  is_important: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '1331',
      description:
        'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  insert_after: t.Optional(
    t.String({
      example: '1331',
      description:
        'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
})

export const AddFollowersRequestSchema = t.Object({
  followers: t.String({
    example: '521621,621373',
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  }),
})

export const AddMembersRequestSchema = t.Object({
  members: t.String({
    example: '521621,621373',
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  }),
})

export const AsanaNamedResourceSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'task', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(t.String({ example: 'Bug Task', description: 'The name of the object.' })),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const AsanaResourceSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'task', description: 'The base type of this resource.', readOnly: true }),
    ),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const AttachmentCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'attachment',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ example: 'Screenshot.png', description: 'The name of the file.', readOnly: true }),
    ),
    resource_subtype: t.Optional(
      t.String({
        example: 'dropbox',
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
      }),
    ),
  },
  {
    description:
      "An *attachment* object represents any file attached to a task in Asana, whether it's an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.",
  },
)

export const AttachmentBaseSchema = AttachmentCompactSchema

export const AttachmentRequestSchema = t.Object({
  resource_subtype: t.Optional(
    t.UnionEnum(['asana', 'external'], {
      example: 'external',
      description:
        'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
      default: undefined,
    }),
  ),
  file: t.Optional(t.File({ description: 'Required for `asana` attachments.\n' })),
  parent: t.String({
    description:
      'Required identifier of the parent task, project, or project_brief, as a string.\n',
  }),
  url: t.Optional(
    t.String({
      description:
        'The URL of the external resource being attached. Required for attachments of type `external`.\n',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'The name of the external resource being attached. Required for attachments of type `external`.\n',
    }),
  ),
  connect_to_app: t.Optional(
    t.Boolean({
      description:
        '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
    }),
  ),
})

export const TaskCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'task', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(t.String({ example: 'Bug Task', description: 'The name of the task.' })),
    resource_subtype: t.Optional(
      t.UnionEnum(['default_task', 'milestone', 'approval', 'custom'], {
        example: 'default_task',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
        default: undefined,
      }),
    ),
    created_by: t.ReadonlyOptional(
      t.Object(
        {
          gid: t.Optional(
            t.String({
              example: '1111',
              description: 'Globally unique identifier of the resource.',
            }),
          ),
          resource_type: t.Optional(
            t.String({ example: 'user', description: 'The type of resource.' }),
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
    description:
      'The *task* is the basic object around which many operations in Asana are centered.',
  },
)

export const AttachmentResponseSchema = t.Intersect([
  AttachmentCompactSchema,
  t.Object({
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    download_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://s3.amazonaws.com/assets/1234/Screenshot.png',
          description:
            'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    permanent_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://app.asana.com/app/asana/-/get_asset?asset_id=1234567890',
          description:
            'A stable URL for accessing the attachment through the Asana web application. This URL redirects to the file download location (e.g., an S3 link) if the user is authenticated and authorized to view the parent object (e.g., a task). Unauthorized users will receive a `403 Forbidden` response. This link is persistent and does not expire, but requires an active session to resolve.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    host: t.ReadonlyOptional(
      t.String({
        example: 'dropbox',
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(
      t.Intersect([
        TaskCompactSchema,
        t.Union([
          t.Object(
            {
              resource_subtype: t.Optional(
                t.Union([
                  t.String({
                    example: 'default_task',
                    description:
                      'The resource subtype of the parent resource that the filter applies to.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'The task this attachment is attached to.', readOnly: true },
          ),
          t.Null(),
        ]),
      ]),
    ),
    size: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description:
          'The size of the attachment in bytes. Only present when the `resource_subtype` is `asana`.',
        readOnly: true,
      }),
    ),
    view_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://www.dropbox.com/s/123/Screenshot.png',
          description:
            'The URL where the attachment can be viewed, which may be friendlier to users in a browser than just directing them to a raw file. May be null if no view URL exists for the service.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    connected_to_app: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
        readOnly: true,
      }),
    ),
  }),
])

export const AuditLogEventActorSchema = t.Object(
  {
    actor_type: t.Optional(
      t.UnionEnum(
        [
          'user',
          'asana',
          'asana_support',
          'anonymous',
          'external_administrator',
          'data_retention_policy',
        ],
        {
          example: 'user',
          description:
            'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, `external_administrator`, or `data_retention_policy`.',
          default: undefined,
        },
      ),
    ),
    gid: t.Optional(
      t.String({
        example: '1111',
        description: 'Globally unique identifier of the actor, if it is a user.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Greg Sanchez', description: 'The name of the actor, if it is a user.' }),
    ),
    email: t.Optional(
      t.String({
        example: 'gregsanchez@example.com',
        description: 'The email of the actor, if it is a user.',
      }),
    ),
  },
  { description: 'The entity that triggered the event. Will typically be a user.' },
)

export const AuditLogEventResourceSchema = t.Object(
  {
    resource_type: t.Optional(t.String({ example: 'task', description: 'The type of resource.' })),
    resource_subtype: t.Optional(
      t.String({
        example: 'milestone',
        description: 'The subtype of resource. Most resources will not have a subtype.',
      }),
    ),
    gid: t.Optional(
      t.String({ example: '1111', description: 'Globally unique identifier of the resource.' }),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Example Task', description: 'The name of the resource.' }),
        t.Null(),
      ]),
    ),
    email: t.Optional(t.String({ description: 'The email of the resource, if applicable.' })),
  },
  { description: 'The primary object that was affected by this event.' },
)

export const AuditLogEventDetailsSchema = t.Object(
  {
    old_value: t.Optional(
      t.Union([
        t.String({
          description: 'The previous value of the field that was modified in the audited event.',
        }),
        t.Null(),
      ]),
    ),
    new_value: t.Optional(
      t.Union([
        t.String({ description: 'The new value after the modification in the audited event.' }),
        t.Null(),
      ]),
    ),
    group: t.Optional(
      t.Object(
        {},
        {
          description:
            'The division or organizational unit where the event occurred. Primarily used to scope role change events (e.g., `user_division_admin_role_changed`), but may appear in other contexts involving group-level changes.',
        },
      ),
    ),
    saml_response: t.Optional(
      t.Union([
        t.String({
          description:
            'The response received from the IdP when a user logs in with SAML SSO. Present on `user_login_failed` and `user_login_succeeded` events.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Event specific details. The schema will vary depending on the `event_type`.' },
)

export const AuditLogEventContextSchema = t.Object(
  {
    context_type: t.Optional(
      t.UnionEnum(['web', 'desktop', 'mobile', 'asana_support', 'asana', 'email', 'api'], {
        example: 'web',
        description:
          'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
        default: undefined,
      }),
    ),
    api_authentication_method: t.Optional(
      t.UnionEnum(['cookie', 'oauth', 'personal_access_token', 'service_account'], {
        description:
          'The authentication method used in the context of an API request.\nOnly present if the `context_type` is `api`. Can be one of `cookie`, `oauth`, `personal_access_token`, or `service_account`.',
        default: undefined,
      }),
    ),
    client_ip_address: t.Optional(
      t.String({
        example: '1.1.1.1',
        description: 'The IP address of the client that initiated the event, if applicable.',
      }),
    ),
    user_agent: t.Optional(
      t.String({
        example:
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
        description: 'The user agent of the client that initiated the event, if applicable.',
      }),
    ),
    oauth_app_name: t.Optional(
      t.String({
        description:
          'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
      }),
    ),
    rule_name: t.Optional(
      t.String({
        example: 'When Task is added to this project',
        description: 'The name of the automation rule that initiated the event.',
      }),
    ),
    on_behalf_of_user_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'The ID of the user who requested a change via support.',
      }),
    ),
  },
  { description: 'The context from which this event originated.' },
)

export const AuditLogEventSchema = t.Object(
  {
    gid: t.Optional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the `AuditLogEvent`, as a string.',
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2021-01-01T00:00:00.000Z',
        description: 'The time the event was created.',
      }),
    ),
    event_type: t.Optional(
      t.String({ example: 'task_deleted', description: 'The type of the event.' }),
    ),
    event_category: t.Optional(
      t.String({
        example: 'deletion',
        description: 'The category that this `event_type` belongs to.',
      }),
    ),
    actor: t.Optional(AuditLogEventActorSchema),
    resource: t.Optional(AuditLogEventResourceSchema),
    details: t.Optional(AuditLogEventDetailsSchema),
    context: t.Optional(AuditLogEventContextSchema),
  },
  {
    description:
      'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/audit-log-events#supported-audit-log-events) for more details.',
  },
)

export const BatchRequestActionSchema = t.Object(
  {
    relative_path: t.String({
      example: '/tasks/123',
      description:
        'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
    }),
    method: t.UnionEnum(['get', 'post', 'put', 'delete', 'patch', 'head'], {
      example: 'get',
      description: 'The HTTP method you wish to emulate for the action.',
      default: undefined,
    }),
    data: t.Optional(
      t.Object(
        {},
        {
          example: { assignee: 'me', workspace: '1337' },
          description:
            'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
        },
      ),
    ),
    options: t.Optional(
      t.Object(
        {
          limit: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 50,
              description: 'Pagination limit for the request.',
            }),
          ),
          offset: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 'eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
              description: 'Pagination offset for the request.',
            }),
          ),
          fields: t.Optional(
            t.Array(t.String(), {
              example: ['name', 'gid', 'notes', 'completed'],
              description: 'The fields to retrieve in the request.',
            }),
          ),
        },
        {
          example: { limit: 3, fields: ['name', 'notes', 'completed'] },
          description:
            'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
        },
      ),
    ),
  },
  { description: 'An action object for use in a batch request.' },
)

export const BatchRequestSchema = t.Object(
  { actions: t.Optional(t.Array(BatchRequestActionSchema)) },
  { description: 'A request object for use in a batch request.' },
)

export const BatchResponseSchema = t.Object(
  {
    status_code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'The HTTP status code that the invoked endpoint returned.',
      }),
    ),
    headers: t.Optional(
      t.Object(
        {},
        {
          example: { location: '/tasks/1234' },
          description:
            'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
        },
      ),
    ),
    body: t.Optional(
      t.Object(
        {},
        {
          example: {
            data: {
              gid: '1967',
              completed: false,
              name: 'Hello, world!',
              notes: 'How are you today?',
            },
          },
          description: 'The JSON body that the invoked endpoint returned.',
        },
      ),
    ),
  },
  { description: 'A response object returned from a batch request.' },
)

export const BudgetCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'budget',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    budget_type: t.Optional(
      t.UnionEnum(['cost', 'time'], {
        description:
          'The type of the budget, in "cost" or "time". The value of this property will dictate how the corresponding values for actual, estimate, and total are interpreted.',
        default: undefined,
      }),
    ),
  },
  { description: 'A *budget* object represents a budget for a given parent.' },
)

export const BudgetEstimateRequestSchema = t.Object(
  {
    billable_status_filter: t.Optional(
      t.UnionEnum(['billable', 'non_billable', 'any'], {
        description:
          'Billable status filter applied to the estimate when `source` is `tasks`. Ignored when `source` is `capacity_plans` or `none`. When not provided, defaults to `billable`.',
        default: undefined,
      }),
    ),
    source: t.Optional(
      t.UnionEnum(['none', 'tasks', 'capacity_plans'], {
        example: 'tasks',
        description:
          'The data source for the estimate. `tasks`: use task-level estimated time attributed to the parent. `capacity_plans`: use capacity plan estimates attributed to the parent. `none`: disables the estimate; only valid when `enabled` is `false`. When `enabled` is `true`, `source` must not be `none`.',
        default: undefined,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Controls whether the estimate is displayed in the budget. This flag primarily affects UI presentation and the response payload. When `false` (and `source` is `none`), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
      }),
    ),
  },
  {
    description:
      'Defines how the estimate portion of a budget is configured. This object controls whether the estimate is enabled, what data source it uses, and which tasks (by billable status) are included in calculating the estimate value. When disabled (enabled: false and source: none), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
  },
)

export const BudgetEstimateResponseSchema = t.Intersect([
  BudgetEstimateRequestSchema,
  t.Object(
    {
      units: t.ReadonlyOptional(
        t.String({
          example: 'USD',
          description:
            'The units of the estimate value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `source` is `none` and `enabled` is `false`, this field will be `null`.',
          readOnly: true,
        }),
      ),
      value: t.ReadonlyOptional(
        t.Number({
          example: 100,
          description:
            'The aggregated estimate value for the budget. This value is computed based on the selected `source` and, when `source` is `tasks`, the specified `billable_status_filter`. When `budget_type` is `time`, represents the aggregated estimated minutes on the parent. When `budget_type` is `cost`, represents the aggregated estimated cost on the parent (estimated time x resource rate). When `source` is `none` and `enabled` is `false`, this field will be `null`.',
          readOnly: true,
        }),
      ),
    },
    {
      description:
        'Represents the computed estimate portion of a budget. This object includes the calculated estimate value and its corresponding units. The estimate reflects aggregated data from the configured source, and when source is tasks, the specified billable_status_filter determines which tasks contribute. When disabled (enabled: false and source: none), both value and units will be null.',
    },
  ),
])

export const BudgetActualRequestSchema = t.Object(
  {
    billable_status_filter: t.Optional(
      t.UnionEnum(['billable', 'non_billable', 'any'], {
        example: 'billable',
        description:
          'Billable status filter applied to time tracking entries contributing to the actual value. Determines which entries are included in aggregation. When not provided, defaults to `billable`.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Defines the configuration of the actual portion of a budget. The actual value represents aggregated time tracking data attributed to the budget’s parent. This object controls which time entries are included based on their billable status. When no entries match the selected filter, the value will be 0.',
  },
)

export const BudgetActualResponseSchema = t.Intersect([
  BudgetActualRequestSchema,
  t.Object(
    {
      value: t.ReadonlyOptional(
        t.Number({
          example: 100,
          description:
            'The aggregated actual value for the budget. * When `budget_type` is `time`, represents the total actual minutes from time tracking entries. * When `budget_type` is `cost`, represents the total actual cost, computed as (actual time × resource rate).',
          readOnly: true,
        }),
      ),
      units: t.ReadonlyOptional(
        t.String({
          example: 'USD',
          description:
            'The units of the actual value. * When `budget_type` is `time`, units are `"minutes"`. * When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level.',
          readOnly: true,
        }),
      ),
    },
    {
      description:
        'Represents the computed actual portion of a budget. The actual value is derived from time tracking entries attributed to the budget’s parent, filtered according to the specified billable_status_filter. When budget_type is time, it represents minutes; when budget_type is cost, it represents total cost (actual time × resource rate). When no applicable entries exist, value will be 0.',
    },
  ),
])

export const BudgetTotalRequestSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether the total value is active and should be displayed in the budget. This flag primarily affects UI presentation and the response payload.',
      }),
    ),
    value: t.Optional(
      t.Number({
        example: 100,
        description:
          "The user-set value for the total budget. When `budget_type` is `time`, represents minutes. When `budget_type` is `cost`, represents the monetary amount in the domain's currency. This value is stored separately for each `budget_type`, so switching between types preserves each value.",
      }),
    ),
  },
  {
    description:
      'Defines how the total portion of a budget is configured. The total represents a user-defined target value, not an aggregated one. This object specifies whether the total is displayed and the current value for the selected budget_type.',
  },
)

export const BudgetTotalResponseSchema = t.Intersect([
  BudgetTotalRequestSchema,
  t.Object(
    {
      units: t.ReadonlyOptional(
        t.String({
          example: 'USD',
          description:
            'The units of the total value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `enabled` is `false`, this field will be `null`.',
          readOnly: true,
        }),
      ),
    },
    {
      description:
        'Represents the configured total portion of a budget. The total value is user-defined and may differ for each budget_type. When budget_type is time, it is expressed in minutes; when budget_type is cost, it is expressed in the domain’s ISO 4217 currency code. When enabled is false, both value and units will be null.',
    },
  ),
])

export const BudgetResponseSchema = t.Intersect([
  BudgetCompactSchema,
  t.Object({
    estimate: t.Optional(BudgetEstimateResponseSchema),
    actual: t.Optional(BudgetActualResponseSchema),
    total: t.Optional(BudgetTotalResponseSchema),
    parent: t.Optional(t.Intersect([ProjectCompactSchema, t.Object({})])),
  }),
])

export const BudgetRequestSchema = t.Intersect([
  BudgetCompactSchema,
  t.Object({
    estimate: t.Optional(BudgetEstimateRequestSchema),
    actual: t.Optional(BudgetActualRequestSchema),
    total: t.Optional(BudgetTotalRequestSchema),
    parent: t.Optional(
      t.String({
        example: '181636',
        description:
          'Globally unique ID of the parent object: project. Can only be set on create, immutable thereafter.',
      }),
    ),
  }),
])

export const CustomFieldResponseSchema = t.Intersect([
  CustomFieldBaseSchema,
  t.Object({
    representation_type: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'text',
          'enum',
          'multi_enum',
          'number',
          'date',
          'people',
          'formula',
          'custom_id',
          'reference',
        ],
        {
          example: 'number',
          description: 'This field tells the type of the custom field.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    id_prefix: t.Optional(
      t.Union([
        t.String({
          example: 'ID',
          description: 'This field is the unique custom ID string for the custom field.',
        }),
        t.Null(),
      ]),
    ),
    input_restrictions: t.Optional(
      t.Array(
        t.UnionEnum(['task', 'project', 'portfolio', 'goal', 'team', 'record'], {
          description:
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
          default: undefined,
        }),
        { example: ['task'] },
      ),
    ),
    is_formula_field: t.Optional(
      t.Boolean({
        example: false,
        description:
          '*Conditional*. This flag describes whether a custom field is a formula custom field.',
      }),
    ),
    is_lookup_field: t.Optional(
      t.Boolean({
        example: false,
        description:
          '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
      }),
    ),
    is_value_read_only: t.Optional(
      t.Boolean({
        example: false,
        description: '*Conditional*. This flag describes whether a custom field is read only.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserCompactSchema, t.Unknown()])),
    people_value: t.Optional(
      t.Array(UserCompactSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/reference/users) objects reflects the values of a `people` custom field.',
      }),
    ),
    reference_value: t.Optional(
      t.Array(AsanaNamedResourceSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `reference`. This array of objects reflects the values of a `reference` custom field.',
      }),
    ),
    html_text_value: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '<body>Some Value</body>',
          description:
            '*Conditional*. Only relevant for custom fields of type `text`. This is the HTML representation of the text value of a custom field, corresponding to the `text_value` plain-text field. See [rich text](/docs/rich-text#reading-rich-text).',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    privacy_setting: t.Optional(
      t.UnionEnum(['public_with_guests', 'public', 'private'], {
        example: 'public_with_guests',
        description:
          'The privacy setting of the custom field. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
        default: undefined,
      }),
    ),
    default_access_level: t.Optional(
      t.UnionEnum(['admin', 'editor', 'user'], {
        example: 'user',
        description:
          "The default access level when inviting new members to the custom field. This isn't applied when the `privacy_setting` is `private`, or the user is a guest. For local fields in a project or portfolio, the user must additionally have permission to modify the container itself.",
        default: undefined,
      }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.UnionEnum(['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference'], {
        example: 'text',
        description: 'The type of the custom field. Must be one of the given values.\n',
        readOnly: true,
        default: undefined,
      }),
    ),
  }),
])

export const CustomFieldSettingCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'custom_field_setting',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
  },
)

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export const CustomFieldSettingResponseSchema = t.Intersect([
  CustomFieldSettingCompactSchema,
  t.Object({
    project: t.Optional(
      t.Intersect([
        ProjectCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Deprecated: new integrations should prefer the `parent` field.* The id of the project that this custom field settings refers to.',
            readOnly: true,
          },
        ),
      ]),
    ),
    is_important: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a project or portfolio.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(
      t.Intersect([
        ProjectCompactSchema,
        t.Object(
          {},
          {
            description:
              'The parent to which the custom field is applied. This can be a project or portfolio and indicates that the tasks or projects that the parent contains may be given custom field values for this custom field.',
            readOnly: true,
          },
        ),
      ]),
    ),
    custom_field: t.Optional(
      t.Intersect([
        CustomFieldResponseSchema,
        t.Object(
          {},
          { description: 'The custom field that is applied to the `parent`.', readOnly: true },
        ),
      ]),
    ),
  }),
])

export const CustomTypeCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'custom_type',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Bug ticket', description: 'The name of the custom type.' }),
    ),
    asana_created_type_identifier: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(
          [
            'COMMAND_TICKET',
            'COMMAND_RELEASE',
            'COMMAND_TEAMSPACE',
            'SERVICE_TICKET',
            'SERVICE_CONVERSATION',
            'SERVICE_QUEUE',
          ],
          {
            example: 'COMMAND_TICKET',
            description:
              '*Read-only*. A stable identifier present when this custom type was created by Asana as part of an Asana product (for example, a Command ticket type or a Service queue type). `null` for custom types created by users, and for Asana-created types that do not have a public identifier yet. New values may be added over time as Asana products introduce new types; integrations should tolerate unrecognized values.',
            readOnly: true,
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nCustom Types extend the types of Asana Objects.',
  },
)

export const CustomTypeBaseSchema = CustomTypeCompactSchema

export const CustomTypeStatusOptionCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'custom_type_status_option',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Solution pending',
        description: 'The name of the custom type status option.',
      }),
    ),
  },
  {
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
  },
)

export const CustomTypeStatusOptionResponseSchema = t.Intersect([
  CustomTypeStatusOptionCompactSchema,
  t.Object({
    completion_state: t.Optional(
      t.Union([
        t.String({
          example: 'Incomplete',
          description:
            'The completion state the custom type status option corresponds to, all custom types must have one ‘Incomplete’ and ‘Complete’ status option.',
        }),
        t.Null(),
      ]),
    ),
    enabled: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'Whether or not the custom type status option is a selectable value for the custom type.',
        }),
        t.Null(),
      ]),
    ),
    color: t.Optional(
      t.Union([
        t.String({
          example: 'blue',
          description:
            'The color associated with the custom type status option. Defaults to ‘none’.',
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const CustomTypeResponseSchema = t.Intersect([
  CustomTypeCompactSchema,
  t.Object({
    status_options: t.Optional(
      t.Union([
        t.Array(CustomTypeStatusOptionResponseSchema, {
          description: 'The available options for the custom type.',
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const CustomTypeStatusOptionBaseSchema = CustomTypeStatusOptionCompactSchema

export const DependencyTypeRequestSchema = t.Object({})

export const SectionCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'section',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Next Actions',
        description: 'The name of the section (i.e. the text displayed as the section header).',
      }),
    ),
  },
  {
    description:
      'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
  },
)

export const TaskMembershipSchema = t.Object({
  project: t.Optional(ProjectCompactSchema),
  section: t.Optional(t.Intersect([SectionCompactSchema, t.Unknown()])),
})

export const EffectiveTaskMembershipSchema = t.Intersect(
  [
    TaskMembershipSchema,
    t.Object({
      is_inherited: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether this membership is inherited from an ancestor task (`true`) or is a direct membership (`false`).',
        }),
      ),
    }),
  ],
  {
    description:
      "A task's project membership, indicating whether the membership is direct or inherited from an ancestor task.",
  },
)

export const EmptyResponseSchema = t.Object(
  {},
  {
    description:
      'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
  },
)

export const EnumOptionBaseSchema = EnumOptionSchema

export const EnumOptionInsertRequestSchema = t.Object({
  enum_option: t.String({
    example: '97285',
    description: 'The gid of the enum option to relocate.',
  }),
  before_enum_option: t.Optional(
    t.String({
      example: '12345',
      description:
        'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
    }),
  ),
  after_enum_option: t.Optional(
    t.String({
      example: '12345',
      description:
        'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
    }),
  ),
})

export const EnumOptionRequestSchema = t.Intersect([
  EnumOptionSchema,
  t.Object({
    insert_before: t.Optional(
      t.String({
        example: '12345',
        description:
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
      }),
    ),
    insert_after: t.Optional(
      t.String({
        example: '12345',
        description:
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
      }),
    ),
  }),
])

export const ErrorSchema = t.Object({
  message: t.ReadonlyOptional(
    t.String({
      example: 'project: Missing input',
      description: 'Message providing more detail about the error that occurred, if available.',
      readOnly: true,
    }),
  ),
  help: t.ReadonlyOptional(
    t.String({
      example:
        "For more information on API status codes and how to handle them, read the docs on errors: https://asana.github.io/developer-docs/#errors'",
      description:
        'Additional information directing developers to resources on how to address and fix the problem, if available.',
      readOnly: true,
    }),
  ),
  phrase: t.ReadonlyOptional(
    t.String({
      example: '6 sad squid snuggle softly',
      description:
        "*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana's logs.",
      readOnly: true,
    }),
  ),
})

export const ErrorResponseSchema = t.Object(
  { errors: t.Optional(t.Array(ErrorSchema)) },
  {
    description:
      'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
  },
)

export const EventResponseSchema = t.Object(
  {
    user: t.Optional(t.Intersect([UserCompactSchema, t.Unknown()])),
    resource: t.Optional(t.Intersect([AsanaNamedResourceSchema, t.Unknown()])),
    type: t.ReadonlyOptional(
      t.String({
        example: 'task',
        description:
          '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
        readOnly: true,
      }),
    ),
    action: t.ReadonlyOptional(
      t.String({
        example: 'changed',
        description:
          'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(t.Intersect([AsanaNamedResourceSchema, t.Unknown()])),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The timestamp when the event occurred.',
        readOnly: true,
      }),
    ),
    change: t.ReadonlyOptional(
      t.Object(
        {
          field: t.ReadonlyOptional(
            t.String({
              example: 'assignee',
              description: 'The name of the field that has changed in the resource.',
              readOnly: true,
            }),
          ),
          action: t.ReadonlyOptional(
            t.String({
              example: 'changed',
              description:
                'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
              readOnly: true,
            }),
          ),
          new_value: t.Optional(t.Unknown()),
          added_value: t.Optional(t.Unknown()),
          removed_value: t.Optional(t.Unknown()),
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
    description:
      "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event's user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
  },
)

export const GoalAddSubgoalRequestSchema = t.Object({
  subgoal: t.String({
    example: '1331',
    description: 'The goal gid to add as subgoal to a parent goal',
  }),
  insert_before: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  insert_after: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
})

export const GoalAddSupportingWorkRequestSchema = t.Object({
  supporting_work: t.String({
    example: '1331',
    description: 'The project/task/portfolio gid to add as supporting work for a goal',
  }),
})

export const GoalBaseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'goal', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ example: 'Grow web traffic by 30%', description: 'The name of the goal.' }),
    ),
    html_notes: t.Optional(
      t.String({
        example: '<body>Start building brand awareness.</body>',
        description:
          'The notes of the goal with formatting as HTML. See [rich text](/docs/rich-text).',
      }),
    ),
    notes: t.Optional(
      t.String({
        example: 'Start building brand awareness.',
        description:
          'Free-form textual information associated with the goal (i.e. its description).',
      }),
    ),
    due_on: t.Optional(
      t.Union([
        t.String({
          example: '2019-09-15',
          description:
            'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
        }),
        t.Null(),
      ]),
    ),
    start_on: t.Optional(
      t.Union([
        t.String({
          example: '2019-09-14',
          description:
            'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
        }),
        t.Null(),
      ]),
    ),
    is_workspace_level: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization. Whether the goal belongs to the `workspace` (and is listed as part of the workspace’s goals) or not. If it isn’t a workspace-level goal, it is a team-level goal, and is associated with the goal’s team.',
      }),
    ),
    liked: t.Optional(
      t.Boolean({
        example: false,
        description: 'True if the goal is liked by the authorized user, false if not.',
      }),
    ),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const GoalCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'goal', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ example: 'Grow web traffic by 30%', description: 'The name of the goal.' }),
    ),
    owner: t.Optional(t.Intersect([UserCompactSchema, t.Union([t.Object({}), t.Null()])])),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const GoalMetricBaseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'task', description: 'The base type of this resource.', readOnly: true }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.Literal('number', {
        example: 'number',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        readOnly: true,
      }),
    ),
    precision: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          '*Conditional*. Only relevant for goal metrics of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
      }),
    ),
    unit: t.Optional(
      t.UnionEnum(['none', 'currency', 'percentage'], {
        description: 'A supported unit of measure for the goal metric, or none.',
        default: undefined,
      }),
    ),
    currency_code: t.Optional(
      t.Union([
        t.String({
          example: 'EUR',
          description:
            'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
        }),
        t.Null(),
      ]),
    ),
    initial_number_value: t.Optional(
      t.Number({
        example: 5.2,
        description: 'This number is the start value of a goal metric of type number.',
      }),
    ),
    target_number_value: t.Optional(
      t.Number({
        example: 10.2,
        description:
          'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
      }),
    ),
    current_number_value: t.Optional(
      t.Number({
        example: 8.12,
        description: 'This number is the current value of a goal metric of type number.',
      }),
    ),
    current_display_value: t.ReadonlyOptional(
      t.String({
        example: '8.12',
        description: 'This string is the current value of a goal metric of type string.',
        readOnly: true,
      }),
    ),
    progress_source: t.Optional(
      t.UnionEnum(
        [
          'manual',
          'subgoal_progress',
          'project_task_completion',
          'project_milestone_completion',
          'task_completion',
          'external',
        ],
        {
          example: 'manual',
          description:
            "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals, projects, or tasks, or managed by an integration with an external data source, such as Salesforce.",
          default: undefined,
        },
      ),
    ),
    is_custom_weight: t.Optional(
      t.Boolean({
        example: false,
        description:
          "*Conditional*. Only relevant if `metric.progress_source` is one of `subgoal_progress`, `project_task_completion`, `project_milestone_completion`, or `task_completion`. If true, we use the supporting object's custom weight to calculate the goal's progress. If false, we treat all supporting objects as equally weighted",
      }),
    ),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const GoalRemoveSupportingRelationshipRequestSchema = t.Object({
  supporting_resource: t.String({
    example: '12345',
    description:
      'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, task, or portfolio.',
  }),
})

export const GoalAddSupportingRelationshipRequestSchema = t.Object({
  supporting_resource: t.String({
    example: '12345',
    description:
      'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, task, or portfolio.',
  }),
  insert_before: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
    }),
  ),
  insert_after: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
    }),
  ),
  contribution_weight: t.Optional(
    t.Number({
      example: 0,
      description:
        'Defines how much the supporting goal’s progress contributes to the parent goal’s overall progress. When used with automatically calculated [Goal Metrics](/reference/creategoalmetric) (such as `progress_source = subgoal_progress`), this value must be greater than 0 for the subgoal to count toward the parent goal’s progress.\nAccepts a number between 0 and 1 (inclusive). Defaults to `0`.',
    }),
  ),
})

export const GoalMetricCurrentValueRequestSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'task', description: 'The base type of this resource.', readOnly: true }),
    ),
    current_number_value: t.Optional(
      t.Number({
        example: 8.12,
        description:
          '*Conditional*. This number is the current value of a goal metric of type number.',
      }),
    ),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export const GoalRemoveSubgoalRequestSchema = t.Object({
  subgoal: t.String({
    example: '1331',
    description: 'The goal gid to remove as subgoal from the parent goal',
  }),
})

export const GoalRequestBaseSchema = t.Intersect([
  GoalBaseSchema,
  t.Object({
    team: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        }),
        t.Null(),
      ]),
    ),
    workspace: t.Optional(t.String({ example: '12345', description: 'The `gid` of a workspace.' })),
    time_period: t.Optional(
      t.Union([
        t.String({ example: '12345', description: 'The `gid` of a time period.' }),
        t.Null(),
      ]),
    ),
    owner: t.Optional(
      t.Union([t.String({ example: '12345', description: 'The `gid` of a user.' }), t.Null()]),
    ),
  }),
])

export const GoalRequestSchema = t.Intersect([
  GoalRequestBaseSchema,
  t.Object({
    followers: t.Optional(
      t.Array(t.String({ description: 'The `gid` of a user.' }), { example: ['12345'] }),
    ),
  }),
])

export const GoalUpdateRequestSchema = t.Intersect([
  GoalRequestBaseSchema,
  t.Object({
    status: t.Optional(
      t.Union([
        t.String({
          example: 'green',
          description:
            'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
        }),
        t.Null(),
      ]),
    ),
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
        {
          example: { '5678904321': 'On Hold', '4578152156': 'Not Started' },
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        },
      ),
    ),
    html_custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
        {
          example: {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        },
      ),
    ),
  }),
])

export const LikeSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the object, as a string.',
        readOnly: true,
      }),
    ),
    user: t.Optional(UserCompactSchema),
  },
  { description: "An object to represent a user's like." },
)

export const TeamCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'team', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(t.String({ example: 'Marketing', description: 'The name of the team.' })),
  },
  {
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>teams:read</code></p>\n\nA *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
  },
)

export const TimePeriodCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'time_period',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    end_on: t.Optional(
      t.String({
        example: '2019-09-14',
        description: 'The localized end date of the time period in `YYYY-MM-DD` format.',
      }),
    ),
    start_on: t.Optional(
      t.String({
        example: '2019-09-13',
        description: 'The localized start date of the time period in `YYYY-MM-DD` format.',
      }),
    ),
    period: t.Optional(
      t.UnionEnum(['FY', 'H1', 'H2', 'Q1', 'Q2', 'Q3', 'Q4'], {
        example: 'Q1',
        description: 'The cadence and index of the time period.',
        default: undefined,
      }),
    ),
    display_name: t.Optional(
      t.String({
        example: 'Q1 FY22',
        description: 'A string representing the cadence code and the fiscal year.',
      }),
    ),
  },
  {
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_periods:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
  },
)

export const StatusUpdateCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'status_update',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Status Update - Jun 15',
        description: 'The title of the status update.',
      }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.UnionEnum(['project_status_update', 'portfolio_status_update', 'goal_status_update'], {
        example: 'project_status_update',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the object.",
  },
)

export const GoalResponseSchema = t.Intersect([
  GoalBaseSchema,
  t.Object({
    likes: t.ReadonlyOptional(
      t.Array(LikeSchema, {
        description: 'Array of likes for users who have liked this goal.',
        readOnly: true,
      }),
    ),
    num_likes: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The number of users who have liked this goal.',
        readOnly: true,
      }),
    ),
    team: t.Optional(
      t.Intersect([
        TeamCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                '*Conditional*. This property is only present when the `workspace` provided is an organization.',
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    workspace: t.Optional(t.Intersect([WorkspaceCompactSchema, t.Object({})])),
    followers: t.Optional(
      t.Array(UserCompactSchema, { description: 'Array of users who are members of this goal.' }),
    ),
    time_period: t.Optional(
      t.Intersect([TimePeriodCompactSchema, t.Union([t.Object({}), t.Null()])]),
    ),
    metric: t.Optional(
      t.Intersect([
        GoalMetricBaseSchema,
        t.Union([
          t.Object({
            can_manage: t.ReadonlyOptional(
              t.Boolean({
                example: true,
                description:
                  '*Conditional*. Only relevant for `progress_source` of type `external`. This boolean indicates whether the requester has the ability to update the current value of this metric. This returns `true` if the external metric was created by the requester, `false` otherwise.',
                readOnly: true,
              }),
            ),
          }),
          t.Null(),
        ]),
      ]),
    ),
    owner: t.Optional(t.Intersect([UserCompactSchema, t.Union([t.Object({}), t.Null()])])),
    current_status_update: t.Optional(t.Intersect([StatusUpdateCompactSchema, t.Unknown()])),
    status: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'green',
          description:
            'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    privacy_setting: t.Optional(
      t.UnionEnum(['public_to_workspace', 'members_only'], {
        example: 'public_to_workspace',
        description: 'The privacy setting of the goal.',
        default: undefined,
      }),
    ),
    default_access_level: t.Optional(
      t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
        example: 'editor',
        description: 'The default access level when inviting new members to the goal',
        default: undefined,
      }),
    ),
    custom_fields: t.Optional(
      t.Array(CustomFieldCompactSchema, {
        description:
          'Array of custom field values applied directly to the goal itself. These represent the values set on the goal, not the fields available for items in the goal.',
      }),
    ),
    custom_field_settings: t.Optional(
      t.Array(CustomFieldSettingResponseSchema, {
        description:
          'Array of custom field definitions that are enabled for the goal. These represent which custom fields are available to be used on items within the goal, but do not include any values.',
      }),
    ),
  }),
])

export const GoalRelationshipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'goal_relationship',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.UnionEnum(['subgoal', 'supporting_work'], {
        example: 'subgoal',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        readOnly: true,
        default: undefined,
      }),
    ),
    supporting_resource: t.Optional(
      t.Intersect([
        ProjectCompactSchema,
        t.Object(
          {},
          {
            description:
              'The supporting resource that supports the goal. This can be either a project, task, portfolio, or goal.',
            readOnly: true,
          },
        ),
      ]),
    ),
    contribution_weight: t.Optional(
      t.Number({
        example: 1,
        description:
          "The weight that the supporting resource's progress contributes to the supported goal's progress. This can be 0, 1, or any value in between.",
      }),
    ),
  },
  {
    description:
      'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, a task, or a portfolio.',
  },
)

export const GoalRelationshipBaseSchema = t.Intersect([
  GoalRelationshipCompactSchema,
  t.Object({
    supported_goal: t.Optional(
      t.Intersect([
        GoalCompactSchema,
        t.Object(
          {},
          { description: 'The goal that the supporting resource supports.', readOnly: true },
        ),
      ]),
    ),
  }),
])

export const GoalRelationshipRequestSchema = t.Intersect([GoalRelationshipBaseSchema, t.Object({})])

export const GoalRelationshipResponseSchema = t.Intersect([
  GoalRelationshipBaseSchema,
  t.Object({}),
])

export const PortfolioCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'portfolio',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Bug Portfolio', description: 'The name of the portfolio.' }),
    ),
    resource_subtype: t.Optional(
      t.UnionEnum(['default_portfolio', 'custom'], {
        example: 'default_portfolio',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/reference/project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 1500 items and, like projects, a max of 20 custom fields.',
  },
)

export const ProjectTemplateCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'project_template',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Packing list', description: 'Name of the project template.' }),
    ),
  },
  {
    description:
      'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
  },
)

export const GraphExportCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'graph_export',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    download_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uri',
          example:
            'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
          description:
            'Download this URL to retrieve the full export\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    completed_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T03:06:58.147Z',
        description: 'The time at which this resource was completed.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A *graph_export* object represents a request to export the data starting from a parent object',
  },
)

export const ResourceExportCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'export_request',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the resource export object was created.',
        readOnly: true,
      }),
    ),
    download_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uri',
          example:
            'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/object_export/7588024658887731/download/ object_export_2563645399633793_7588024658887731_2023018-201726.jsonl.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Credential=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host',
          description:
            'Download this URL to retrieve the full export\nin [JSON Lines](https://jsonlines.org/) format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or failed.*',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    completed_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T03:06:58.147Z',
        description:
          'The time at which this resource was completed. This will be null if the export is still in progress.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A *resource_export* object represents a request to bulk export objects for one or more resources.',
  },
)

export const JobCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'job', description: 'The base type of this resource.', readOnly: true }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.String({
        example: 'duplicate_task',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['not_started', 'in_progress', 'succeeded', 'failed'], {
        example: 'in_progress',
        description: 'The current status of this job.',
        readOnly: true,
        default: undefined,
      }),
    ),
    dates_rollup_progress: t.ReadonlyOptional(
      t.Object(
        {
          updated_tasks: t.ReadonlyOptional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 12,
              description: 'The number of tasks whose dates have been reconciled so far.',
              readOnly: true,
            }),
          ),
          total_tasks: t.ReadonlyOptional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 40,
              description:
                'The total number of tasks discovered for reconciliation so far. This value may increase while the job is running and is final when the job completes.',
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
    new_portfolio: t.Optional(PortfolioCompactSchema),
    new_project: t.Optional(ProjectCompactSchema),
    new_task: t.Optional(t.Intersect([TaskCompactSchema, t.Union([t.Object({}), t.Null()])])),
    new_project_template: t.Optional(ProjectTemplateCompactSchema),
    new_graph_export: t.Optional(GraphExportCompactSchema),
    new_resource_export: t.Optional(ResourceExportCompactSchema),
  },
  { description: 'A *job* is an object representing a process that handles asynchronous work.' },
)

export const JobBaseSchema = JobCompactSchema

export const JobResponseSchema = JobCompactSchema

export const MarkNotificationsRequestSchema = t.Object({
  workspace: t.String({
    example: '31326',
    description: 'GID of the workspace used to route the request.',
  }),
  notification_gids: t.Array(t.String({ description: 'The `gid` of a notification.' }), {
    minItems: 1,
    maxItems: 50,
    example: ['1234567890', '1234567891'],
    description:
      'The notifications to update. Between 1 and 50 GIDs may be supplied, and duplicate GIDs are ignored.',
  }),
})

export const MarkNotificationsResponseSchema = t.Object({
  failed_gids: t.Optional(
    t.Array(t.String({ description: 'The `gid` of a notification that failed to update.' }), {
      example: ['1234567891'],
      description:
        'The GIDs from notification_gids that could not be updated, for example because the notification does not exist, does not belong to the caller, or has been deleted. GIDs not listed here were updated successfully. Empty when every GID succeeded.',
    }),
  ),
})

export const MemberCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.Optional(
      t.String({ example: 'user', description: 'The type of the member (team or user)' }),
    ),
    name: t.Optional(t.String({ example: 'Greg Sanchez', description: 'The name of the member' })),
  },
  { description: 'A *member* object represents either a team or user.' },
)

export const GoalMembershipBaseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.Optional(
      t.String({ example: 'membership', description: 'The base type of this resource.' }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.String({
        example: 'goal_membership',
        description: 'The type of membership.',
        readOnly: true,
      }),
    ),
    member: t.Optional(MemberCompactSchema),
    parent: t.Optional(t.Intersect([GoalCompactSchema, t.Object({}, { readOnly: true })])),
    role: t.Optional(
      t.UnionEnum(['commenter', 'editor'], {
        example: 'editor',
        description: '*Deprecated: Describes if the member is a commenter or editor in goal.*',
        deprecated: true,
        default: undefined,
      }),
    ),
    access_level: t.Optional(
      t.UnionEnum(['viewer', 'commenter', 'editor', 'admin'], {
        example: 'editor',
        description:
          '"Describes the membership access level for the goal. This is preferred over role."',
        default: undefined,
      }),
    ),
    goal: t.Optional(
      t.Intersect([
        GoalCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Deprecated: new integrations should prefer the `parent` field.* A *Goal* is an object in the goal-tracking system that helps your organization drive measurable results.',
            readOnly: true,
            deprecated: true,
          },
        ),
      ]),
    ),
  },
  { description: "This object represents a user's connection to a goal." },
)

export const GoalMembershipCompactSchema = t.Intersect([
  GoalMembershipBaseSchema,
  t.Object({
    is_commenter: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is comment only in goal. This field is deprecated and will always be null.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    is_editor: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is editor in goal. This field is deprecated and will always be null.',
        readOnly: true,
        deprecated: true,
      }),
    ),
  }),
])

export const ProjectMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'project_membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(ProjectCompactSchema),
    member: t.Optional(MemberCompactSchema),
    access_level: t.ReadonlyOptional(
      t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
        example: 'admin',
        description:
          'Whether the member has admin, editor, commenter, or viewer access to the project.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      "This object describes a team or a user's membership to a project including their level of access (Admin, Editor, Commenter, or Viewer).",
  },
)

export const ProjectMembershipCompactResponseSchema = t.Intersect([
  ProjectMembershipCompactSchema,
  t.Object({
    resource_type: t.Optional(
      t.String({ example: 'membership', description: 'The base type of this resource.' }),
    ),
    resource_subtype: t.Optional(
      t.String({ example: 'project_membership', description: 'Type of the membership.' }),
    ),
  }),
])

export const PortfolioMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'portfolio_membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(PortfolioCompactSchema),
    member: t.Optional(MemberCompactSchema),
    access_level: t.ReadonlyOptional(
      t.UnionEnum(['admin', 'editor', 'viewer'], {
        example: 'admin',
        description:
          'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'This object determines if a user is a member of a portfolio.' },
)

export const PortfolioMembershipCompactResponseSchema = t.Intersect([
  PortfolioMembershipCompactSchema,
  t.Object({
    resource_type: t.Optional(
      t.String({ example: 'membership', description: 'The base type of this resource.' }),
    ),
    resource_subtype: t.Optional(
      t.String({ example: 'portfolio_membership', description: 'Type of the membership.' }),
    ),
  }),
])

export const CustomFieldMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'custom_field_membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    resource_subtype: t.Optional(
      t.String({ example: 'custom_field_membership', description: 'Type of the membership.' }),
    ),
    parent: t.Optional(CustomFieldCompactSchema),
    member: t.Optional(MemberCompactSchema),
    access_level: t.ReadonlyOptional(
      t.UnionEnum(['admin', 'editor', 'user'], {
        example: 'admin',
        description: 'Whether the member has admin, editor, or user access to the custom field.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      "This object describes a user or team's membership to a custom field including their level of access (Admin, Editor, or User).",
  },
)

export const CustomTypeMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'custom_type_membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    resource_subtype: t.Optional(
      t.String({ example: 'custom_type_membership', description: 'Type of the membership.' }),
    ),
    parent: t.Optional(CustomTypeCompactSchema),
    member: t.Optional(MemberCompactSchema),
    access_level: t.ReadonlyOptional(
      t.UnionEnum(['admin', 'editor', 'user', 'viewer'], {
        example: 'admin',
        description:
          'Whether the member has admin, editor, user, or viewer access to the custom type.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      "This object describes a user or team's membership to a custom type including their level of access (Admin, Editor, User, or Viewer).",
  },
)

export const TableCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'table',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Vendor contracts', description: 'The name of the table.' }),
    ),
  },
  {
    description:
      'A *table* is a container for structured records (rows), with columns defined by custom field settings.',
  },
)

export const TableMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    resource_subtype: t.Optional(
      t.String({ example: 'table_membership', description: 'Type of the membership.' }),
    ),
    parent: t.Optional(TableCompactSchema),
    member: t.Optional(MemberCompactSchema),
    access_level: t.ReadonlyOptional(
      t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
        example: 'viewer',
        description: "The member's access level in the table.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: "A user or team's membership in a table." },
)

export const RecordItemCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'record',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ example: 'Q3 renewal', description: 'The name of the record.' })),
  },
  {
    description:
      "A *record* is a single row in a table. Fields on a record are backed by the table's custom field settings.",
  },
)

export const RecordMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    resource_subtype: t.Optional(
      t.String({ example: 'record_membership', description: 'Type of the membership.' }),
    ),
    parent: t.Optional(RecordItemCompactSchema),
    member: t.Optional(MemberCompactSchema),
    access_level: t.ReadonlyOptional(
      t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
        example: 'viewer',
        description: "The member's access level in the record.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: "A user or team's membership in a record." },
)

export const MembershipCompactSchema = t.Union([
  GoalMembershipCompactSchema,
  ProjectMembershipCompactResponseSchema,
  PortfolioMembershipCompactResponseSchema,
  CustomFieldMembershipCompactSchema,
  CustomTypeMembershipCompactSchema,
  TableMembershipCompactSchema,
  RecordMembershipCompactSchema,
])

export const ModifyDependenciesRequestSchema = t.Object(
  {
    dependencies: t.Optional(
      t.Array(t.String(), { description: 'An array of task gids that a task depends on.' }),
    ),
  },
  { example: { dependencies: ['133713', '184253'] } },
)

export const ModifyDependentsRequestSchema = t.Object(
  {
    dependents: t.Optional(
      t.Array(t.String(), {
        description: 'An array of task gids that are dependents of the given task.',
      }),
    ),
  },
  { example: { dependents: ['133713', '184253'] }, description: 'A set of dependent tasks.' },
)

export const NextPageSchema = t.Union([
  t.Object(
    {
      offset: t.ReadonlyOptional(
        t.String({
          example: 'eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
          description: 'Pagination offset for the request.',
          readOnly: true,
        }),
      ),
      path: t.ReadonlyOptional(
        t.String({
          example: '/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
          description: 'A relative path containing the query parameters to fetch for next_page',
          readOnly: true,
        }),
      ),
      uri: t.ReadonlyOptional(
        t.String({
          format: 'uri',
          example:
            'https://app.asana.com/api/1.0/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
          description: 'A full uri containing the query parameters to fetch for next_page',
          readOnly: true,
        }),
      ),
    },
    {
      description:
        '*Conditional*. This property is only present when a limit query parameter is provided in the request. When making a paginated request, the API will return a number of results as specified by the limit parameter. If more results exist, then the response will contain a next_page attribute, which will include an offset, a relative path attribute, and a full uri attribute. If there are no more pages available, next_page will be null and no offset will be provided. Note that an offset token will expire after some time, as data may have changed.',
    },
  ),
  t.Null(),
])

export const NotificationCompactSchema = t.Object(
  {
    gid: t.Readonly(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.Readonly(
      t.String({
        example: 'notification',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A *notification* is a recipient-specific record generated for the authenticated user when a story they should be notified about occurs in Asana. Multiple notifications can refer to the same underlying story, one per eligible recipient.',
  },
)

export const NotificationBaseSchema = NotificationCompactSchema

export const StoryCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'story',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    comment_gid: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    anchor_gid: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    created_by: t.Optional(UserCompactSchema),
    resource_subtype: t.ReadonlyOptional(
      t.String({
        example: 'comment_added',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        readOnly: true,
      }),
    ),
    text: t.Optional(
      t.String({
        example: 'marked today',
        description:
          '*Create-only*. Human-readable text for the story or comment.\nThis will not include the name of the creator.\n*Note: This is not guaranteed to be stable for a given type of story. For example, text for a reassignment may not always say “assigned to …” as the text for a story can both be edited and change based on the language settings of the user making the request.*\nUse the `resource_subtype` property to discover the action that created the story.',
      }),
    ),
  },
  { description: 'A story represents an activity associated with an object in the Asana system.' },
)

export const NotificationResponseSchema = t.Intersect([
  NotificationBaseSchema,
  t.Object({
    priority_classification: t.Readonly(
      t.Literal('unclassified', {
        example: 'unclassified',
        description: "The notification's Priority classification.",
        readOnly: true,
      }),
    ),
    story_resource_subtype: t.Readonly(
      t.String({
        example: 'comment_added',
        description: 'The stable public subtype of the Story that produced the notification.',
        readOnly: true,
      }),
    ),
    work_objects: t.Readonly(
      t.Array(AsanaNamedResourceSchema, {
        description:
          'Work referenced by the notification. Each entry is a compact representation of the underlying Asana resource.',
        readOnly: true,
      }),
    ),
    story: t.Readonly(t.Union([StoryCompactSchema, t.Null()])),
    created_by: t.Intersect([
      AsanaNamedResourceSchema,
      t.Union([
        t.Object(
          {},
          {
            description:
              'The computed actor responsible for the underlying activity, or `null` when no actor is available.',
            readOnly: true,
          },
        ),
        t.Null(),
      ]),
    ]),
    created_at: t.Readonly(
      t.Date({
        example: '2026-08-20T18:42:31.123Z',
        description: 'The time at which the notification was created.',
        readOnly: true,
      }),
    ),
    is_read: t.Readonly(
      t.Boolean({
        example: false,
        description: "Whether the notification is effectively read in the user's Inbox.",
        readOnly: true,
      }),
    ),
  }),
])

export const OooEntryBaseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'ooo_entry',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    start_date: t.Optional(
      t.Date({ example: '2024-01-01', description: 'The day on which the OOO entry starts.' }),
    ),
    end_date: t.Optional(
      t.Date({ example: '2024-01-15', description: 'The day on which the OOO entry ends.' }),
    ),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const OooEntryResponseSchema = t.Intersect([
  OooEntryBaseSchema,
  t.Object({ user: t.Optional(UserCompactSchema), created_by: t.Optional(UserCompactSchema) }),
])

export const OooEntryCreateRequestSchema = t.Intersect([
  OooEntryBaseSchema,
  t.Object({
    user: t.Optional(
      t.String({ description: 'Globally unique identifier for the user who is out of office.' }),
    ),
    workspace: t.Optional(
      t.String({ example: '98765', description: 'Globally unique identifier for the workspace.' }),
    ),
  }),
])

export const OooEntryUpdateRequestSchema = OooEntryBaseSchema

export const OrganizationExportCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'organization_export',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    download_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uri',
          example:
            'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
          description:
            'Download this URL to retrieve the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'started', 'finished', 'error'], {
        example: 'started',
        description: 'The current state of the export.',
        readOnly: true,
        default: undefined,
      }),
    ),
    organization: t.Optional(WorkspaceCompactSchema),
  },
  {
    description:
      'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
  },
)

export const OrganizationExportBaseSchema = OrganizationExportCompactSchema

export const OrganizationExportRequestSchema = t.Object(
  {
    organization: t.Optional(
      t.String({
        example: '1331',
        description: 'Globally unique identifier for the workspace or organization.',
      }),
    ),
  },
  {
    description:
      'An *organization_export* request starts a job to export the complete data of the given Organization.',
  },
)

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export const PortfolioAddItemRequestSchema = t.Object({
  item: t.String({ example: '1331', description: 'The item to add to the portfolio.' }),
  insert_before: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  insert_after: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
})

export const PortfolioBaseSchema = t.Intersect([
  PortfolioCompactSchema,
  t.Object({
    archived: t.Optional(
      t.Boolean({
        example: false,
        description:
          '[Opt In](/docs/inputoutput-options). True if the portfolio is archived, false if not. Archived portfolios do not show in the UI by default and may be treated differently for queries.',
      }),
    ),
    color: t.Optional(
      t.UnionEnum(
        [
          'dark-pink',
          'dark-green',
          'dark-blue',
          'dark-red',
          'dark-teal',
          'dark-brown',
          'dark-orange',
          'dark-purple',
          'dark-warm-gray',
          'light-pink',
          'light-green',
          'light-blue',
          'light-red',
          'light-teal',
          'light-brown',
          'light-orange',
          'light-purple',
          'light-warm-gray',
        ],
        { example: 'light-green', description: 'Color of the portfolio.', default: undefined },
      ),
    ),
    start_on: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-14',
          description:
            'The day on which work for this portfolio begins, or null if the portfolio has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
        }),
        t.Null(),
      ]),
    ),
    due_on: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-15',
          description:
            'The day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    default_access_level: t.Optional(
      t.UnionEnum(['admin', 'editor', 'viewer'], {
        example: 'viewer',
        description: 'The default access level when inviting new members to the portfolio',
        default: undefined,
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Defines whether the portfolio is public to its workspace members. `true` if the portfolio is public to workspace members, `false` if it's visible only to members of the portfolio. New portfolios are private by default.",
      }),
    ),
  }),
])

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export const DeprecatedPortfolioMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'portfolio_membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    portfolio: t.Optional(PortfolioCompactSchema),
    user: t.Optional(UserCompactSchema),
    access_level: t.ReadonlyOptional(
      t.UnionEnum(['admin', 'editor', 'viewer'], {
        example: 'admin',
        description:
          'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'This object determines if a user is a member of a portfolio.' },
)

export const DeprecatedPortfolioMembershipBaseSchema = DeprecatedPortfolioMembershipCompactSchema

export const DeprecatedPortfolioMembershipResponseSchema =
  DeprecatedPortfolioMembershipCompactSchema

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export const PortfolioRemoveItemRequestSchema = t.Object({
  item: t.String({ example: '1331', description: 'The item to remove from the portfolio.' }),
})

export const PortfolioRequestSchema = t.Intersect([
  PortfolioBaseSchema,
  t.Object({
    workspace: t.Optional(
      t.String({
        example: '167589',
        description: '*Create-only*. The workspace or organization that the portfolio belongs to.',
      }),
    ),
    custom_type: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          readOnly: false,
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const PortfolioUpdateRequestSchema = t.Intersect([
  PortfolioBaseSchema,
  t.Object({
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
        {
          example: { '5678904321': 'On Hold', '4578152156': 'Not Started' },
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        },
      ),
    ),
    html_custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
        {
          example: {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        },
      ),
    ),
    custom_type: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          readOnly: false,
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const PortfolioResponseSchema = t.Intersect([
  PortfolioBaseSchema,
  t.Object({
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    created_by: t.Optional(UserCompactSchema),
    custom_field_settings: t.Optional(
      t.Array(CustomFieldSettingResponseSchema, {
        description:
          'Array of custom field definitions that are enabled for the portfolio. These represent which custom fields are available to be used on items within the portfolio, but do not include any values.',
      }),
    ),
    current_status_update: t.Optional(t.Intersect([StatusUpdateCompactSchema, t.Unknown()])),
    custom_fields: t.Optional(
      t.Array(CustomFieldCompactSchema, {
        description:
          'Array of custom field values applied directly to the portfolio itself. These represent the values set on the portfolio, not the fields available for items in the portfolio.',
      }),
    ),
    members: t.ReadonlyOptional(t.Array(UserCompactSchema, { readOnly: true })),
    owner: t.Optional(UserCompactSchema),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Create-only*. The workspace or organization that the portfolio belongs to.',
          },
        ),
      ]),
    ),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/resource/123456789/list',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
    privacy_setting: t.Optional(
      t.UnionEnum(['public_to_domain', 'members_only'], {
        example: 'members_only',
        description:
          'The privacy setting of the portfolio. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
        default: undefined,
      }),
    ),
    project_templates: t.ReadonlyOptional(
      t.Array(ProjectTemplateCompactSchema, {
        description: 'Array of project templates that are in the portfolio',
        readOnly: true,
      }),
    ),
    custom_type: t.Optional(t.Intersect([CustomTypeCompactSchema, t.Unknown()])),
  }),
])

export const PortfolioItemCompactSchema = t.Union([ProjectCompactSchema, PortfolioCompactSchema])

export const PreviewSchema = t.Object(
  {
    fallback: t.Optional(
      t.String({
        example:
          'Greg: Great! I like this idea.\\n\\nhttps//a_company.slack.com/archives/ABCDEFG/12345678',
        description: 'Some fallback text to display if unable to display the full preview.',
      }),
    ),
    footer: t.Optional(
      t.String({ example: 'Mar 17, 2019 1:25 PM', description: 'Text to display in the footer.' }),
    ),
    header: t.Optional(
      t.String({ example: 'Asana for Slack', description: 'Text to display in the header.' }),
    ),
    header_link: t.Optional(
      t.String({
        example: 'https://asana.comn/apps/slack',
        description: 'Where the header will link to.',
      }),
    ),
    html_text: t.Optional(
      t.String({
        example: '<body>Great! I like this idea.</body>',
        description:
          'HTML formatted text for the body of the preview. See [rich text](/docs/rich-text#reading-rich-text).',
      }),
    ),
    text: t.Optional(
      t.String({
        example: 'Great! I like this idea.',
        description: 'Text for the body of the preview.',
      }),
    ),
    title: t.Optional(t.String({ example: 'Greg', description: 'Text to display as the title.' })),
    title_link: t.Optional(
      t.String({
        example: 'https://asana.slack.com/archives/ABCDEFG/12345678',
        description: 'Where to title will link to.',
      }),
    ),
  },
  {
    description:
      'A collection of rich text that will be displayed as a preview to another app.\n\nThis is read-only except for a small group of whitelisted apps.',
    readOnly: true,
  },
)

export const ProjectStatusCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'project_status',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Status Update - Jun 15',
        description: 'The title of the project status update.',
      }),
    ),
  },
  {
    description:
      '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
  },
)

export const ProjectStatusBaseSchema = t.Intersect([
  ProjectStatusCompactSchema,
  t.Object({
    text: t.Optional(
      t.String({
        example: 'The project is moving forward according to plan...',
        description: 'The text content of the status update.',
      }),
    ),
    html_text: t.Optional(
      t.String({
        example: '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        description:
          '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
      }),
    ),
    color: t.Optional(
      t.UnionEnum(['green', 'yellow', 'red', 'blue', 'complete'], {
        description: 'The color associated with the status update.',
        default: undefined,
      }),
    ),
  }),
])

export const ProjectStatusResponseSchema = t.Intersect([
  ProjectStatusBaseSchema,
  t.Object({
    author: t.Optional(UserCompactSchema),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    created_by: t.Optional(UserCompactSchema),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the project status.*',
        readOnly: true,
      }),
    ),
  }),
])

export const ProjectBaseSchema = t.Intersect([
  ProjectCompactSchema,
  t.Object({
    archived: t.Optional(
      t.Boolean({
        example: false,
        description:
          'True if the project is archived, false if not. Archived projects do not show in the UI by default and may be treated differently for queries.',
      }),
    ),
    color: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('dark-pink'),
            t.Literal('dark-green'),
            t.Literal('dark-blue'),
            t.Literal('dark-red'),
            t.Literal('dark-teal'),
            t.Literal('dark-brown'),
            t.Literal('dark-orange'),
            t.Literal('dark-purple'),
            t.Literal('dark-warm-gray'),
            t.Literal('light-pink'),
            t.Literal('light-green'),
            t.Literal('light-blue'),
            t.Literal('light-red'),
            t.Literal('light-teal'),
            t.Literal('light-brown'),
            t.Literal('light-orange'),
            t.Literal('light-purple'),
            t.Literal('light-warm-gray'),
            t.Literal('none'),
            t.Null(),
          ],
          { example: 'light-green', description: 'Color of the project.' },
        ),
        t.Null(),
      ]),
    ),
    icon: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'list',
            'board',
            'timeline',
            'calendar',
            'rocket',
            'people',
            'graph',
            'star',
            'bug',
            'light_bulb',
            'globe',
            'gear',
            'notebook',
            'computer',
            'check',
            'target',
            'html',
            'megaphone',
            'chat_bubbles',
            'briefcase',
            'page_layout',
            'mountain_flag',
            'puzzle',
            'presentation',
            'line_and_symbols',
            'speed_dial',
            'ribbon',
            'shoe',
            'shopping_basket',
            'map',
            'ticket',
            'coins',
          ],
          { example: 'chat_bubbles', description: 'The icon for a project.', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    current_status: t.Optional(
      t.Intersect([
        ProjectStatusResponseSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    current_status_update: t.Optional(
      t.Intersect([
        StatusUpdateCompactSchema,
        t.Union([
          t.Object({}, { description: 'The latest `status_update` posted to this project.' }),
          t.Null(),
        ]),
      ]),
    ),
    custom_field_settings: t.ReadonlyOptional(
      t.Array(CustomFieldSettingResponseSchema, {
        description:
          'Array of custom field definitions that are enabled for the project. These represent which custom fields are available to be used on tasks within the project, but do not include any values.',
        readOnly: true,
      }),
    ),
    default_view: t.Optional(
      t.UnionEnum(['list', 'board', 'calendar', 'timeline'], {
        example: 'calendar',
        description: 'The default view (list, board, calendar, or timeline) of a project.',
        default: undefined,
      }),
    ),
    due_date: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-15',
          description: '*Deprecated: new integrations should prefer the `due_on` field.*',
        }),
        t.Null(),
      ]),
    ),
    due_on: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-15',
          description:
            'The day on which this project is due. This takes a date with format YYYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    html_notes: t.Optional(
      t.String({
        example: '<body>These are things we need to purchase.</body>',
        description:
          '[Opt In](/docs/inputoutput-options). The notes of the project with formatting as HTML. See [rich text](/docs/rich-text).',
      }),
    ),
    members: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description: 'Array of users who are members of this project.',
        readOnly: true,
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The time at which this project was last modified.\n*Note: This does not currently reflect any changes in associations such as tasks or comments that may have been added or removed from the project.*',
        readOnly: true,
      }),
    ),
    notes: t.Optional(
      t.String({
        example: 'These are things we need to purchase.',
        description:
          'Free-form textual information associated with the project (ie., its description).',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: false,
        description: '*Deprecated:* new integrations use `privacy_setting` instead.',
        deprecated: true,
      }),
    ),
    privacy_setting: t.Optional(
      t.UnionEnum(['public_to_workspace', 'private_to_team', 'private'], {
        example: 'public_to_workspace',
        description:
          'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
        default: undefined,
      }),
    ),
    start_on: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-14',
          description:
            'The day on which work for this project begins, or null if the project has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
        }),
        t.Null(),
      ]),
    ),
    default_access_level: t.Optional(
      t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
        example: 'admin',
        description:
          'The default access for users or teams who join or are added as members to the project.',
        default: undefined,
      }),
    ),
    minimum_access_level_for_customization: t.Optional(
      t.UnionEnum(['admin', 'editor'], {
        example: 'admin',
        description:
          "The minimum access level needed for project members to modify this project's workflow and appearance.",
        default: undefined,
      }),
    ),
    minimum_access_level_for_sharing: t.Optional(
      t.UnionEnum(['admin', 'editor'], {
        example: 'admin',
        description:
          'The minimum access level needed for project members to share the project and manage project memberships.',
        default: undefined,
      }),
    ),
  }),
])

export const ProjectBriefCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'project_brief',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A *Project Brief* allows you to explain the what and why of the project to your team.',
  },
)

export const ProjectBriefBaseSchema = t.Intersect([
  ProjectBriefCompactSchema,
  t.Object({
    title: t.Optional(
      t.String({
        example: 'Stuff to buy — Project Brief',
        description: 'The title of the project brief.',
      }),
    ),
    html_text: t.Optional(
      t.String({
        example: '<body>This is a <strong>project brief</strong>.</body>',
        description: 'HTML formatted text for the project brief. See [rich text](/docs/rich-text).',
      }),
    ),
  }),
])

export const ProjectBriefRequestSchema = t.Intersect([
  ProjectBriefBaseSchema,
  t.Object({
    text: t.Optional(
      t.String({
        example: 'This is a project brief.',
        description:
          'The plain text of the project brief. When writing to a project brief, you can specify either `html_text` (preferred) or `text`, but not both.',
      }),
    ),
  }),
])

export const ProjectBriefResponseSchema = t.Intersect([
  ProjectBriefBaseSchema,
  t.Object({
    text: t.Optional(
      t.String({
        example: 'This is a project brief.',
        description: '[Opt In](/docs/inputoutput-options). The plain text of the project brief.',
      }),
    ),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/11111111/22222222',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
    project: t.Optional(
      t.Intersect([
        ProjectCompactSchema,
        t.Object({}, { description: 'The project with which this project brief is associated.' }),
      ]),
    ),
  }),
])

export const ProjectDuplicateRequestSchema = t.Object({
  name: t.String({ example: 'New Project Name', description: 'The name of the new project.' }),
  include: t.Optional(
    t.String({
      pattern:
        '([allocations|forms|members|notes|permissions|task_assignee|task_attachments|task_dates|task_dependencies|task_followers|task_notes|task_projects|task_subtasks|task_tags|task_templates|task_type_default])(,\\1)*',
      example: [
        'allocations,forms,members,notes,permissions,task_assignee,task_attachments,task_dates,task_dependencies,task_followers,task_notes,task_projects,task_subtasks,task_tags,task_templates,task_type_default',
      ],
      description:
        'A comma-separated list of elements to include when duplicating a project.\nSome elements are automatically included and cannot be excluded,\nwhile others are **optional** and must be explicitly specified in this field.\n\n**Auto-included fields (non-configurable)**\n- Tasks\n- [Project Views](https://asana.com/features/project-management/project-views)\n(i.e., tabs in a project such as List, Board, Dashboard, etc.)\n- [Rules](https://help.asana.com/s/article/rules)\n\n*Note: The Owner of the Rules copied to the new project is the user who performs the API call.\nIf the duplication is performed using a [Service Account](/docs/authentication#/service-account),\nnote that Service Accounts cannot access the UI to modify or pause Rules.\nTo prevent unwanted automation behavior, consider pausing Rules in the source project before duplication —\ntheir active/paused state is preserved in the new project.*\n\n**Optional fields (configurable)**\n- allocations\n- forms\n- members\n- notes\n- permissions\n- task_assignee\n- task_attachments\n- task_dates\n- task_dependencies\n- task_followers\n- task_notes\n- task_projects\n- task_subtasks\n- task_tags\n- task_templates\n- task_type_default',
    }),
  ),
  schedule_dates: t.Optional(
    t.Object(
      {
        should_skip_weekends: t.Optional(
          t.Boolean({
            example: true,
            description: '**Required**: Determines if the auto-shifted dates should skip weekends.',
          }),
        ),
        due_on: t.Optional(
          t.String({
            example: '2019-05-21',
            description:
              'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
          }),
        ),
        start_on: t.Optional(
          t.String({
            example: '2019-05-21',
            description:
              'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
          }),
        ),
      },
      {
        description:
          'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires `should_skip_weekends` and either `start_on` or `due_on`, but not both.',
      },
    ),
  ),
})

export const PortfolioDuplicateRequestSchema = t.Object({
  name: t.String({ example: 'New Portfolio Name', description: 'The name of the new portfolio.' }),
  include: t.Optional(
    t.String({
      example: ['description,members,permissions,templates,rules,child_projects,child_portfolios'],
      description:
        'A comma-separated list of elements to include when duplicating a portfolio.\n\n**Auto-included fields (non-configurable)**\n- Custom field settings\n- Views (tabs)\n\n**Optional fields (configurable)**\n- description\n- members\n- permissions\n- templates\n- rules\n- child_projects\n- child_portfolios',
    }),
  ),
})

export const CustomFieldMembershipBaseSchema = CustomFieldMembershipCompactSchema

export const CustomFieldMembershipResponseSchema = CustomFieldMembershipCompactSchema

export const CustomTypeMembershipBaseSchema = CustomTypeMembershipCompactSchema

export const CustomTypeMembershipResponseSchema = CustomTypeMembershipCompactSchema

export const TableMembershipResponseSchema = TableMembershipCompactSchema

export const RecordMembershipResponseSchema = RecordMembershipCompactSchema

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export const ProjectMembershipNormalResponseSchema = t.Intersect([
  ProjectMembershipCompactSchema,
  t.Object({
    user: t.Optional(UserCompactSchema),
    project: t.Optional(ProjectCompactSchema),
    resource_type: t.Optional(
      t.String({ example: 'project_membership', description: 'The base type of this resource.' }),
    ),
    write_access: t.ReadonlyOptional(
      t.UnionEnum(['full_write', 'comment_only'], {
        example: 'full_write',
        description: 'Whether the member has full access or comment-only access to the project.',
        readOnly: true,
        default: undefined,
      }),
    ),
  }),
])

export const ProjectPortfolioSettingCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'project_portfolio_setting',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    project: t.Optional(
      t.Intersect([ProjectCompactSchema, t.Object({})], {
        description: 'The project associated with this setting.',
      }),
    ),
    portfolio: t.Optional(
      t.Intersect([PortfolioCompactSchema, t.Object({})], {
        description: 'The portfolio associated with this setting.',
      }),
    ),
    is_access_control_inherited: t.Optional(
      t.Boolean({
        example: true,
        description: 'When true, the portfolio members gain access to the project.',
      }),
    ),
  },
  {
    description:
      'A project portfolio setting represents the relationship between a project and a portfolio, including configuration such as access control inheritance.',
  },
)

export const ProjectPortfolioSettingResponseSchema = t.Intersect([
  ProjectPortfolioSettingCompactSchema,
  t.Object({
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this project portfolio setting was created.',
        readOnly: true,
      }),
    ),
  }),
])

export const ProjectPortfolioSettingUpdateRequestSchema = t.Object({
  is_access_control_inherited: t.Optional(
    t.Boolean({
      example: true,
      description: 'When true, the portfolio members gain access to the project.',
    }),
  ),
})

export const ProjectRequestSchema = t.Intersect([
  ProjectBaseSchema,
  t.Object({
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
        {
          example: { '5678904321': 'On Hold', '4578152156': 'Not Started' },
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        },
      ),
    ),
    html_custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
        {
          example: {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        },
      ),
    ),
    followers: t.Optional(
      t.String({
        example: '12345,23456',
        description:
          '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
      }),
    ),
    owner: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The current owner of the project, may be null.',
        }),
        t.Null(),
      ]),
    ),
    team: t.Optional(
      t.String({
        example: '12345',
        description:
          '*Deprecated:* The team to share this project with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` to share a project with a team after creation.',
        deprecated: true,
      }),
    ),
    workspace: t.Optional(t.String({ example: '12345', description: 'The `gid` of a workspace.' })),
    custom_type: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          readOnly: false,
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const ProjectUpdateRequestSchema = t.Intersect([
  ProjectBaseSchema,
  t.Object({
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
        {
          example: { '5678904321': 'On Hold', '4578152156': 'Not Started' },
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        },
      ),
    ),
    html_custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
        {
          example: {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        },
      ),
    ),
    followers: t.Optional(
      t.String({
        example: '12345,23456',
        description:
          '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
      }),
    ),
    owner: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The current owner of the project, may be null.',
        }),
        t.Null(),
      ]),
    ),
    team: t.Optional(
      t.String({
        example: '12345',
        description:
          '*Deprecated:* Updating the team a project is shared with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` instead to manage team sharing.',
        deprecated: true,
      }),
    ),
    custom_type: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          readOnly: false,
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const ProjectResponseSchema = t.Intersect([
  ProjectBaseSchema,
  t.Object({
    custom_fields: t.ReadonlyOptional(
      t.Array(CustomFieldCompactSchema, {
        description:
          'Array of custom field values applied directly to the project itself. These represent the values set on the project, not the fields available for tasks in the project.',
        readOnly: true,
      }),
    ),
    completed: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: 'True if the project is currently marked complete, false if not.',
        readOnly: true,
      }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2012-02-22T02:06:58.147Z',
          description:
            'The time at which this project was completed, or null if the project is not completed.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    completed_by: t.Optional(t.Intersect([UserCompactSchema, t.Unknown()])),
    followers: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description:
          'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        readOnly: true,
      }),
    ),
    owner: t.Optional(
      t.Intersect([UserCompactSchema, t.Union([t.Object({}), t.Null()])], {
        description: 'The current owner of the project, may be null.',
      }),
    ),
    team: t.Optional(
      t.Intersect([
        TeamCompactSchema,
        t.Object({}, { description: 'The team that this project is shared with.' }),
      ]),
    ),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/1/12345/project/123456789',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
    project_brief: t.Optional(
      t.Intersect([
        ProjectBriefCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                '[Opt In](/docs/inputoutput-options). The project brief associated with this project.',
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    created_from_template: t.Optional(
      t.Intersect([
        ProjectTemplateCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                '[Opt In](/docs/inputoutput-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time. If the workspace for your project is an organization, you must also supply a `team` in the request body.',
            readOnly: true,
          },
        ),
      ]),
    ),
    custom_type: t.Optional(t.Intersect([CustomTypeCompactSchema, t.Unknown()])),
  }),
])

export const ProjectSectionInsertRequestSchema = t.Object({
  section: t.String({ example: '321654', description: 'The section to reorder.' }),
  before_section: t.Optional(
    t.String({
      example: '86420',
      description:
        'Insert the given section immediately before the section specified by this parameter.',
    }),
  ),
  after_section: t.Optional(
    t.String({
      example: '987654',
      description:
        'Insert the given section immediately after the section specified by this parameter.',
    }),
  ),
})

export const ProjectStatusRequestSchema = t.Intersect([ProjectStatusBaseSchema, t.Object({})])

export const DateVariableCompactSchema = t.Object({
  gid: t.ReadonlyOptional(
    t.String({
      example: '1',
      description:
        'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
      readOnly: true,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({
      example: 'Start Date',
      description: 'The name of the date variable.',
      readOnly: true,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      example: 'Choose a start date for your project.',
      description:
        'The description of what the date variable is used for when instantiating a project.',
      readOnly: true,
    }),
  ),
})

export const TemplateRoleSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'task', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(t.String({ example: 'Designer', description: 'Name of the template role.' })),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const ProjectTemplateBaseSchema = t.Intersect([
  ProjectTemplateCompactSchema,
  t.Object({
    description: t.Optional(
      t.String({
        example: 'These are things we need to pack for a trip.',
        description: 'Free-form textual information associated with the project template',
      }),
    ),
    html_description: t.Optional(
      t.String({
        example: '<body>These are things we need to pack for a trip.</body>',
        description:
          'The description of the project template with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: false,
        description: 'True if the project template is public to its team.',
      }),
    ),
    owner: t.Optional(
      t.Intersect([UserCompactSchema, t.Union([t.Object({}), t.Null()])], {
        description: 'The current owner of the project template, may be null.',
      }),
    ),
    team: t.Optional(TeamCompactSchema),
    requested_dates: t.ReadonlyOptional(
      t.Array(DateVariableCompactSchema, {
        description:
          'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
        readOnly: true,
      }),
    ),
    color: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('dark-pink'),
            t.Literal('dark-green'),
            t.Literal('dark-blue'),
            t.Literal('dark-red'),
            t.Literal('dark-teal'),
            t.Literal('dark-brown'),
            t.Literal('dark-orange'),
            t.Literal('dark-purple'),
            t.Literal('dark-warm-gray'),
            t.Literal('light-pink'),
            t.Literal('light-green'),
            t.Literal('light-blue'),
            t.Literal('light-red'),
            t.Literal('light-teal'),
            t.Literal('light-brown'),
            t.Literal('light-orange'),
            t.Literal('light-purple'),
            t.Literal('light-warm-gray'),
            t.Null(),
          ],
          { example: 'light-green', description: 'Color of the project template.' },
        ),
        t.Null(),
      ]),
    ),
    requested_roles: t.Optional(
      t.Array(TemplateRoleSchema, {
        description:
          'Array of template roles in this project template. User Ids can be provided for these variables when instantiating a project to assign template tasks to the user.',
      }),
    ),
  }),
])

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export const DateVariableRequestSchema = t.Object({
  gid: t.Optional(
    t.String({
      example: '1',
      description:
        'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
    }),
  ),
  value: t.Optional(
    t.Union([
      t.Date({
        example: '2022-01-01',
        description:
          'The date with which the date variable should be replaced when instantiating a project. This takes a date with `YYYY-MM-DD` format.',
      }),
      t.Null(),
    ]),
  ),
})

export const RequestedRoleRequestSchema = t.Object({
  gid: t.Optional(
    t.String({
      example: '1',
      description: 'Globally unique identifier of the template role in the project template.',
    }),
  ),
  value: t.Optional(
    t.String({
      example: '123',
      description:
        'A string identifying a user that should be assigned to the template role. This can either be the string "me", an email, or the gid of a user.',
    }),
  ),
})

export const ProjectTemplateInstantiateProjectRequestSchema = t.Object({
  name: t.String({ example: 'New Project Name', description: 'The name of the new project.' }),
  team: t.Optional(
    t.String({
      example: '12345',
      description:
        '*Optional*. Sets the team of the new project. If the project template exists in an _organization_, you may specify a value for `team`. If no value is provided then it defaults to the same team as the project template.',
    }),
  ),
  public: t.Optional(
    t.Boolean({
      example: true,
      description: '*Deprecated:* new integrations use `privacy_setting` instead.',
      deprecated: true,
    }),
  ),
  privacy_setting: t.Optional(
    t.UnionEnum(['public_to_workspace', 'private_to_team', 'private'], {
      example: 'public_to_workspace',
      description:
        'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
      default: undefined,
    }),
  ),
  is_strict: t.Optional(
    t.Boolean({
      example: true,
      description:
        '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
    }),
  ),
  requested_dates: t.Optional(
    t.Array(DateVariableRequestSchema, {
      description:
        '*Conditional*. Array of mappings of date variables to calendar dates. This property is required in the instantiation request if the project template includes dates (e.g., a start date on a task).',
    }),
  ),
  requested_roles: t.Optional(
    t.Array(RequestedRoleRequestSchema, {
      description: 'Array of mappings of template roles to users.',
    }),
  ),
})

export const ProjectSaveAsTemplateRequestSchema = t.Object({
  name: t.String({
    example: 'New Project Template',
    description: 'The name of the new project template.',
  }),
  team: t.Optional(
    t.String({
      example: '12345',
      description:
        'Sets the team of the new project template. If the project exists in an organization, specify team and not workspace.',
    }),
  ),
  workspace: t.Optional(
    t.String({
      example: '12345',
      description:
        'Sets the workspace of the new project template. Only specify workspace if the project exists in a workspace.',
    }),
  ),
  public: t.Boolean({
    example: true,
    description: 'Sets the project template to public to its team.',
  }),
})

export const RuleTriggerRequestSchema = t.Object({
  resource: t.String({
    example: '12345',
    description:
      'The ID of the resource. For the duration of the beta, this resource is always a task, and this task must exist in the project in which the rule is created.',
  }),
  action_data: t.Object(
    {},
    {
      example: { jira_ticket_name: 'Test', jira_ticket_id: '123' },
      description:
        'The dynamic keys and values of the request. These fields are intended to be used in the action for the rule associated with this trigger.',
    },
  ),
})

export const RuleTriggerResponseSchema = t.Object({
  message: t.Optional(
    t.String({
      example: 'Successfully saved the payload and ran the rule',
      description: 'Message providing more detail about the result',
    }),
  ),
})

export const RemoveCustomFieldSettingRequestSchema = t.Object({
  custom_field: t.String({
    example: '14916',
    description: 'The custom field to remove from this portfolio.',
  }),
})

export const RemoveFollowersRequestSchema = t.Object({
  followers: t.String({
    example: '521621,621373',
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  }),
})

export const RemoveMembersRequestSchema = t.Object({
  members: t.String({
    example: '521621,621373',
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  }),
})

export const ResourceExportFiltersSchema = t.Object(
  {
    'assigned_by.any': t.Optional(
      t.Array(t.String({ example: '12345' }), {
        description:
          'Filter by the users who assigned the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
      }),
    ),
    'assignee.any': t.Optional(
      t.Array(t.String({ example: '12345' }), {
        description:
          'Filter by the users who are assigned to the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
      }),
    ),
    'commented_on_by.any': t.Optional(
      t.Array(t.String({ example: '12345' }), {
        description:
          'Filter by the users who commented on the resource. This array accepts a list of user GIDs.',
      }),
    ),
    'created_at.after': t.Optional(
      t.Date({
        example: '2023-01-01T00:00:00Z',
        description: 'Filter results to resources created after a specified date and time.',
      }),
    ),
    'created_at.before': t.Optional(
      t.Date({
        example: '2023-01-01T00:00:00Z',
        description: 'Filter results to resources created before a specified date and time.',
      }),
    ),
    'created_by.any': t.Optional(
      t.Array(t.String({ example: '12345' }), {
        description:
          'Filter by the users who created the resource. This array accepts a list of user GIDs.',
      }),
    ),
    'followers.any': t.Optional(
      t.Array(t.String({ example: '12345' }), {
        description:
          'Filter by the users who are following the resource. This array accepts a list of user GIDs.',
      }),
    ),
    'liked_by.any': t.Optional(
      t.Array(t.String({ example: '12345' }), {
        description:
          'Filter by the users who liked the resource. This array accepts a list of user GIDs.',
      }),
    ),
    'modified_at.after': t.Optional(
      t.Date({
        example: '2023-01-01T00:00:00Z',
        description: 'Filter results to resources modified after a specified date and time.',
      }),
    ),
    'modified_at.before': t.Optional(
      t.Date({
        example: '2023-01-01T00:00:00Z',
        description: 'Filter results to resources modified before a specified date and time.',
      }),
    ),
  },
  {
    description:
      'Filters to apply to a resource that will be exported. These filters can be used to narrow down the resources that are included in the export.',
  },
)

export const ResourceExportRequestParameterSchema = t.Object({
  resource_type: t.Optional(
    t.String({
      example: 'task',
      description: 'The type of the resource to be exported. This can be a task, team, or message.',
    }),
  ),
  filters: t.Optional(ResourceExportFiltersSchema),
  fields: t.Optional(
    t.Array(t.String({ example: 'gid' }), {
      description:
        'An array of fields to include for the resource type. If not provided, all non-optional fields for the resource type will be included. This conforms to the fields optional parameter available for all Asana endpoints which is documented [here](https://developers.asana.com/docs/inputoutput-options)',
    }),
  ),
})

export const ResourceExportRequestSchema = t.Object(
  {
    workspace: t.Optional(t.String({ example: '12345', description: 'Gid of a workspace.' })),
    export_request_parameters: t.Optional(
      t.Array(ResourceExportRequestParameterSchema, {
        description:
          'An object containing the parameters for the export request. The keys of this object are the GIDs of the resources to be exported. The values are objects with additional parameters for each resource.',
      }),
    ),
  },
  {
    description:
      'A *resource_export* request starts a job to bulk export objects for one or more resources.',
  },
)

export const ResourceExportResponseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'job', description: 'The base type of this resource.', readOnly: true }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.String({
        example: 'export_request',
        description:
          'A *resource_export* object represents a request to bulk export objects for one or more resources.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['not_started', 'in_progress', 'succeeded', 'failed'], {
        example: 'succeeded',
        description: 'The current status of this job.',
        readOnly: true,
        default: undefined,
      }),
    ),
    new_resource_export: t.Optional(ResourceExportCompactSchema),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const GraphExportRequestSchema = t.Object(
  {
    parent: t.Optional(
      t.String({
        example: '181636',
        description: 'Globally unique ID of the parent object: goal, project, portfolio, or team.',
      }),
    ),
  },
  {
    description:
      'A *graph_export* request starts a job to export data starting from a parent object.',
  },
)

export const GraphExportResponseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'job', description: 'The base type of this resource.', readOnly: true }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.String({
        example: 'graph_export_request',
        description:
          'A *graph_export* object represents a request to export the data starting from a parent object',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['not_started', 'in_progress', 'succeeded', 'failed'], {
        example: 'succeeded',
        description: 'The current status of this job.',
        readOnly: true,
        default: undefined,
      }),
    ),
    new_graph_export: t.Optional(GraphExportCompactSchema),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const RateCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'rate', description: 'The base type of this resource.', readOnly: true }),
    ),
    parent: t.Optional(ProjectCompactSchema),
    resource: t.Optional(UserCompactSchema),
    rate: t.Optional(t.Number({ example: 100, description: 'The monetary value of the rate.' })),
    currency_code: t.ReadonlyOptional(
      t.String({
        example: 'USD',
        description: 'The currency code of the rate, set at the domain level.',
        readOnly: true,
      }),
    ),
    created_by: t.ReadonlyOptional(UserCompactSchema),
  },
  {
    description:
      'A *rate* is a monetary value assigned to a resource - `user` or `placeholder` - for a given `parent` object.',
  },
)

export const RateBaseSchema = RateCompactSchema

export const RateRequestSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'task', description: 'The base type of this resource.', readOnly: true }),
    ),
    parent: t.String({
      example: '12345',
      description: 'Globally unique ID of the parent object: project.',
    }),
    resource: t.String({
      example: '12345',
      description: 'Globally unique ID of the resource object: user or placeholder.',
    }),
    rate: t.Number({ example: 100, description: 'The monetary value of the rate.' }),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const RateUpdateRequestSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'task', description: 'The base type of this resource.', readOnly: true }),
    ),
    rate: t.Optional(t.Number({ example: 100, description: 'The monetary value of the rate.' })),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const RateResponseSchema = t.Intersect([RateCompactSchema, t.Object({})])

export const PlaceholderCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'user', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ example: 'Greg-Placeholder Sanchez', description: "The placeholder's name." }),
    ),
  },
  {
    description:
      'A *placeholder* object represents a placeholder in Asana that can be used to represent a placeholder user.',
  },
)

export const PlaceholderRateCompactSchema = t.Intersect([
  RateCompactSchema,
  t.Object({ resource: t.Optional(PlaceholderCompactSchema) }),
])

export const RateOrPlaceholderCompactSchema = t.Union([
  RateCompactSchema,
  PlaceholderRateCompactSchema,
])

export const SectionBaseSchema = SectionCompactSchema

export const SectionRequestSchema = t.Object({
  name: t.String({
    example: 'Next Actions',
    description: 'The text to be displayed as the section name. This cannot be an empty string.',
  }),
  insert_before: t.Optional(
    t.String({
      example: '86420',
      description:
        'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
    }),
  ),
  insert_after: t.Optional(
    t.String({
      example: '987654',
      description:
        'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
    }),
  ),
})

export const SectionResponseSchema = t.Intersect([
  SectionCompactSchema,
  t.Object({
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    project: t.Optional(ProjectCompactSchema),
    projects: t.ReadonlyOptional(
      t.Array(ProjectCompactSchema, {
        description: '*Deprecated - please use project instead*',
        readOnly: true,
      }),
    ),
  }),
])

export const SectionTaskInsertRequestSchema = t.Object({
  task: t.String({ example: '123456', description: 'The task to add to this section.' }),
  insert_before: t.Optional(
    t.String({
      example: '86420',
      description:
        'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
    }),
  ),
  insert_after: t.Optional(
    t.String({
      example: '987654',
      description:
        'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
    }),
  ),
})

export const StatusUpdateBaseSchema = t.Intersect([
  StatusUpdateCompactSchema,
  t.Object({
    text: t.String({
      example: 'The project is moving forward according to plan...',
      description: 'The text content of the status update.',
    }),
    html_text: t.Optional(
      t.String({
        example: '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        description:
          '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
      }),
    ),
    status_type: t.UnionEnum(
      [
        'on_track',
        'at_risk',
        'off_track',
        'on_hold',
        'complete',
        'achieved',
        'partial',
        'missed',
        'dropped',
      ],
      {
        description:
          'The type associated with the status update. This represents the current state of the object this object is on.\n\nThe valid values for `status_type` depend on the parent of the status update:\n- Projects: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Portfolios: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Goals: `on_track`, `at_risk`, `off_track`, `achieved`, `partial`, `missed`, `dropped`.',
        default: undefined,
      },
    ),
  }),
])

export const StatusUpdateRequestSchema = t.Intersect([
  StatusUpdateBaseSchema,
  t.Object({
    parent: t.String({
      description:
        'The id of parent to send this status update to. This can be a project, goal or portfolio.',
    }),
  }),
])

export const ReactionSummaryItemCompactSchema = t.Object(
  {
    emoji_base: t.Optional(
      t.String({ example: '👎', description: 'The emoji base character used in the reaction.' }),
    ),
    variant: t.Optional(
      t.String({ example: '👎🏼', description: 'The full emoji string used in the reaction.' }),
    ),
    count: t.Optional(
      t.Number({
        example: 1,
        description: 'The number of reactions with the emoji variant on the object.',
      }),
    ),
    reacted: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the current user has reacted with the emoji variant on the object.',
      }),
    ),
  },
  { description: 'A summary of an emoji reaction on an object.' },
)

export const StatusUpdateResponseSchema = t.Intersect([
  StatusUpdateBaseSchema,
  t.Object({
    author: t.Optional(UserCompactSchema),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    created_by: t.Optional(UserCompactSchema),
    hearted: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          '*Deprecated - please use liked instead* True if the status is hearted by the authorized user, false if not.',
        readOnly: true,
      }),
    ),
    hearts: t.ReadonlyOptional(
      t.Array(LikeSchema, {
        description:
          '*Deprecated - please use likes instead* Array of likes for users who have hearted this status.',
        readOnly: true,
      }),
    ),
    liked: t.Optional(
      t.Boolean({
        example: true,
        description: 'True if the status is liked by the authorized user, false if not.',
      }),
    ),
    likes: t.ReadonlyOptional(
      t.Array(LikeSchema, {
        description: 'Array of likes for users who have liked this status.',
        readOnly: true,
      }),
    ),
    reaction_summary: t.ReadonlyOptional(
      t.Array(ReactionSummaryItemCompactSchema, {
        description: 'Summary of emoji reactions on this status.',
        readOnly: true,
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the status.*',
        readOnly: true,
      }),
    ),
    num_hearts: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description:
          '*Deprecated - please use likes instead* The number of users who have hearted this status.',
        readOnly: true,
      }),
    ),
    num_likes: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The number of users who have liked this status.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(
      t.Intersect([
        ProjectCompactSchema,
        t.Object(
          {},
          {
            description:
              'The parent of the status update. This can be a project, goal or portfolio, and indicates that this status was sent on that object.',
          },
        ),
      ]),
    ),
  }),
])

export const StoryBaseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'story',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.String({
        example: 'comment_added',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        readOnly: true,
      }),
    ),
    text: t.Optional(
      t.String({
        example: 'This is a comment.',
        description: 'The plain text of the comment to add. Cannot be used with html_text.',
      }),
    ),
    html_text: t.Optional(
      t.String({
        example: '<body>This is a comment.</body>',
        description:
          '[Opt In](/docs/inputoutput-options). HTML formatted text for a comment. This will not include the name of the creator. See [rich text](/docs/rich-text).',
      }),
    ),
    is_pinned: t.Optional(
      t.Boolean({
        example: false,
        description: '*Conditional*. Whether the story should be pinned on the resource.',
      }),
    ),
    sticker_name: t.Optional(
      t.UnionEnum(
        [
          'green_checkmark',
          'people_dancing',
          'dancing_unicorn',
          'heart',
          'party_popper',
          'people_waving_flags',
          'splashing_narwhal',
          'trophy',
          'yeti_riding_unicorn',
          'celebrating_people',
          'determined_climbers',
          'phoenix_spreading_love',
        ],
        {
          example: 'dancing_unicorn',
          description: 'The name of the sticker in this story. `null` if there is no sticker.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A story represents an activity associated with an object in the Asana system.' },
)

export const StoryRequestSchema = StoryBaseSchema

export const TaskStoryCreateRequestSchema = t.Intersect([
  StoryBaseSchema,
  t.Object({
    parent_comment: t.Optional(
      t.String({
        example: '12345',
        description:
          'The GID of the top-level comment envelope to reply to, exposed as `comment_gid` on story reads. This is not the story `gid`. Retrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid`. The parent must belong to the task in the request URL and must not itself be a reply. Works with either `text` or `html_text`. Omit this input to create a top-level comment.',
      }),
    ),
  }),
])

export const StoryResponseDatesSchema = t.Object(
  {
    start_on: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-14',
          description:
            'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
        }),
        t.Null(),
      ]),
    ),
    due_at: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-15T02:06:58.158Z',
          description:
            'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
        }),
        t.Null(),
      ]),
    ),
    due_on: t.Optional(
      t.Date({
        example: '2019-09-15',
        description:
          'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
      }),
    ),
  },
  { description: '*Conditional*', readOnly: true },
)

export const TagCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'tag', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(
      t.String({
        example: 'Stuff to buy',
        description:
          'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
      }),
    ),
  },
  {
    description:
      'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
  },
)

export const StoryResponseSchema = t.Intersect([
  StoryBaseSchema,
  t.Object({
    comment_gid: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    anchor_gid: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(UserCompactSchema),
    type: t.ReadonlyOptional(
      t.UnionEnum(['comment', 'system'], {
        example: 'comment',
        readOnly: true,
        default: undefined,
      }),
    ),
    is_editable: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: '*Conditional*. Whether the text of the story can be edited after creation.',
        readOnly: true,
      }),
    ),
    is_edited: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: '*Conditional*. Whether the text of the story has been edited after creation.',
        readOnly: true,
      }),
    ),
    hearted: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          '*Deprecated - please use likes instead*\n*Conditional*. True if the story is hearted by the authorized user, false if not.',
        readOnly: true,
      }),
    ),
    hearts: t.ReadonlyOptional(
      t.Array(LikeSchema, {
        description:
          '*Deprecated - please use likes instead*\n\n*Conditional*. Array of likes for users who have hearted this story.',
        readOnly: true,
      }),
    ),
    num_hearts: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description:
          '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
        readOnly: true,
      }),
    ),
    liked: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          '*Conditional*. True if the story is liked by the authorized user, false if not.',
        readOnly: true,
      }),
    ),
    likes: t.ReadonlyOptional(
      t.Array(LikeSchema, {
        description: '*Conditional*. Array of likes for users who have liked this story.',
        readOnly: true,
      }),
    ),
    num_likes: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: '*Conditional*. The number of users who have liked this story.',
        readOnly: true,
      }),
    ),
    reaction_summary: t.ReadonlyOptional(
      t.Array(ReactionSummaryItemCompactSchema, {
        description: 'Summary of emoji reactions on this story.',
        readOnly: true,
      }),
    ),
    previews: t.ReadonlyOptional(
      t.Array(PreviewSchema, {
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>attachments:read</code></p>\n\n*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
        readOnly: true,
      }),
    ),
    old_name: t.Optional(
      t.String({
        example: 'This was the old name',
        description: '*Conditional* The previous name of the task before a name change.',
      }),
    ),
    new_name: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'This is the new name',
          description: '*Conditional* The updated name of the task after a name change.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    old_dates: t.Optional(StoryResponseDatesSchema),
    new_dates: t.Optional(StoryResponseDatesSchema),
    old_resource_subtype: t.ReadonlyOptional(
      t.String({ example: 'default_task', description: '*Conditional*', readOnly: true }),
    ),
    new_resource_subtype: t.ReadonlyOptional(
      t.String({ example: 'milestone', description: '*Conditional*', readOnly: true }),
    ),
    story: t.ReadonlyOptional(StoryCompactSchema),
    assignee: t.ReadonlyOptional(UserCompactSchema),
    follower: t.ReadonlyOptional(UserCompactSchema),
    old_section: t.ReadonlyOptional(SectionCompactSchema),
    new_section: t.ReadonlyOptional(SectionCompactSchema),
    task: t.ReadonlyOptional(TaskCompactSchema),
    project: t.ReadonlyOptional(ProjectCompactSchema),
    tag: t.ReadonlyOptional(TagCompactSchema),
    custom_field: t.ReadonlyOptional(CustomFieldCompactSchema),
    old_text_value: t.ReadonlyOptional(
      t.String({
        example: 'This was the old text',
        description: '*Conditional* The previous value of a text-type field before it was updated.',
        readOnly: true,
      }),
    ),
    new_text_value: t.ReadonlyOptional(
      t.String({
        example: 'This is the new text',
        description: '*Conditional* The new value of a text-type field after it was updated.',
        readOnly: true,
      }),
    ),
    old_number_value: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description:
            '*Conditional* The previous value of a number-type custom field before the update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    new_number_value: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: '*Conditional* The new value of a number-type custom field after the update.',
        readOnly: true,
      }),
    ),
    old_enum_value: t.ReadonlyOptional(EnumOptionSchema),
    new_enum_value: t.ReadonlyOptional(EnumOptionSchema),
    old_date_value: t.ReadonlyOptional(
      t.Intersect([StoryResponseDatesSchema, t.Unknown()], { readOnly: true }),
    ),
    new_date_value: t.ReadonlyOptional(
      t.Intersect([StoryResponseDatesSchema, t.Unknown()], { readOnly: true }),
    ),
    old_people_value: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description: '*Conditional*. The old value of a people custom field story.',
        readOnly: true,
      }),
    ),
    new_people_value: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description: '*Conditional*. The new value of a people custom field story.',
        readOnly: true,
      }),
    ),
    old_multi_enum_values: t.ReadonlyOptional(
      t.Array(EnumOptionSchema, {
        description: '*Conditional*. The old value of a multi-enum custom field story.',
        readOnly: true,
      }),
    ),
    new_multi_enum_values: t.ReadonlyOptional(
      t.Array(EnumOptionSchema, {
        description: '*Conditional*. The new value of a multi-enum custom field story.',
        readOnly: true,
      }),
    ),
    new_approval_status: t.ReadonlyOptional(
      t.String({
        example: 'approved',
        description: '*Conditional*. The new value of approval status.',
        readOnly: true,
      }),
    ),
    old_approval_status: t.ReadonlyOptional(
      t.String({
        example: 'pending',
        description: '*Conditional*. The old value of approval status.',
        readOnly: true,
      }),
    ),
    duplicate_of: t.ReadonlyOptional(TaskCompactSchema),
    duplicated_from: t.ReadonlyOptional(TaskCompactSchema),
    dependency: t.ReadonlyOptional(TaskCompactSchema),
    source: t.ReadonlyOptional(
      t.UnionEnum(['web', 'email', 'mobile', 'api', 'unknown'], {
        example: 'web',
        description: 'The component of the Asana product the user used to trigger the story.',
        readOnly: true,
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Intersect([
        TaskCompactSchema,
        t.Object(
          {},
          {
            description: 'The object this story is associated with. Currently may only be a task.',
            readOnly: true,
          },
        ),
      ]),
    ),
  }),
])

export const RecordItemBaseSchema = RecordItemCompactSchema

export const RecordItemRequestSchema = t.Intersect([
  RecordItemCompactSchema,
  t.Object({
    table: t.String({
      example: '1337',
      description: 'The table in which this record will be created.',
    }),
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
        {
          example: { '5678904321': 'On Hold', '4578152156': 'Not Started' },
          description:
            "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
        },
      ),
    ),
    unique_fingerprint: t.Optional(
      t.String({
        example: 'sfdc-opportunity-0061',
        description:
          'An optional client-provided identifier used to deduplicate record creation within a table. If a record already exists in the table with the same `unique_fingerprint`, the request fails with a `409 Conflict` error rather than creating a duplicate.',
      }),
    ),
    default_access_level: t.Optional(
      t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
        example: 'viewer',
        description:
          "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
        default: undefined,
      }),
    ),
  }),
])

export const RecordItemUpdateRequestSchema = t.Object({
  name: t.Optional(t.String({ example: 'Q3 renewal', description: 'The name of the record.' })),
  default_access_level: t.Optional(
    t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
      example: 'viewer',
      description:
        "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
      default: undefined,
    }),
  ),
  custom_fields: t.Optional(
    t.Record(
      t.String(),
      t.String({
        description:
          '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      }),
      {
        description:
          "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
      },
    ),
  ),
})

export const RecordItemResponseSchema = t.Intersect([
  RecordItemCompactSchema,
  t.Object({
    table: t.Optional(t.Intersect([TableCompactSchema, t.Unknown()])),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object({}, { description: 'The workspace this record belongs to.', readOnly: true }),
      ]),
    ),
    custom_fields: t.Optional(
      t.Array(CustomFieldResponseSchema, {
        description: 'Array of custom field values applied to the record.',
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this record was last modified.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    deleted_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description:
            'The time at which this resource was deleted, or null if it has not been deleted.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(UserCompactSchema),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/resource/123',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
    comment_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'The number of comments on the record.',
        readOnly: true,
      }),
    ),
    is_in_archived_table: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: "True if the record's table is archived, false if not.",
        readOnly: true,
      }),
    ),
    default_access_level: t.Optional(
      t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
        example: 'viewer',
        description:
          "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
        default: undefined,
      }),
    ),
  }),
])

export const TableBaseSchema = TableCompactSchema

export const TableRequestSchema = t.Intersect([
  TableCompactSchema,
  t.Object({
    workspace: t.String({
      example: '1331',
      description:
        '*Create-only*. The workspace or organization in which this table will be created. Once created, tables cannot be moved to a different workspace.',
    }),
  }),
])

export const TableUpdateRequestSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'Vendor contracts', description: 'The name of the table.' }),
  ),
  default_access_level: t.Optional(
    t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
      example: 'viewer',
      description:
        'The default access level for users who join or are added as members of the table.',
      default: undefined,
    }),
  ),
})

export const CustomFieldTableSettingCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'custom_field_setting',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A *custom field table setting* represents the many-to-many join of a custom field and a table, storing information relevant to that particular pairing.',
  },
)

export const CustomFieldTableSettingBaseSchema = CustomFieldTableSettingCompactSchema

export const CustomFieldTableSettingResponseSchema = t.Intersect([
  CustomFieldTableSettingCompactSchema,
  t.Object({
    custom_field: t.Optional(
      t.Intersect([
        CustomFieldCompactSchema,
        t.Object(
          {},
          { description: 'The custom field that is applied to the table.', readOnly: true },
        ),
      ]),
    ),
    is_important: t.ReadonlyOptional(
      t.Boolean({
        description:
          '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a table.',
        readOnly: true,
      }),
    ),
  }),
])

export const TableResponseSchema = t.Intersect([
  TableCompactSchema,
  t.Object({
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this table was last modified.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Create-only*. The workspace or organization this table is associated with. Once created, tables cannot be moved to a different workspace. This attribute can only be specified at creation time.',
            readOnly: true,
          },
        ),
      ]),
    ),
    custom_field_settings: t.ReadonlyOptional(
      t.Array(CustomFieldTableSettingResponseSchema, {
        description:
          'Array of custom field definitions that are enabled for the table. These represent which custom fields are available to records in the table, but do not include any values.',
        readOnly: true,
      }),
    ),
    default_access_level: t.Optional(
      t.UnionEnum(['admin', 'editor', 'commenter', 'viewer'], {
        example: 'viewer',
        description:
          'The default access level for users who join or are added as members of the table.',
        default: undefined,
      }),
    ),
  }),
])

export const TagBaseSchema = t.Intersect([
  TagCompactSchema,
  t.Object({
    color: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('dark-pink'),
            t.Literal('dark-green'),
            t.Literal('dark-blue'),
            t.Literal('dark-red'),
            t.Literal('dark-teal'),
            t.Literal('dark-brown'),
            t.Literal('dark-orange'),
            t.Literal('dark-purple'),
            t.Literal('dark-warm-gray'),
            t.Literal('light-pink'),
            t.Literal('light-green'),
            t.Literal('light-blue'),
            t.Literal('light-red'),
            t.Literal('light-teal'),
            t.Literal('light-brown'),
            t.Literal('light-orange'),
            t.Literal('light-purple'),
            t.Literal('light-warm-gray'),
            t.Null(),
          ],
          { example: 'light-green', description: 'Color of the tag.' },
        ),
        t.Null(),
      ]),
    ),
    notes: t.Optional(
      t.String({
        example: 'Mittens really likes the stuff from Humboldt.',
        description:
          'Free-form textual information associated with the tag (i.e. its description).',
      }),
    ),
  }),
])

export const TagCreateTagForWorkspaceRequestSchema = t.Intersect([
  TagBaseSchema,
  t.Object({
    followers: t.Optional(
      t.Array(t.String(), {
        example: ['12345', '42563'],
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      }),
    ),
  }),
])

export const TagBaseRequestSchema = TagBaseSchema

export const TagCreateRequestSchema = t.Intersect([
  TagBaseSchema,
  t.Object({
    followers: t.Optional(
      t.Array(t.String(), {
        example: ['12345', '42563'],
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      }),
    ),
    workspace: t.Optional(t.String({ example: '12345', description: 'Gid of an object.' })),
  }),
])

export const TagUpdateRequestSchema = TagBaseSchema

export const TagResponseSchema = t.Intersect([
  TagBaseSchema,
  t.Object({
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    followers: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description: 'Array of users following this tag.',
        readOnly: true,
      }),
    ),
    workspace: t.Optional(WorkspaceCompactSchema),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/resource/123456789/list',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
  }),
])

export const TaskAddFollowersRequestSchema = t.Object({
  followers: t.Array(t.String(), {
    example: ['13579', '321654'],
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  }),
})

export const TaskAddProjectRequestSchema = t.Object({
  project: t.String({ example: '13579', description: 'The project to add the task to.' }),
  insert_after: t.Optional(
    t.Union([
      t.String({
        example: '124816',
        description:
          'A task in the project to insert the task after, or `null` to insert at the beginning of the list. When used with `section`, `null` will insert at the beginning of the specified section, otherwise the task must be in the specified section.',
      }),
      t.Null(),
    ]),
  ),
  insert_before: t.Optional(
    t.Union([
      t.String({
        example: '432134',
        description:
          'A task in the project to insert the task before, or `null` to insert at the end of the list. When used with `section`, `null` will insert at the end of the specified section, otherwise the task must be in the specified section.',
      }),
      t.Null(),
    ]),
  ),
  section: t.Optional(
    t.Union([
      t.String({
        example: '987654',
        description:
          'A section in the project to insert the task into. The task will be inserted at the bottom of the section unless combined with `insert_before: null` (end of section) or `insert_after: null` (beginning of section). Can also be combined with non-null `insert_before` or `insert_after` to position relative to a task within the section.',
      }),
      t.Null(),
    ]),
  ),
})

export const TaskAddTagRequestSchema = t.Object({
  tag: t.String({ example: '13579', description: "The tag's gid to add to the task." }),
})

export const TaskBaseSchema = t.Intersect([
  TaskCompactSchema,
  t.Object({
    approval_status: t.Optional(
      t.UnionEnum(['pending', 'approved', 'rejected', 'changes_requested'], {
        example: 'pending',
        description:
          '*Conditional* Reflects the approval status of this task. This field is kept in sync with `completed`, meaning `pending` translates to false while `approved`, `rejected`, and `changes_requested` translate to true. If you set completed to true, this field will be set to `approved`.',
        default: undefined,
      }),
    ),
    assignee_status: t.Optional(
      t.UnionEnum(['today', 'upcoming', 'later', 'new', 'inbox'], {
        example: 'upcoming',
        description:
          '*Deprecated* Scheduling status of this task for the user it is assigned to. This field can only be set if the assignee is non-null. Setting this field to "inbox" or "upcoming" inserts it at the top of the section, while the other options will insert at the bottom.',
        default: undefined,
      }),
    ),
    assigned_by: t.Optional(t.Intersect([UserCompactSchema, t.Unknown()])),
    completed: t.Optional(
      t.Boolean({
        example: false,
        description: 'True if the task is currently marked complete, false if not.',
      }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2012-02-22T02:06:58.147Z',
          description:
            'The time at which this task was completed, or null if the task is incomplete.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    completed_by: t.Optional(t.Intersect([UserCompactSchema, t.Unknown()])),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    dependencies: t.ReadonlyOptional(
      t.Array(AsanaResourceSchema, {
        description:
          '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
        readOnly: true,
      }),
    ),
    dependents: t.ReadonlyOptional(
      t.Array(AsanaResourceSchema, {
        description:
          '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
        readOnly: true,
      }),
    ),
    due_at: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-15T02:06:58.147Z',
          description:
            'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
        }),
        t.Null(),
      ]),
    ),
    due_on: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-15',
          description:
            'The localized date on which this task is due, or null if the task has no due date. This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`.',
        }),
        t.Null(),
      ]),
    ),
    external: t.Optional(
      t.Object(
        {
          gid: t.Optional(t.String({ example: '1234' })),
          data: t.Optional(t.String({ example: 'A blob of information.' })),
        },
        {
          example: { gid: 'my_gid', data: 'A blob of information' },
          description:
            '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In](/docs/inputoutput-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
        },
      ),
    ),
    html_notes: t.Optional(
      t.String({
        example: '<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>',
        description:
          '[Opt In](/docs/inputoutput-options). The notes of the text with formatting as HTML. See [rich text](/docs/rich-text).',
      }),
    ),
    hearted: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          '*Deprecated - please use liked instead* True if the task is hearted by the authorized user, false if not.',
        readOnly: true,
      }),
    ),
    hearts: t.ReadonlyOptional(
      t.Array(LikeSchema, {
        description:
          '*Deprecated - please use likes instead* Array of likes for users who have hearted this task.',
        readOnly: true,
      }),
    ),
    has_subtasks_date_mismatch: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          "[Opt In](/docs/inputoutput-options). True when one or more descendant subtasks have dates outside the task's own date range. This field reflects the latest computed rollup state and returns false when no rollup has been computed.",
        readOnly: true,
      }),
    ),
    is_rendered_as_separator: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          '[Opt In](/docs/inputoutput-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/reference/sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`. This parameter only applies to regular tasks with `resource_subtype` of `default_task`. Tasks with `resource_subtype` of `milestone`, `approval`, or custom task types will not have this property and cannot be rendered as separators.',
        readOnly: true,
      }),
    ),
    liked: t.Optional(
      t.Boolean({
        example: true,
        description: 'True if the task is liked by the authorized user, false if not.',
      }),
    ),
    likes: t.ReadonlyOptional(
      t.Array(LikeSchema, {
        description: 'Array of likes for users who have liked this task.',
        readOnly: true,
      }),
    ),
    memberships: t.ReadonlyOptional(
      t.Array(TaskMembershipSchema, {
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\n*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
        readOnly: true,
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The time at which this task was last modified.\n\nThe following conditions will change `modified_at`:\n\n- story is created on a task\n- story is trashed on a task\n- attachment is trashed on a task\n- task is assigned or unassigned\n- custom field value is changed\n- the task itself is trashed\n- Or if any of the following fields are updated:\n  - completed\n  - name\n  - due_date\n  - description\n  - attachments\n  - items\n  - schedule_status\n\nThe following conditions will _not_ change `modified_at`:\n\n- moving to a new container (project, portfolio, etc)\n- comments being added to the task (but the stories they generate\n  _will_ affect `modified_at`)',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Buy catnip',
        description:
          'Name of the task. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
      }),
    ),
    notes: t.Optional(
      t.String({
        example: 'Mittens really likes the stuff from Humboldt.',
        description:
          'Free-form textual information associated with the task (i.e. its description).',
      }),
    ),
    num_hearts: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description:
          '*Deprecated - please use likes instead* The number of users who have hearted this task.',
        readOnly: true,
      }),
    ),
    num_likes: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The number of users who have liked this task.',
        readOnly: true,
      }),
    ),
    num_subtasks: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: '[Opt In](/docs/inputoutput-options). The number of subtasks on this task.\n',
        readOnly: true,
      }),
    ),
    start_at: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-14T02:06:58.147Z',
          description:
            'Date and time on which work begins for the task, or null if the task has no start time. This takes an ISO 8601 date string in UTC and should not be used together with `start_on`.\n*Note: `due_at` must be present in the request when setting or unsetting the `start_at` parameter.*',
        }),
        t.Null(),
      ]),
    ),
    start_on: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-14',
          description:
            'The day on which work begins for the task , or null if the task has no start date. This takes a date with `YYYY-MM-DD` format and should not be used together with `start_at`.\n*Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter.*',
        }),
        t.Null(),
      ]),
    ),
    actual_time_minutes: t.ReadonlyOptional(
      t.Union([
        t.Number({
          example: 200,
          description:
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_entries:read</code></p>\n\nThis value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const TaskTemplateCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'task_template',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Packing list', description: 'Name of the task template.' }),
    ),
  },
  {
    description:
      'A *task template* is an object that allows new tasks to be created with a predefined setup.',
  },
)

export const TaskTemplateBaseSchema = TaskTemplateCompactSchema

export const TaskTemplateRecipeCompactSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'Bug Report',
      description: 'Name of the task that will be created from this template.',
    }),
  ),
  task_resource_subtype: t.Optional(
    t.UnionEnum(['default_task', 'milestone_task', 'approval_task'], {
      example: 'default_task',
      description: 'The subtype of the task that will be created from this template.',
      default: undefined,
    }),
  ),
})

export const TaskTemplateRecipeSchema = t.Intersect([
  TaskTemplateRecipeCompactSchema,
  t.Object({
    description: t.Optional(
      t.String({
        example: 'Please describe the bug you found and how to reproduce it.',
        description: 'Description of the task that will be created from this template.',
      }),
    ),
    html_description: t.Optional(
      t.String({
        example: 'Please describe the bug you found and how to reproduce it.',
        description:
          'HTML description of the task that will be created from this template. See [rich text](/docs/rich-text#reading-rich-text).',
      }),
    ),
    memberships: t.Optional(
      t.Array(ProjectCompactSchema, {
        description: 'Array of projects that the task created from this template will be added to',
      }),
    ),
    relative_start_on: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description:
            'The number of days after the task has been instantiated on which that the task will start',
        }),
        t.Null(),
      ]),
    ),
    relative_due_on: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description:
            'The number of days after the task has been instantiated on which that the task will be due',
        }),
        t.Null(),
      ]),
    ),
    due_time: t.Optional(
      t.Union([
        t.String({
          example: '13:15:00.000Z',
          description: 'The time of day that the task will be due',
        }),
        t.Null(),
      ]),
    ),
    dependencies: t.Optional(
      t.Array(TaskTemplateRecipeCompactSchema, {
        description:
          'Array of task templates that the task created from this template will depend on',
      }),
    ),
    dependents: t.Optional(
      t.Array(TaskTemplateRecipeCompactSchema, {
        description:
          'Array of task templates that will depend on the task created from this template',
      }),
    ),
    followers: t.Optional(
      t.Array(UserCompactSchema, {
        description:
          'Array of users that will be added as followers to the task created from this template',
      }),
    ),
    attachments: t.Optional(
      t.Array(AttachmentCompactSchema, {
        description:
          'Array of attachments that will be added to the task created from this template',
      }),
    ),
    subtasks: t.Optional(
      t.Array(TaskTemplateRecipeCompactSchema, {
        description: 'Array of subtasks that will be added to the task created from this template',
      }),
    ),
    custom_fields: t.Optional(
      t.Array(CustomFieldCompactSchema, {
        description:
          'Array of custom fields that will be added to the task created from this template',
      }),
    ),
  }),
])

export const TaskTemplateResponseSchema = t.Intersect([
  TaskTemplateBaseSchema,
  t.Object({
    name: t.Optional(
      t.String({ example: 'Bug Report Template', description: 'Name of the task template.' }),
    ),
    project: t.Optional(t.Union([ProjectCompactSchema, t.Null()])),
    template: t.Optional(TaskTemplateRecipeSchema),
    created_by: t.Optional(UserCompactSchema),
    created_at: t.Optional(
      t.Date({
        example: '2019-01-01T00:00:00.000Z',
        description: 'The time at which this task template was created.',
      }),
    ),
  }),
])

export const TaskCountResponseSchema = t.Object(
  {
    num_tasks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'The number of tasks in a project.',
      }),
    ),
    num_incomplete_tasks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'The number of incomplete tasks in a project.',
      }),
    ),
    num_completed_tasks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        description: 'The number of completed tasks in a project.',
      }),
    ),
    num_milestones: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of milestones in a project.',
      }),
    ),
    num_incomplete_milestones: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 7,
        description: 'The number of incomplete milestones in a project.',
      }),
    ),
    num_completed_milestones: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'The number of completed milestones in a project.',
      }),
    ),
  },
  { description: 'A response object returned from the task count endpoint.' },
)

export const TaskDuplicateRequestSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'New Task Name', description: 'The name of the new task.' }),
  ),
  include: t.Optional(
    t.String({
      pattern:
        '([notes|assignee|subtasks|attachments|tags|followers|projects|dates|dependencies|parent])(,\\1)*',
      example: [
        'notes,assignee,subtasks,attachments,tags,followers,projects,dates,dependencies,parent',
      ],
      description:
        'A comma-separated list of fields that will be duplicated to the new task.\n##### Fields\n- assignee\n- attachments\n- dates\n- dependencies\n- followers\n- notes\n- parent\n- projects\n- subtasks\n- tags',
    }),
  ),
})

export const TaskRemoveFollowersRequestSchema = t.Object({
  followers: t.Array(t.String(), {
    example: ['13579', '321654'],
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  }),
})

export const TaskRemoveProjectRequestSchema = t.Object({
  project: t.String({ example: '13579', description: 'The project to remove the task from.' }),
})

export const TaskRemoveTagRequestSchema = t.Object({
  tag: t.String({ example: '13579', description: "The tag's gid to remove from the task." }),
})

export const TaskTemplateInstantiateTaskRequestSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'New Task',
      description:
        'The name of the new task. If not provided, the name of the task template will be used.',
    }),
  ),
})

export const TaskRequestBaseSchema = t.Intersect([
  TaskBaseSchema,
  t.Object({
    assignee: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          readOnly: false,
        }),
        t.Null(),
      ]),
    ),
    assignee_section: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
        }),
        t.Null(),
      ]),
    ),
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
        {
          example: { '5678904321': 'On Hold', '4578152156': 'Not Started' },
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, object, or array (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        },
      ),
    ),
    custom_type: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional:* You can only set custom_type if task `resource_subtype` is `custom`. GID or globally-unique identifier of a task's custom type. The type must be valid for tasks, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          readOnly: false,
        }),
        t.Null(),
      ]),
    ),
    custom_type_status_option: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            "*Conditional:* You can only set custom_type_status_option if task `resource_subtype` is `custom` GID or globally-unique identifier of a custom type's status option.",
          readOnly: false,
        }),
        t.Null(),
      ]),
    ),
    html_custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
        {
          example: {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        },
      ),
    ),
    parent: t.Optional(
      t.Union([
        t.String({ example: '12345', description: 'Gid of a task.', readOnly: false }),
        t.Null(),
      ]),
    ),
  }),
])

export const TaskCreateRequestSchema = t.Intersect([
  TaskRequestBaseSchema,
  t.Object({
    followers: t.Optional(
      t.Array(
        t.String({
          description:
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        }),
        {
          example: ['12345'],
          description:
            '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
        },
      ),
    ),
    projects: t.Optional(
      t.Array(t.String({ description: 'Gid of a project.' }), {
        example: ['12345'],
        description:
          '*Create-Only* Array of project gids. In order to change projects on an existing task use `addProject` and `removeProject`.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ description: 'Gid of a tag.' }), {
        example: ['12345'],
        description:
          '*Create-Only* Array of tag gids. In order to change tags on an existing task use `addTag` and `removeTag`.',
      }),
    ),
    workspace: t.Optional(
      t.String({ example: '12345', description: 'Gid of a workspace.', readOnly: false }),
    ),
  }),
])

export const TaskUpdateRequestSchema = TaskRequestBaseSchema

export const TaskResponseSchema = t.Intersect([
  TaskBaseSchema,
  t.Object({
    assignee: t.Optional(t.Intersect([UserCompactSchema, t.Unknown()])),
    assignee_section: t.Optional(
      t.Intersect([
        SectionCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    custom_fields: t.ReadonlyOptional(
      t.Array(CustomFieldResponseSchema, {
        description:
          'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field_gid` endpoint. The array includes custom fields from projects the task belongs to directly and from projects inherited from its full ancestor chain.',
        readOnly: true,
      }),
    ),
    custom_type: t.Optional(t.Intersect([CustomTypeCompactSchema, t.Unknown()])),
    custom_type_status_option: t.Optional(
      t.Intersect([CustomTypeStatusOptionCompactSchema, t.Unknown()]),
    ),
    followers: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description: 'Array of users following this task.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(
      t.Intersect([
        TaskCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                'The parent of this task, or `null` if this is not a subtask. This property cannot be modified using a PUT request but you can change it with the `setParent` endpoint. You can create subtasks by using the subtasks endpoint.',
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    projects: t.ReadonlyOptional(
      t.Array(ProjectCompactSchema, {
        description:
          '*Create-only.* Array of projects this task is directly associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
        readOnly: true,
      }),
    ),
    effective_memberships: t.ReadonlyOptional(
      t.Array(EffectiveTaskMembershipSchema, {
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\nOpt-in, read-only. The union of direct and inherited memberships for this task. If the task is both directly associated with and inherits the same project, the direct membership takes precedence.',
        readOnly: true,
      }),
    ),
    tags: t.ReadonlyOptional(
      t.Array(TagCompactSchema, {
        example: [{ gid: '59746', name: 'Grade A' }],
        description:
          'Array of tags associated with this task. In order to change tags on an existing task use `addTag` and `removeTag`.',
        readOnly: true,
      }),
    ),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Create-only*. The workspace this task is associated with. Once created, task cannot be moved to a different workspace. This attribute can only be specified at creation time.',
            readOnly: true,
          },
        ),
      ]),
    ),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/1/12345/task/123456789',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
  }),
])

export const TaskSetParentRequestSchema = t.Object({
  parent: t.String({
    example: '987654',
    description: 'The new parent of the task, or `null` for no parent.',
  }),
  insert_after: t.Optional(
    t.String({
      example: 'null',
      description:
        'A subtask of the parent to insert the task after, or `null` to insert at the beginning of the list.',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '124816',
      description:
        'A subtask of the parent to insert the task before, or `null` to insert at the end of the list.',
    }),
  ),
})

export const TeamAddUserRequestSchema = t.Object(
  {
    user: t.Optional(
      t.String({
        example: '12345',
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      }),
    ),
  },
  {
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  },
)

export const TeamBaseSchema = TeamCompactSchema

export const TeamMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'team_membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    user: t.Optional(UserCompactSchema),
    team: t.Optional(TeamCompactSchema),
    is_guest: t.Optional(
      t.Boolean({ example: false, description: 'Describes if the user is a guest in the team.' }),
    ),
    is_limited_access: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: 'Describes if the user has limited access to the team.',
        readOnly: true,
      }),
    ),
    is_admin: t.Optional(
      t.Boolean({ example: false, description: 'Describes if the user is a team admin.' }),
    ),
  },
  { description: "This object represents a user's connection to a team." },
)

export const TeamMembershipBaseSchema = TeamMembershipCompactSchema

export const TeamMembershipResponseSchema = TeamMembershipCompactSchema

export const TeamRemoveUserRequestSchema = t.Object(
  {
    user: t.Optional(
      t.String({
        example: '12345',
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      }),
    ),
  },
  {
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  },
)

export const TeamRequestSchema = t.Intersect([
  TeamCompactSchema,
  t.Object({
    description: t.Optional(
      t.String({
        example: 'All developers should be members of this team.',
        description: 'The description of the team.\n',
      }),
    ),
    html_description: t.Optional(
      t.String({
        example: '<body><em>All</em> developers should be members of this team.</body>',
        description:
          'The description of the team with formatting as HTML. See [rich text](/docs/rich-text).\n',
      }),
    ),
    organization: t.Optional(
      t.String({
        example: '123456789',
        description:
          'The organization/workspace the team belongs to. This must be the same organization you are in and cannot be changed once set.\n',
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['secret', 'request_to_join', 'public'], {
        description: 'The visibility of the team to users in the same organization\n',
        default: undefined,
      }),
    ),
    edit_team_name_or_description_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can edit team name and description\n',
        default: undefined,
      }),
    ),
    edit_team_visibility_or_trash_team_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can edit team visibility and trash teams\n',
        default: undefined,
      }),
    ),
    member_invite_management_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can accept or deny member invites for a given team\n',
        default: undefined,
      }),
    ),
    guest_invite_management_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can accept or deny guest invites for a given team\n',
        default: undefined,
      }),
    ),
    join_request_management_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description:
          "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
        default: undefined,
      }),
    ),
    team_member_removal_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can remove team members\n',
        default: undefined,
      }),
    ),
    team_content_management_access_level: t.Optional(
      t.UnionEnum(['no_restriction', 'only_team_admins'], {
        description: 'Controls who can create and share content with the team\n',
        default: undefined,
      }),
    ),
    endorsed: t.Optional(
      t.Boolean({ example: false, description: 'Whether the team has been endorsed\n' }),
    ),
  }),
])

export const TeamResponseSchema = t.Intersect([
  TeamCompactSchema,
  t.Object({
    description: t.Optional(
      t.String({
        example: 'All developers should be members of this team.',
        description: '[Opt In](/docs/inputoutput-options). The description of the team.\n',
      }),
    ),
    html_description: t.Optional(
      t.String({
        example: '<body><em>All</em> developers should be members of this team.</body>',
        description:
          '[Opt In](/docs/inputoutput-options). The description of the team with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).\n',
      }),
    ),
    organization: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object({}, { description: 'The organization/workspace the team belongs to.\n' }),
      ]),
    ),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/resource/123456789/list',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['secret', 'request_to_join', 'public'], {
        description: 'The visibility of the team to users in the same organization\n',
        default: undefined,
      }),
    ),
    edit_team_name_or_description_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can edit team name and description\n',
        default: undefined,
      }),
    ),
    edit_team_visibility_or_trash_team_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can edit team visibility and trash teams\n',
        default: undefined,
      }),
    ),
    member_invite_management_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can accept or deny member invites for a given team\n',
        default: undefined,
      }),
    ),
    guest_invite_management_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can accept or deny guest invites for a given team\n',
        default: undefined,
      }),
    ),
    join_request_management_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description:
          "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
        default: undefined,
      }),
    ),
    team_member_removal_access_level: t.Optional(
      t.UnionEnum(['all_team_members', 'only_team_admins'], {
        description: 'Controls who can remove team members\n',
        default: undefined,
      }),
    ),
    team_content_management_access_level: t.Optional(
      t.UnionEnum(['no_restriction', 'only_team_admins'], {
        description: 'Controls who can create and share content with the team\n',
        default: undefined,
      }),
    ),
    endorsed: t.Optional(
      t.Boolean({ example: false, description: 'Whether the team has been endorsed\n' }),
    ),
    custom_field_settings: t.Optional(
      t.Array(CustomFieldSettingResponseSchema, {
        description: 'Array of Custom Field Settings applied to the team.',
      }),
    ),
  }),
])

export const TimePeriodBaseSchema = t.Intersect([
  TimePeriodCompactSchema,
  t.Object({ parent: t.Optional(t.Intersect([TimePeriodCompactSchema, t.Unknown()])) }),
])

export const TimePeriodResponseSchema = TimePeriodBaseSchema

export const UserBaseSchema = UserCompactSchema

export const UserRequestSchema = UserCompactSchema

export const UserUpdateRequestSchema = t.Intersect([
  UserCompactSchema,
  t.Object({
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
        {
          example: { '5678904321': 'On Hold', '4578152156': 'Not Started' },
          description:
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        },
      ),
    ),
    html_custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
        {
          example: {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
          description:
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        },
      ),
    ),
  }),
])

export const UserBaseResponseSchema = t.Intersect([
  UserCompactSchema,
  t.Object({
    email: t.ReadonlyOptional(
      t.String({
        format: 'email',
        example: 'gsanchez@example.com',
        description: "The user's email address.",
        readOnly: true,
      }),
    ),
    photo: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            image_21x21: t.Optional(
              t.String({ format: 'uri', description: 'PNG image of the user at 21x21 pixels.' }),
            ),
            image_27x27: t.Optional(
              t.String({ format: 'uri', description: 'PNG image of the user at 27x27 pixels.' }),
            ),
            image_36x36: t.Optional(
              t.String({ format: 'uri', description: 'PNG image of the user at 36x36 pixels.' }),
            ),
            image_60x60: t.Optional(
              t.String({ format: 'uri', description: 'PNG image of the user at 60x60 pixels.' }),
            ),
            image_128x128: t.Optional(
              t.String({ format: 'uri', description: 'PNG image of the user at 128x128 pixels.' }),
            ),
            image_1024x1024: t.Optional(
              t.String({
                format: 'uri',
                description: 'JPEG image of the user at 1024x1024 pixels.',
              }),
            ),
          },
          {
            example: {
              image_21x21: 'https://...',
              image_27x27: 'https://...',
              image_36x36: 'https://...',
              image_60x60: 'https://...',
              image_128x128: 'https://...',
              image_1024x1024: 'https://...',
            },
            description:
              "A map of the user's profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).",
            readOnly: true,
          },
        ),
        t.Null(),
      ]),
    ),
  }),
])

export const UserResponseSchema = t.Intersect([
  UserBaseResponseSchema,
  t.Object({
    workspaces: t.ReadonlyOptional(
      t.Array(WorkspaceCompactSchema, {
        description:
          'Workspaces and organizations this user may access.\nNote\\: The API will only return workspaces and organizations that also contain the authenticated user.',
        readOnly: true,
      }),
    ),
    custom_fields: t.Optional(
      t.Array(CustomFieldCompactSchema, { description: 'Array of Custom Fields.' }),
    ),
  }),
])

export const UserTaskListCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'user_task_list',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'My tasks in My Workspace',
        description: 'The name of the user task list.',
      }),
    ),
    owner: t.ReadonlyOptional(UserCompactSchema),
    workspace: t.ReadonlyOptional(WorkspaceCompactSchema),
  },
  {
    description:
      'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
  },
)

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export const WebhookCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'webhook',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    active: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          'If true, the webhook will send events - if false it is considered inactive and will not generate events.',
        readOnly: true,
      }),
    ),
    resource: t.Optional(AsanaNamedResourceSchema),
    target: t.ReadonlyOptional(
      t.String({
        format: 'uri',
        example: 'https://example.com/receive-webhook/7654',
        description: 'The URL to receive the HTTP POST.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [event](/reference/events) schema.',
  },
)

export const WebhookFilterSchema = t.Object(
  {
    resource_type: t.Optional(
      t.String({
        example: 'task',
        description:
          'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
      }),
    ),
    resource_subtype: t.Optional(
      t.String({
        example: 'milestone',
        description:
          'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
      }),
    ),
    action: t.Optional(
      t.String({
        example: 'changed',
        description:
          'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [event](/reference/events) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        example: ['due_at', 'due_on', 'dependencies'],
        description:
          '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`\n*Note: Subscriptions created on higher-level resources such as a Workspace, Team, or Portfolio do not support fields.*',
      }),
    ),
  },
  {
    description:
      'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [event](/reference/events)',
  },
)

export const WebhookRequestSchema = t.Object({
  resource: t.String({
    example: '12345',
    description:
      'A resource ID to subscribe to. Many Asana resources are valid to create webhooks on, but higher-level resources require filters.',
  }),
  target: t.String({
    format: 'uri',
    example: 'https://example.com/receive-webhook/7654?app_specific_param=app_specific_value',
    description:
      'The URL to receive the HTTP POST. The full URL will be used to deliver events from this webhook (including parameters) which allows encoding of application-specific state when the webhook is created.',
  }),
  filters: t.Optional(
    t.Array(t.Intersect([WebhookFilterSchema, t.Unknown(), t.Object({})]), {
      description:
        'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    }),
  ),
})

export const WebhookResponseSchema = t.Intersect([
  WebhookCompactSchema,
  t.Object({
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    last_failure_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The timestamp when the webhook last received an error when sending an event to the target.',
        readOnly: true,
      }),
    ),
    last_failure_content: t.ReadonlyOptional(
      t.String({
        example: '500 Server Error\\n\\nCould not complete the request',
        description:
          'The contents of the last error response sent to the webhook when attempting to deliver events to the target.',
        readOnly: true,
      }),
    ),
    last_success_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The timestamp when the webhook last successfully sent an event to the target.',
        readOnly: true,
      }),
    ),
    delivery_retry_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description:
          'The number of times the webhook has retried delivery of events to the target (resets after a successful attempt).',
        readOnly: true,
      }),
    ),
    next_attempt_after: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The timestamp after which the webhook will next attempt to deliver an event to the target.',
        readOnly: true,
      }),
    ),
    failure_deletion_timestamp: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The timestamp when the webhook will be deleted if there is no successful attempt to deliver events to the target',
        readOnly: true,
      }),
    ),
    filters: t.Optional(
      t.Array(t.Intersect([WebhookFilterSchema, t.Unknown(), t.Object({})]), {
        description:
          'Whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
      }),
    ),
  }),
])

export const WebhookUpdateRequestSchema = t.Object({
  filters: t.Optional(
    t.Array(t.Intersect([WebhookFilterSchema, t.Unknown(), t.Object({})]), {
      description:
        'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    }),
  ),
})

export const WorkspaceAddUserRequestSchema = t.Object(
  {
    user: t.Optional(
      t.String({
        example: '12345',
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      }),
    ),
  },
  {
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  },
)

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export const WorkspaceMembershipCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'workspace_membership',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    user: t.Optional(UserCompactSchema),
    workspace: t.Optional(WorkspaceCompactSchema),
  },
  { description: 'This object determines if a user is a member of a workspace.' },
)

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export const WorkspaceMembershipResponseSchema = t.Intersect([
  WorkspaceMembershipCompactSchema,
  t.Object({
    user_task_list: t.ReadonlyOptional(UserTaskListCompactSchema),
    is_active: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the user is currently associated with the workspace. Returns `true` for users who have joined the workspace or have been invited but not yet accepted.',
        readOnly: true,
      }),
    ),
    is_admin: t.ReadonlyOptional(
      t.Boolean({
        description: 'Reflects if this user is an admin of the workspace.',
        readOnly: true,
      }),
    ),
    is_guest: t.ReadonlyOptional(
      t.Boolean({
        description: 'Reflects if this user is a guest of the workspace.',
        readOnly: true,
      }),
    ),
    is_view_only: t.ReadonlyOptional(
      t.Boolean({
        description: 'Reflects if this user has view only license in the workspace.',
        readOnly: true,
      }),
    ),
    vacation_dates: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            start_on: t.Optional(
              t.String({
                example: '2022-11-05',
                description:
                  "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
                deprecated: true,
              }),
            ),
            end_on: t.Optional(
              t.Union([
                t.String({
                  example: '2022-11-07',
                  description:
                    "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
                  deprecated: true,
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              '*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
            readOnly: true,
            deprecated: true,
          },
        ),
        t.Null(),
      ]),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
  }),
])

export const WorkspaceRemoveUserRequestSchema = t.Object(
  {
    user: t.Optional(
      t.String({
        example: '12345',
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      }),
    ),
  },
  {
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  },
)

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export const WorkspaceResponseSchema = t.Intersect([
  WorkspaceCompactSchema,
  t.Object({
    email_domains: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        example: ['asana.com'],
        description: 'The email domains that are associated with this workspace.',
      }),
    ),
    is_organization: t.Optional(
      t.Boolean({ example: false, description: 'Whether the workspace is an *organization*.' }),
    ),
  }),
])

export const GoalMembershipResponseSchema = t.Intersect([
  GoalMembershipBaseSchema,
  t.Object({
    user: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Deprecated: new integrations should prefer the `member` field.* A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
            readOnly: true,
            deprecated: true,
          },
        ),
      ]),
    ),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Deprecated:* A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
            readOnly: true,
            deprecated: true,
          },
        ),
      ]),
    ),
  }),
])

export const MembershipUpdateRequestSchema = t.Object({
  access_level: t.Optional(
    t.String({
      example: 'editor',
      description:
        'The role given to the member. Goals can have access levels `editor` or `commenter`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`.',
    }),
  ),
})

export const MembershipRequestSchema = t.Object({
  access_level: t.Optional(
    t.String({
      example: 'editor',
      description:
        'Sets the access level for the member. Goals can have access levels `viewer`, `commenter`, `editor` or `admin`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`. Custom Fields can have access levels `admin`, `editor` or `user`. Tables accept `admin`, `editor`, or `viewer` on creation. Records accept `admin`, `editor`, `commenter`, or `viewer`.',
    }),
  ),
})

export const CreateMembershipRequestSchema = t.Intersect([
  MembershipRequestSchema,
  t.Object({
    member: t.Optional(t.String({ example: 12345, description: 'The gid of the user or team.' })),
    parent: t.Optional(
      t.String({
        example: '987654',
        description:
          'The gid of the `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` to add the member to.',
      }),
    ),
    role: t.Optional(
      t.String({
        example: 'editor',
        description:
          '*Deprecated: new integrations should use access_level* The role given to the member. Optional argument, will default to `commenter` for goals and the default project role for projects. Can be `editor` or `commenter` for goals. Can be `admin`,`editor` or `commenter` for projects.',
        deprecated: true,
      }),
    ),
  }),
])

export const MembershipResponseSchema = t.Union([
  GoalMembershipResponseSchema,
  ProjectMembershipCompactResponseSchema,
  PortfolioMembershipCompactSchema,
  CustomFieldMembershipCompactSchema,
  CustomTypeMembershipCompactSchema,
  TableMembershipCompactSchema,
  RecordMembershipCompactSchema,
])

export const UpdateTimeTrackingEntryRequestSchema = t.Object({
  duration_minutes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 12,
      description: '*Optional*. Time in minutes tracked by the entry',
    }),
  ),
  entered_on: t.Optional(
    t.Date({
      example: '2023-03-19',
      description:
        '*Optional*. The day that this entry is logged on. Defaults to today if no day specified',
    }),
  ),
  attributable_to: t.Optional(
    t.String({
      example: '987654',
      description: '*Optional*. The gid of the project which the time is attributable to.',
    }),
  ),
  assignee: t.Optional(
    t.String({
      example: '12345',
      description: '*Optional*. The gid of the user which the time is attributed to.',
    }),
  ),
  billable_status: t.Optional(
    t.UnionEnum(['billable', 'nonBillable', 'notApplicable'], {
      example: 'billable',
      description:
        '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
      default: undefined,
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'My description of work done on this entry',
      description:
        '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
    }),
  ),
  categories: t.Optional(
    t.Array(t.String(), {
      example: ['12345'],
      description:
        '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
    }),
  ),
})

export const CreateTimeTrackingEntryRequestSchema = t.Object({
  duration_minutes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 12,
      description: 'Time in minutes tracked by the entry. Must be greater than 0',
    }),
  ),
  entered_on: t.Optional(
    t.Date({
      example: '2023-03-19',
      description:
        '*Optional*. The day that this entry is logged on. Defaults to today if not specified',
    }),
  ),
  attributable_to: t.Optional(
    t.String({
      example: '987654',
      description: '*Optional*. The gid of the project which the time is attributable to.',
    }),
  ),
  assignee: t.Optional(
    t.String({
      example: '12345',
      description:
        "*Optional*. The gid of the user this entry's logged time is attributed to. Defaults to the current user; can only be set to another user if you're their time reviewer or an admin. Reviewer-submitter relationships require the Timesheets and Budgets add-on.",
    }),
  ),
  billable_status: t.Optional(
    t.UnionEnum(['billable', 'nonBillable', 'notApplicable'], {
      example: 'billable',
      description:
        '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
      default: undefined,
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'My description of work done on this entry',
      description:
        '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
    }),
  ),
  categories: t.Optional(
    t.Array(t.String(), {
      example: ['12345'],
      description:
        '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
    }),
  ),
})

export const TimeTrackingCategoryCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'time_tracking_category',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Development', description: 'The name of the time tracking category.' }),
    ),
    color: t.Optional(
      t.UnionEnum(
        [
          'none',
          'red',
          'orange',
          'yellow-orange',
          'yellow',
          'yellow-green',
          'green',
          'blue-green',
          'aqua',
          'blue',
          'indigo',
          'purple',
          'magenta',
          'hot-pink',
          'pink',
          'cool-gray',
        ],
        {
          example: 'blue',
          description: 'The color associated with this category for display purposes.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "A *time tracking category* is a label that can be assigned to time tracking entries. Categories are workspace-scoped and allow users to classify logged time (e.g., 'Development', 'Meetings').",
  },
)

export const TimeTrackingEntryCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'time_tracking_entry',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    duration_minutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12,
        description: 'Time in minutes tracked by the entry.',
      }),
    ),
    entered_on: t.Optional(
      t.Date({ example: '2015-03-14', description: 'The day that this entry is logged on.' }),
    ),
    attributable_to: t.Optional(
      t.Intersect([
        ProjectCompactSchema,
        t.Object(
          {},
          {
            description:
              "The attributable to project specifies which project's budget a time entry should be counted toward, if the task belongs to more than one project. If it only belongs to one project, it should be that project.",
          },
        ),
      ]),
    ),
    assignee: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Object({}, { description: "The user this entry's logged time is attributed to." }),
      ]),
    ),
    created_by: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Object({}, { description: 'User that created a time tracking entry.', readOnly: true }),
      ]),
    ),
    categories: t.ReadonlyOptional(
      t.Array(TimeTrackingCategoryCompactSchema, {
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_categories:read</code></p>\n\nThe categories linked to this time tracking entry.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A generic Asana Resource, containing a globally unique identifier.' },
)

export const TimeTrackingEntryBaseSchema = t.Intersect([
  TimeTrackingEntryCompactSchema,
  t.Object({
    task: t.ReadonlyOptional(TaskCompactSchema),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    approval_status: t.ReadonlyOptional(
      t.UnionEnum(['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'], {
        example: 'DRAFT',
        description: '*Optional*. The current approval status of the entry.',
        readOnly: true,
        default: undefined,
      }),
    ),
    billable_status: t.ReadonlyOptional(
      t.UnionEnum(['billable', 'nonBillable', 'notApplicable'], {
        example: 'billable',
        description: '*Optional*. The current billable status of the entry.',
        readOnly: true,
        default: undefined,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        example: 'My description of work done on this entry',
        description: '*Optional*. The description of the entry.',
        readOnly: true,
      }),
    ),
  }),
])

export const TimeTrackingCategoryResponseSchema = t.Intersect([
  TimeTrackingCategoryCompactSchema,
  t.Object({
    is_archived: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
      }),
    ),
  }),
])

export const TimeTrackingCategoryBaseRequestSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'Development',
      description: "The name of the time tracking category (e.g., 'Development', 'Meetings').",
    }),
  ),
  color: t.Optional(
    t.UnionEnum(
      [
        'none',
        'red',
        'orange',
        'yellow-orange',
        'yellow',
        'yellow-green',
        'green',
        'blue-green',
        'aqua',
        'blue',
        'indigo',
        'purple',
        'magenta',
        'hot-pink',
        'pink',
        'cool-gray',
      ],
      {
        example: 'blue',
        description: 'The color associated with this category for display purposes.',
        default: undefined,
      },
    ),
  ),
})

export const TimeTrackingCategoryCreateRequestSchema = t.Intersect([
  TimeTrackingCategoryBaseRequestSchema,
  t.Object({
    workspace: t.String({
      example: '12345',
      description: 'Globally unique identifier for the workspace.',
    }),
  }),
])

export const TimeTrackingCategoryUpdateRequestSchema = t.Intersect([
  TimeTrackingCategoryBaseRequestSchema,
  t.Object({
    is_archived: t.Optional(
      t.Boolean({
        example: false,
        description:
          '*Optional*. Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
      }),
    ),
  }),
])

export const CreateTimesheetApprovalStatusRequestSchema = t.Object(
  {
    user: t.String({
      example: '12345',
      description: 'Globally unique identifier for the user whose timesheet this is.',
    }),
    workspace: t.String({
      example: '12345',
      description: 'Globally unique identifier for the workspace.',
    }),
    start_date: t.Date({
      example: '2025-01-06',
      description: 'The start date of the timesheet week (must be a Monday or Sunday).',
    }),
    end_date: t.Date({
      example: '2025-01-12',
      description:
        'The end date of the timesheet week (must be the following Sunday for Monday starts, or the following Saturday for Sunday starts).',
    }),
  },
  { description: 'A request to create a timesheet approval status.' },
)

export const UpdateTimesheetApprovalStatusRequestSchema = t.Object(
  {
    approval_status: t.UnionEnum(['submitted', 'draft', 'approved', 'rejected'], {
      example: 'submitted',
      description:
        'The desired approval status to transition to. Valid transitions depend on the current status of the timesheet approval status.',
      default: undefined,
    }),
    message: t.Optional(
      t.String({
        example: 'Approved by manager',
        description:
          'Optional message to include with the transition (e.g., reason for approval or rejection).',
      }),
    ),
  },
  { description: 'A request to update a timesheet approval status.' },
)

export const TimesheetApprovalStatusCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'timesheet_approval_status',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this resource was created.',
        readOnly: true,
      }),
    ),
    user: t.ReadonlyOptional(UserCompactSchema),
    workspace: t.ReadonlyOptional(WorkspaceCompactSchema),
    start_date: t.ReadonlyOptional(
      t.Date({
        example: '2025-01-06',
        description: 'The start date of the timesheet week.',
        readOnly: true,
      }),
    ),
    end_date: t.ReadonlyOptional(
      t.Date({
        example: '2025-01-12',
        description: 'The end date of the timesheet week.',
        readOnly: true,
      }),
    ),
    approval_status: t.ReadonlyOptional(
      t.UnionEnum(['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'], {
        example: 'DRAFT',
        description: 'The current approval status of the timesheet.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      "A *timesheet approval status* object represents the approval status for a user's timesheet for a given week. It tracks whether the timesheet is in draft, submitted, approved, or rejected status.",
  },
)

export const TimesheetApprovalStatusResponseSchema = t.Intersect([
  TimesheetApprovalStatusCompactSchema,
  t.Object(
    {},
    { description: 'A full *timesheet approval status* object with all available fields.' },
  ),
])

export const AccessRequestTargetIdCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'project',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A *target id* object represents the target resource that the requester wants access to.',
  },
)

export const AccessRequestResponseSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'access_request',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Please grant me access to this resource.',
        description: 'The message included in the access request, if any.',
      }),
    ),
    approval_status: t.Optional(
      t.UnionEnum(['pending', 'approved', 'denied'], {
        example: 'pending',
        description: 'The current approval status of the request.',
        default: undefined,
      }),
    ),
    requester: t.ReadonlyOptional(UserCompactSchema),
    target: t.ReadonlyOptional(AccessRequestTargetIdCompactSchema),
  },
  {
    description:
      "A *access request* object represents a request to access a shareable resource within Asana. It includes the requester's information, approval status, and target resource details.",
  },
)

export const AccessRequestCreateRequestSchema = t.Object(
  {
    target: t.String({
      example: '12345',
      description:
        'The access requestable object that the user is requesting access to. This is the gid of the target. Supports projects and portfolios.',
    }),
    message: t.Optional(
      t.Union([
        t.String({
          example: "I'm looking to request access to this item.",
          description:
            'The optional message to include with the access request. This can be used to provide context or additional information about the request.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A request to create shareable access for a user.' },
)

export const AccessRequestApproveRequestSchema = t.Object(
  {
    access_request_gid: t.Optional(
      t.String({
        example: '12345',
        description: 'The ID of the access request that the user is approving.',
      }),
    ),
  },
  { description: 'A request to approve access for a user.' },
)

export const AccessRequestRejectRequestSchema = t.Object(
  {
    access_request_gid: t.Optional(
      t.String({
        example: '12345',
        description: 'The ID of the access request that the user is rejecting.',
      }),
    ),
  },
  { description: 'A request to reject access for a user.' },
)

export const ReactionCompactSchema = t.Object(
  {
    gid: t.Optional(t.String({ example: '12345', description: 'The ID of the reaction object.' })),
    emoji: t.Optional(
      t.String({ example: '👍', description: 'The emoji string used in the reaction.' }),
    ),
    user: t.ReadonlyOptional(UserCompactSchema),
  },
  { description: 'An emoji reaction on an object.' },
)

export const RbacRoleCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({ example: 'role', description: 'The base type of this resource.', readOnly: true }),
    ),
    name: t.Optional(t.String({ example: 'Developer', description: 'The name of the role.' })),
    description: t.Optional(
      t.String({
        example: 'This role has exclusive access to create app and PAT tokens.',
        description: 'The description of the role.',
      }),
    ),
    is_standard_role: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the role is a standard role or a custom role. Defaults to `false`.',
      }),
    ),
  },
  {
    description:
      'A *role* represents a group of permissions that can be assigned to a user or team.',
  },
)

export const RbacRoleBaseSchema = t.Intersect([
  RbacRoleCompactSchema,
  t.Object({
    creation_time: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this role was created.',
        readOnly: true,
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which this role was last modified.',
        readOnly: true,
      }),
    ),
    base_role_type: t.Optional(
      t.UnionEnum(['guest', 'member', 'admin', 'super_admin', 'csm'], {
        description: 'The base role type of the role.',
        default: undefined,
      }),
    ),
    permissions: t.Optional(
      t.Object(
        {
          create_app_authorization: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create app authorizations',
            }),
          ),
          create_pat_authorization: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create PAT authorizations',
            }),
          ),
          share_goal_with_domain: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create company-wide goals',
            }),
          ),
          share_portfolios_with_org: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can create portfolios that are shared with the organization and share existing portfolios to the organization',
            }),
          ),
          assign_roles: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can assign guest, member, and admin roles to other users',
            }),
          ),
          manage_roles: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can create, edit, and delete roles',
            }),
          ),
          export_project_data: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can export project data',
            }),
          ),
          task_deletion_policy: t.Optional(
            t.UnionEnum(['all', 'owned', 'none'], {
              example: 'all',
              description: 'Determines what tasks users with this role are allowed to delete',
              default: undefined,
            }),
          ),
          download_mobile_attachments: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can download attachments from mobile app',
            }),
          ),
          import_data: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can import data into the domain',
            }),
          ),
          create_global_custom_fields: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create global custom fields',
            }),
          ),
          upload_attachments: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can upload attachments',
            }),
          ),
          create_team: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create teams',
            }),
          ),
          allowed_guest_invites: t.Optional(
            t.UnionEnum(['all', 'none'], {
              example: 'all',
              description: 'Controls what type of email users with this role are allowed to invite',
              default: undefined,
            }),
          ),
          create_and_edit_ai_automations: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can create and edit AI automations',
            }),
          ),
          proactive_ai: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can use proactive AI features',
            }),
          ),
          standard_ai: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can use standard AI features',
            }),
          ),
          create_and_edit_ai_teammates: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create and edit AI teammates',
            }),
          ),
          share_teams_with_org: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can share teams with the organization',
            }),
          ),
          create_goal: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create goals',
            }),
          ),
          create_project: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create projects',
            }),
          ),
          create_read_only_link: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create read-only links',
            }),
          ),
          create_portfolio: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can create portfolios',
            }),
          ),
          view_public_teams: t.Optional(
            t.Boolean({
              example: true,
              description: 'Controls whether users with this role can view public teams',
            }),
          ),
          view_shared_with_org_projects: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can view projects shared with the organization',
            }),
          ),
          view_shared_with_org_tasks: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can view tasks shared with the organization',
            }),
          ),
          view_shared_with_org_portfolios: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Controls whether users with this role can view portfolios shared with the organization',
            }),
          ),
        },
        { description: 'The permissions of the role.' },
      ),
    ),
  }),
])

export const RbacRoleResponseSchema = t.Intersect([
  RbacRoleBaseSchema,
  t.Object({
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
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
])

export const RbacRoleRequestSchema = t.Intersect([
  RbacRoleBaseSchema,
  t.Object({
    base_role_type: t.UnionEnum(['guest', 'member', 'admin'], {
      description: 'The base role type of the role.',
      default: undefined,
    }),
    workspace: t.String({
      example: '12345',
      description:
        '*Create-only*. The GID of the workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
    }),
  }),
])

export const RbacRoleUpdateRequestSchema = RbacRoleBaseSchema

export const AiStudioRunCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'ai_studio_run',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A single AI Studio run (rule execution), representing the credits consumed by one execution of an AI Studio rule.',
  },
)

export const AiStudioRunResponseSchema = t.Intersect([
  AiStudioRunCompactSchema,
  t.Object(
    {
      rule: t.ReadonlyOptional(
        t.Union([
          t.Object(
            {
              gid: t.ReadonlyOptional(t.String({ example: '1208111111111111', readOnly: true })),
              resource_type: t.ReadonlyOptional(t.String({ example: 'rule', readOnly: true })),
              name: t.ReadonlyOptional(
                t.String({ example: 'Auto-summarize incoming requests', readOnly: true }),
              ),
            },
            {
              description:
                'The rule (AutomationStep) that ran, as a compact reference. Non-null for both standalone rules and multi-step automation steps as long as the step still exists. `null` if the step was deleted after the run. The Rules API is not yet public, so this is not dereferenceable today, but the shape is forward-compatible (consumers can key off `rule.gid`).',
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ),
      automation: t.ReadonlyOptional(
        t.Union([
          t.Object(
            {
              gid: t.ReadonlyOptional(t.String({ example: '1208222222222222', readOnly: true })),
              resource_type: t.ReadonlyOptional(
                t.String({ example: 'automation', readOnly: true }),
              ),
              name: t.ReadonlyOptional(
                t.String({ example: 'Intake triage automation', readOnly: true }),
              ),
            },
            {
              description:
                'The multi-step automation (AutomationWorkflow) the step belonged to when it ran. `null` for standalone rules. Non-null for workflow steps regardless of whether the step itself was later deleted. Each step of a multi-step automation run is returned as its own row with the same `automation`, so group by `automation.gid` to reconstruct per-automation usage. Not dereferenceable yet (no public Automations API).',
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ),
      rule_owner: t.Optional(
        t.Intersect([
          UserCompactSchema,
          t.Object(
            {
              email: t.ReadonlyOptional(t.String({ example: 'owner@example.com', readOnly: true })),
            },
            { description: 'The user who owns the rule.', readOnly: true },
          ),
        ]),
      ),
      triggered_by: t.Optional(
        t.Intersect([
          UserCompactSchema,
          t.Object(
            {
              email: t.ReadonlyOptional(
                t.String({ example: 'runner@example.com', readOnly: true }),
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
      triggering_container: t.ReadonlyOptional(
        t.Union([
          t.Object(
            {
              gid: t.ReadonlyOptional(t.String({ example: '1206000000000001', readOnly: true })),
              resource_type: t.ReadonlyOptional(
                t.UnionEnum(['project', 'portfolio'], {
                  example: 'project',
                  readOnly: true,
                  default: undefined,
                }),
              ),
            },
            {
              description:
                'The object the rule lives in (its container) — a project or portfolio — as a compact reference. `null` if the container is unavailable.',
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ),
      division: t.ReadonlyOptional(
        t.Union([
          t.Object(
            {
              gid: t.ReadonlyOptional(t.String({ example: '1205000000000003', readOnly: true })),
              resource_type: t.ReadonlyOptional(t.String({ example: 'division', readOnly: true })),
              name: t.ReadonlyOptional(t.String({ example: 'Engineering', readOnly: true })),
            },
            {
              description:
                "The division the actor belonged to at the time of the run, as a compact reference. `null` when division metering is not enabled for the domain. Not dereferenceable yet (no public Division API); `name` reflects the division's current state.",
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ),
      run_started_at: t.ReadonlyOptional(
        t.Union([
          t.Date({
            example: '2026-05-01T14:03:12.000Z',
            description: 'When the run was triggered.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      run_completed_at: t.ReadonlyOptional(
        t.Union([
          t.Date({
            example: '2026-05-01T14:03:15.220Z',
            description:
              "When the run finished. `null` for runs that did not complete (e.g. cancelled). Runs still in progress don't appear in this endpoint (a usage record exists only once a run is metered), so this is non-null for every success/failed run.",
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      status: t.ReadonlyOptional(
        t.UnionEnum(['success', 'failed', 'cancelled'], {
          description: 'The outcome of the run.',
          readOnly: true,
          default: undefined,
        }),
      ),
      model: t.ReadonlyOptional(
        t.String({
          example: 'claude-sonnet-4-6',
          description: 'The LLM model used for the run.',
          readOnly: true,
        }),
      ),
      credits_used: t.ReadonlyOptional(
        t.Number({
          example: 12,
          description: 'The number of credits consumed by the run.',
          readOnly: true,
        }),
      ),
      credit_source: t.ReadonlyOptional(
        t.UnionEnum(['paid', 'free'], {
          description: 'Whether the credits were drawn from a paid or free balance.',
          readOnly: true,
          default: undefined,
        }),
      ),
    },
    {
      description:
        'A single AI Studio run (rule execution). The `gid` is stable and serves as the de-duplication key for incremental loads.',
    },
  ),
])

export const AiStudioSeatCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'ai_studio_seat',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "A single AI Studio seat allocation, representing one user's access to AI Studio in the workspace.",
  },
)

export const AiStudioSeatResponseSchema = t.Intersect([
  AiStudioSeatCompactSchema,
  t.Object(
    {
      user: t.Optional(
        t.Intersect([
          UserCompactSchema,
          t.Object(
            {
              email: t.ReadonlyOptional(t.String({ example: 'user@example.com', readOnly: true })),
            },
            { description: 'The user who holds the seat.', readOnly: true },
          ),
        ]),
      ),
      license: t.ReadonlyOptional(
        t.UnionEnum(['ai_studio_plus', 'ai_studio_pro', 'ai_studio_max'], {
          description:
            "The user's effective AI Studio license tier. `/seats` returns only paid seats, so the free tier is not included.",
          readOnly: true,
          default: undefined,
        }),
      ),
      state: t.ReadonlyOptional(
        t.UnionEnum(['active', 'revoked', 'expired'], {
          description: 'The state of the seat.',
          readOnly: true,
          default: undefined,
        }),
      ),
      assigned_at: t.ReadonlyOptional(
        t.Date({
          example: '2026-03-01T00:00:00.000Z',
          description: 'When the seat was granted/assigned.',
          readOnly: true,
        }),
      ),
      revoked_at: t.ReadonlyOptional(
        t.Union([
          t.Date({
            description: 'When the seat was revoked or expired. `null` for active seats.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      assigned_by: t.Optional(
        t.Intersect([
          UserCompactSchema,
          t.Union([
            t.Object(
              {},
              {
                description: 'The user who assigned the seat. `null` when assigned by the system.',
                readOnly: true,
              },
            ),
            t.Null(),
          ]),
        ]),
      ),
    },
    { description: 'A single AI Studio seat allocation (current snapshot).' },
  ),
])

export const CommandCodingAgentSessionCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_coding_agent_session',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['launching', 'active', 'completed', 'failed'], {
        example: 'active',
        description: 'The status of the session.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A *coding agent session* is a run of a coding agent on a Command ticket or to-do.',
  },
)

export const CommandCodeChangeSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_code_change',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    provider: t.ReadonlyOptional(
      t.UnionEnum(['github', 'gitlab'], {
        example: 'github',
        description:
          'The code hosting integration the code change comes from. New integrations add values, so accept unknown ones.',
        readOnly: true,
        default: undefined,
      }),
    ),
    number: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description: 'The number of the code change in its repository.',
        readOnly: true,
      }),
    ),
    title: t.ReadonlyOptional(
      t.String({
        example: 'Add code_changes to the ticket object',
        description: 'The title of the code change.',
        readOnly: true,
      }),
    ),
    url: t.ReadonlyOptional(
      t.String({
        example: 'https://github.com/octo-org/octo-repo/pull/42',
        description: 'A link to the code change on the code hosting site.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(['draft', 'open', 'queued', 'merged', 'closed'], {
          example: 'open',
          description: 'The state of the code change.',
          readOnly: true,
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    repository: t.ReadonlyOptional(
      t.Object(
        {
          name: t.Optional(
            t.String({ example: 'octo-repo', description: 'The name of the repository.' }),
          ),
          url: t.Optional(
            t.String({
              example: 'https://github.com/octo-org/octo-repo',
              description: 'A link to the repository.',
            }),
          ),
        },
        { description: 'The repository the code change belongs to.', readOnly: true },
      ),
    ),
    author: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            username: t.Optional(
              t.String({
                example: 'octocat',
                description: "The author's username on the code hosting site.",
              }),
            ),
          },
          {
            description: "The account that opened the code change, or `null` when it isn't known.",
            readOnly: true,
          },
        ),
        t.Null(),
      ]),
    ),
    coding_agent_session: t.Optional(
      t.Intersect([
        CommandCodingAgentSessionCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                'The coding agent session that opened the code change, or `null` when no coding agent session opened it.',
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    created_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2012-02-22T02:06:58.147Z',
          description: 'The time at which the code change was opened on the code hosting site.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    merged_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2012-02-22T02:06:58.147Z',
          description:
            "The time at which the code change was merged, or `null` if it isn't merged.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'A *code change* is a pull request or merge request linked to a Command ticket by a code hosting integration.',
  },
)

export const CommandCodingAgentCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_coding_agent',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Cursor', description: 'The display name of the coding agent.' }),
    ),
  },
  {
    description:
      'A *coding agent* is a third-party agent, such as Cursor, that can work on Command tickets and to-dos.',
  },
)

export const CommandCodingAgentResponseSchema = t.Intersect([
  CommandCodingAgentCompactSchema,
  t.Object({
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          { description: 'The workspace the coding agent is set up in.', readOnly: true },
        ),
      ]),
    ),
  }),
])

export const CommandTicketCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_ticket',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Add the to-do endpoints', description: 'The name of the ticket.' }),
    ),
    short_id: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'CODE-42',
          description:
            "Human-readable ID made of the teamspace's ticket prefix and a number. `null` when the ticket has no teamspace.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A *ticket* is a piece of work in a Command teamspace, a release, or both.' },
)

export const CommandTodoCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_todo',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Write the tests', description: 'The name of the to-do.' }),
    ),
  },
  { description: 'A *to-do* is a checklist item on a Command ticket.' },
)

export const CommandCodingAgentSessionResponseSchema = t.Intersect([
  CommandCodingAgentSessionCompactSchema,
  t.Object({
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object({}, { description: 'The workspace the session runs in.', readOnly: true }),
      ]),
    ),
    coding_agent: t.Optional(
      t.Intersect([
        CommandCodingAgentCompactSchema,
        t.Object({}, { description: 'The coding agent running the session.', readOnly: true }),
      ]),
    ),
    target: t.ReadonlyOptional(
      t.Union([CommandTicketCompactSchema, CommandTodoCompactSchema], {
        description: 'The ticket or to-do the session works on.',
        readOnly: true,
      }),
    ),
    fail_reason: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(
          ['missing_api_key', 'missing_teamspace', 'missing_settings', 'provider_error'],
          {
            example: 'missing_settings',
            description: 'Why the session failed. `null` unless `status` is `failed`.',
            readOnly: true,
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    external_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'https://cursor.com/agents/bc-123',
          description:
            "A link to the session in the coding agent's own app, once the agent has started it.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    created_by: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Union([
          t.Object({}, { description: 'The user who started the session.', readOnly: true }),
          t.Null(),
        ]),
      ]),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the session was started.',
        readOnly: true,
      }),
    ),
  }),
])

export const CommandCodingAgentSessionCreateRequestSchema = t.Object({
  target: t.String({
    example: '12345',
    description: 'The gid of the ticket or to-do to start the session on.',
  }),
  coding_agent: t.String({
    example: '12345',
    description:
      "The gid of the coding agent to run the session. It must be set up in the target's workspace.",
  }),
  repository_urls: t.Optional(
    t.Array(t.String({ format: 'uri' }), {
      example: ['https://github.com/acme/frontend'],
      description:
        "The URLs of the repositories the coding agent works in. Each must be a repository the user's coding agent connection can access. Coding agents that work in a single repository accept at most one URL. Defaults to the repositories set for the target's teamspace and the user.",
    }),
  ),
})

export const CommandLabelCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_label',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ example: 'Bug bash', description: 'The name of the label.' })),
    color: t.Optional(
      t.String({ example: 'blue', description: 'The color of the label. Defaults to `none`.' }),
    ),
  },
  { description: 'A *label* categorizes Command tickets. Each teamspace has its own labels.' },
)

export const CommandLabelCreateRequestSchema = t.Object({
  teamspace: t.String({
    example: '67890',
    description: 'The gid of the teamspace to add the label to.',
  }),
  name: t.String({
    example: 'Bug bash',
    description: 'The name of the label. Leading and trailing spaces are removed.',
  }),
  color: t.Optional(
    t.UnionEnum(
      [
        'none',
        'red',
        'orange',
        'yellow-orange',
        'yellow',
        'yellow-green',
        'green',
        'blue-green',
        'aqua',
        'blue',
        'indigo',
        'purple',
        'magenta',
        'hot-pink',
        'pink',
        'cool-gray',
      ],
      {
        example: 'blue',
        description: 'The color of the label. Defaults to `none`.',
        default: undefined,
      },
    ),
  ),
})

export const CommandReleaseCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_release',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Command API v1', description: 'The name of the release.' }),
    ),
  },
  { description: 'A *release* groups Command tickets that ship together.' },
)

export const CommandTeamspaceCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_teamspace',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ example: 'Platform', description: 'The name of the teamspace.' })),
    is_archived: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: '*Read-only*. True if the teamspace is archived, false if not.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A *teamspace* is where a software team plans and tracks its work in Command.' },
)

export const CommandReleaseResponseSchema = t.Intersect([
  CommandReleaseCompactSchema,
  t.Object({
    description: t.Optional(
      t.String({
        example: 'Everything that ships with the first Command API.',
        description: "The release's description as plain text.",
      }),
    ),
    html_description: t.Optional(
      t.String({
        example: '<body>Everything that ships with the first Command API.</body>',
        description:
          "The release's description with formatting as HTML. See [rich text](/docs/rich-text).",
      }),
    ),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object({}, { description: 'The workspace the release belongs to.', readOnly: true }),
      ]),
    ),
    owner: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Union([t.Object({}, { description: 'The release owner.' }), t.Null()]),
      ]),
    ),
    start_on: t.Optional(
      t.Union([
        t.Date({ example: '2026-11-02', description: 'The day work on the release starts.' }),
        t.Null(),
      ]),
    ),
    due_on: t.Optional(
      t.Union([
        t.Date({ example: '2026-12-14', description: 'The day the release is due.' }),
        t.Null(),
      ]),
    ),
    is_completed: t.Optional(
      t.Boolean({ example: false, description: 'Whether the release is complete.' }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2012-02-22T02:06:58.147Z',
          description:
            "The time at which the release was completed, or `null` if it isn't completed.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    status: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(
          ['on_track', 'at_risk', 'off_track', 'on_hold', 'not_started', 'complete', 'dropped'],
          {
            example: 'on_track',
            description:
              "The release's status, or `null` if it has none. Where release status is set by users, this is the status of the latest status update. Otherwise Command derives it from the forecast.",
            readOnly: true,
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    forecast: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2026-12-10',
          description:
            "The day Command forecasts work on the release to complete, or `null` if the release is complete or Command can't forecast it yet.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    teamspaces: t.ReadonlyOptional(
      t.Array(CommandTeamspaceCompactSchema, {
        description: 'The teamspaces the release is linked to.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the release was created.',
        readOnly: true,
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the release was last changed.',
        readOnly: true,
      }),
    ),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/1/12345/dev/release/987654',
        description: 'A url that points directly to the release in Command.',
        readOnly: true,
      }),
    ),
  }),
])

export const CommandReleaseCreateRequestSchema = t.Object({
  workspace: t.String({
    example: '12345',
    description: 'The gid of the workspace to create the release in.',
  }),
  name: t.String({ example: 'Command API v1', description: 'The name of the release.' }),
  description: t.Optional(
    t.String({
      example: 'Everything that ships with the first Command API.',
      description:
        "The release's description as plain text. Send `description` or `html_description`, not both.",
    }),
  ),
  html_description: t.Optional(
    t.String({
      example: '<body>Everything that ships with the first Command API.</body>',
      description:
        "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
    }),
  ),
  owner: t.Optional(
    t.Union([
      t.String({
        example: '12345',
        description:
          'The release owner. This can either be the string "me", an email, or the gid of a user. Defaults to the user who creates the release. `null` creates the release without an owner.',
      }),
      t.Null(),
    ]),
  ),
  start_on: t.Optional(
    t.Union([
      t.Date({
        example: '2026-11-02',
        description: "The day work on the release starts. Needs a `due_on` and can't be after it.",
      }),
      t.Null(),
    ]),
  ),
  due_on: t.Optional(
    t.Union([
      t.Date({ example: '2026-12-14', description: 'The day the release is due.' }),
      t.Null(),
    ]),
  ),
  teamspaces: t.Optional(
    t.Array(t.String(), {
      example: ['67890'],
      description:
        'The gids of the teamspaces to link the release to. The user needs admin access to each one.',
    }),
  ),
})

export const CommandReleaseUpdateRequestSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'Command API v1', description: 'The name of the release.' }),
  ),
  description: t.Optional(
    t.String({
      example: 'Everything that ships with the first Command API.',
      description:
        "The release's description as plain text. Send `description` or `html_description`, not both.",
    }),
  ),
  html_description: t.Optional(
    t.String({
      example: '<body>Everything that ships with the first Command API.</body>',
      description:
        "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
    }),
  ),
  owner: t.Optional(
    t.Union([
      t.String({
        example: '12345',
        description:
          'The release owner. This can either be the string "me", an email, or the gid of a user. `null` clears the owner.',
      }),
      t.Null(),
    ]),
  ),
  start_on: t.Optional(
    t.Union([
      t.Date({
        example: '2026-11-02',
        description:
          "The day work on the release starts. Needs a `due_on` and can't be after it. `null` clears it.",
      }),
      t.Null(),
    ]),
  ),
  due_on: t.Optional(
    t.Union([
      t.Date({
        example: '2026-12-14',
        description: 'The day the release is due. `null` clears it.',
      }),
      t.Null(),
    ]),
  ),
  is_completed: t.Optional(
    t.Boolean({ example: true, description: '`true` completes the release, `false` reopens it.' }),
  ),
})

export const CommandReleaseTicketsRequestSchema = t.Object({
  tickets: t.Array(t.String(), {
    example: ['12345', '67890'],
    description: 'The gids of the tickets.',
  }),
})

export const CommandReleaseTeamspacesRequestSchema = t.Object({
  teamspaces: t.Array(t.String(), {
    example: ['12345', '67890'],
    description: 'The gids of the teamspaces. The user needs edit access to each one.',
  }),
})

export const CommandWorkStageCompactSchema = t.Object(
  {
    gid: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the resource, as a string.',
        readOnly: true,
      }),
    ),
    resource_type: t.ReadonlyOptional(
      t.String({
        example: 'command_work_stage',
        description: 'The base type of this resource.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'In review', description: 'The name of the work stage.' }),
    ),
    category: t.Optional(
      t.UnionEnum(['unplanned', 'not_started', 'in_progress', 'completed', 'canceled'], {
        example: 'in_progress',
        description: 'The category of the work stage.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "A *work stage* is a step of a Command teamspace's workflow, such as In progress or In review.",
  },
)

export const CommandTeamspaceResponseSchema = t.Intersect([
  CommandTeamspaceCompactSchema,
  t.Object({
    description: t.ReadonlyOptional(
      t.String({
        example: 'Everything the platform team is working on.',
        description: "The teamspace's description as plain text.",
        readOnly: true,
      }),
    ),
    html_description: t.ReadonlyOptional(
      t.String({
        example: '<body>Everything the platform team is working on.</body>',
        description:
          "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text).",
        readOnly: true,
      }),
    ),
    ticket_prefix: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'CODE',
          description: 'The prefix of the ticket IDs in this teamspace: `CODE` gives `CODE-42`.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object({}, { description: 'The workspace the teamspace belongs to.', readOnly: true }),
      ]),
    ),
    owner: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Union([t.Object({}, { description: 'The teamspace owner.', readOnly: true }), t.Null()]),
      ]),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the teamspace was created.',
        readOnly: true,
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the teamspace was last changed.',
        readOnly: true,
      }),
    ),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/1/12345/dev/space/67890',
        description: 'A url that points directly to the teamspace in Command.',
        readOnly: true,
      }),
    ),
    cycle_length_weeks: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The length of each cycle in weeks.',
        readOnly: true,
      }),
    ),
    cycle_start_on: t.ReadonlyOptional(
      t.Date({
        example: '2026-11-02',
        description: 'The start date of one cycle. All other cycles line up with it.',
        readOnly: true,
      }),
    ),
    current_cycle: t.ReadonlyOptional(
      t.Object(
        {
          start_on: t.Optional(
            t.Date({ example: '2026-11-02', description: "The cycle's first day." }),
          ),
          end_on: t.Optional(
            t.Date({ example: '2026-11-15', description: "The cycle's last day." }),
          ),
        },
        { description: 'The cycle that includes today (UTC).', readOnly: true },
      ),
    ),
    work_stages: t.ReadonlyOptional(
      t.Array(CommandWorkStageCompactSchema, {
        description:
          "[Opt In](/docs/inputoutput-options). The teamspace's work stages. Use their gids to set a ticket's work stage.",
        readOnly: true,
      }),
    ),
    labels: t.ReadonlyOptional(
      t.Array(CommandLabelCompactSchema, {
        description:
          "[Opt In](/docs/inputoutput-options). The teamspace's labels that aren't archived. Use their gids to label the teamspace's tickets.",
        readOnly: true,
      }),
    ),
  }),
])

export const CommandTeamspaceCreateRequestSchema = t.Object({
  workspace: t.String({
    example: '12345',
    description: 'The gid of the workspace to create the teamspace in.',
  }),
  name: t.String({
    example: 'Platform',
    description: 'The name of the teamspace, 1 to 200 characters.',
  }),
  description: t.Optional(
    t.String({
      example: 'Everything the platform team is working on.',
      description:
        "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
    }),
  ),
  html_description: t.Optional(
    t.String({
      example: '<body>Everything the platform team is working on.</body>',
      description:
        "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
    }),
  ),
  ticket_prefix: t.Optional(
    t.String({
      example: 'CODE',
      description:
        "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Defaults to a prefix derived from `name`.",
    }),
  ),
  cycle_length_weeks: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The length of each cycle in weeks, 1 to 12. Defaults to 1.',
    }),
  ),
  cycle_start_on: t.Optional(
    t.Date({
      example: '2026-11-02',
      description:
        'The start date of one cycle; all other cycles line up with it. Defaults to the Monday of the current week (UTC). No earlier than today minus (7 x `cycle_length_weeks` - 1) days.',
    }),
  ),
})

export const CommandTeamspaceUpdateRequestSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'Platform',
      description: 'The name of the teamspace, 1 to 200 characters.',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Everything the platform team is working on.',
      description:
        "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
    }),
  ),
  html_description: t.Optional(
    t.String({
      example: '<body>Everything the platform team is working on.</body>',
      description:
        "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
    }),
  ),
  ticket_prefix: t.Optional(
    t.String({
      example: 'CODE',
      description:
        "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Changing it changes the prefix of every existing ticket ID in the teamspace; the numbers stay the same.",
    }),
  ),
  cycle_length_weeks: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'The length of each cycle in weeks, 1 to 12. When only `cycle_length_weeks` changes, the current start date is kept and, if the cycle it starts no longer includes today, moved forward by whole cycles.',
    }),
  ),
  cycle_start_on: t.Optional(
    t.Date({
      example: '2026-11-02',
      description:
        'The start date of one cycle; all other cycles line up with it. No earlier than today minus (7 x `cycle_length_weeks` - 1) days, so the cycle it starts includes today or begins later.',
    }),
  ),
})

export const CommandTicketResponseSchema = t.Intersect([
  CommandTicketCompactSchema,
  t.Object({
    description: t.ReadonlyOptional(
      t.String({
        example: 'Return the full ticket object.',
        description: "The ticket's description as plain text.",
        readOnly: true,
      }),
    ),
    html_description: t.ReadonlyOptional(
      t.String({
        example: '<body>Return the full ticket object.</body>',
        description:
          "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text).",
        readOnly: true,
      }),
    ),
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          {
            description:
              'The workspace the ticket belongs to, which is the workspace of its teamspace and releases.',
            readOnly: true,
          },
        ),
      ]),
    ),
    teamspace: t.Optional(
      t.Intersect([
        CommandTeamspaceCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                'The teamspace the ticket belongs to. `null` when the ticket is only in releases.',
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    type: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(['feature', 'bug', 'chore'], {
          example: 'feature',
          description: "The ticket's type.",
          readOnly: true,
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    size: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(['s', 'm', 'l', 'xl'], {
          example: 'm',
          description:
            "[Opt In](/docs/inputoutput-options). The ticket's size, or `null` when the ticket has no size.",
          readOnly: true,
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    work_stage: t.Optional(
      t.Intersect([
        CommandWorkStageCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                "The ticket's work stage, one of its teamspace's work stages. `null` when the ticket has no teamspace.",
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    is_completed: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          "`true` when the ticket's work stage is in the completed or canceled category.",
        readOnly: true,
      }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2012-02-22T02:06:58.147Z',
          description:
            "The time at which the ticket was completed, or `null` if it isn't completed.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    assignee: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Union([
          t.Object({}, { description: 'The user the ticket is assigned to.', readOnly: true }),
          t.Null(),
        ]),
      ]),
    ),
    labels: t.ReadonlyOptional(
      t.Array(CommandLabelCompactSchema, {
        description:
          "[Opt In](/docs/inputoutput-options). The ticket's labels, from its teamspace's labels. Empty for a ticket without a teamspace. Set them on create with `labels` in the request body, and change them later with `/labels/add` and `/labels/remove`.",
        readOnly: true,
      }),
    ),
    releases: t.ReadonlyOptional(
      t.Array(CommandReleaseCompactSchema, {
        description: 'The releases the ticket belongs to.',
        readOnly: true,
      }),
    ),
    dependencies: t.ReadonlyOptional(
      t.Array(t.Union([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]), {
        description:
          '[Opt In](/docs/inputoutput-options). What this ticket waits on: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependencies` and `/tasks/{task_gid}/removeDependencies`.',
        readOnly: true,
      }),
    ),
    dependents: t.ReadonlyOptional(
      t.Array(t.Union([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]), {
        description:
          '[Opt In](/docs/inputoutput-options). What waits on this ticket: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependents` and `/tasks/{task_gid}/removeDependents`.',
        readOnly: true,
      }),
    ),
    todos: t.ReadonlyOptional(
      t.Array(CommandTodoCompactSchema, {
        description: "The ticket's to-dos, in the order the ticket shows them.",
        readOnly: true,
      }),
    ),
    delegated_coding_agents: t.ReadonlyOptional(
      t.Array(CommandCodingAgentCompactSchema, {
        description:
          "[Opt In](/docs/inputoutput-options). Coding agents the ticket or one of its to-dos was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
        readOnly: true,
      }),
    ),
    coding_agent_sessions: t.ReadonlyOptional(
      t.Array(CommandCodingAgentSessionCompactSchema, {
        description:
          "[Opt In](/docs/inputoutput-options). Coding agent sessions started on the ticket or one of its to-dos that aren't archived, newest first.",
        readOnly: true,
      }),
    ),
    code_changes: t.ReadonlyOptional(
      t.Array(CommandCodeChangeSchema, {
        description:
          '[Opt In](/docs/inputoutput-options). Pull requests and merge requests linked to the ticket by a code hosting integration. A pull request linked to several tickets appears on each of them.',
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the ticket was created.',
        readOnly: true,
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the ticket was last changed.',
        readOnly: true,
      }),
    ),
    permalink_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'https://app.asana.com/1/12345/dev/space/67890/ticket/321654',
          description:
            'A url that points directly to the ticket in Command. `null` when the ticket has no teamspace.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    predicted_start_on: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2026-11-02',
          description:
            "[Opt In](/docs/inputoutput-options). The day Command's forecast expects work on the ticket to start, or `null` when there's no forecast.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    predicted_completion_on: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2026-11-13',
          description:
            "[Opt In](/docs/inputoutput-options). The day Command's forecast expects the ticket to be completed, or `null` when there's no forecast.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const CommandTicketCreateRequestSchema = t.Object({
  silent: t.Optional(
    t.Boolean({
      description:
        'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
      default: false,
    }),
  ),
  name: t.String({ example: 'Add the to-do endpoints', description: 'The name of the ticket.' }),
  teamspace: t.Optional(
    t.String({
      example: '12345',
      description:
        'The gid of the teamspace to create the ticket in. Send `teamspace`, `releases` or both.',
    }),
  ),
  releases: t.Optional(
    t.Array(t.String(), {
      example: ['12345'],
      description:
        "The gids of the releases to add the ticket to. Required when `teamspace` isn't sent. A release that isn't linked to the ticket's teamspace yet gets linked.",
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Return the full ticket object.',
      description:
        "The ticket's description as plain text. Send `description` or `html_description`, not both.",
    }),
  ),
  html_description: t.Optional(
    t.String({
      example: '<body>Return the full ticket object.</body>',
      description:
        "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['feature', 'bug', 'chore'], {
      example: 'bug',
      description: "The ticket's type. Defaults to `feature`.",
      default: undefined,
    }),
  ),
  size: t.Optional(
    t.UnionEnum(['s', 'm', 'l', 'xl'], {
      example: 'm',
      description: "The ticket's size. Needs the workspace's Size field.",
      default: undefined,
    }),
  ),
  work_stage: t.Optional(
    t.String({
      example: '12345',
      description:
        "The gid of one of the teamspace's work stages. If omitted, defaults to the teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise.",
    }),
  ),
  assignee: t.Optional(
    t.String({
      example: '12345',
      description:
        'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user.',
    }),
  ),
  labels: t.Optional(
    t.Array(t.String(), {
      example: ['12345'],
      description: "Gids of the teamspace's labels to put on the ticket. Needs a teamspace.",
    }),
  ),
})

export const CommandTicketLabelsRequestSchema = t.Object({
  labels: t.Array(t.String(), {
    example: ['12345', '67890'],
    description: 'The gids of the labels.',
  }),
})

export const CommandTicketUpdateRequestSchema = t.Object({
  silent: t.Optional(
    t.Boolean({
      description:
        'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
      default: false,
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Add the to-do endpoints', description: 'The name of the ticket.' }),
  ),
  description: t.Optional(
    t.String({
      example: 'Return the full ticket object.',
      description:
        "The ticket's description as plain text. Send `description` or `html_description`, not both.",
    }),
  ),
  html_description: t.Optional(
    t.String({
      example: '<body>Return the full ticket object.</body>',
      description:
        "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['feature', 'bug', 'chore'], {
      example: 'bug',
      description: "The ticket's type.",
      default: undefined,
    }),
  ),
  size: t.Optional(
    t.Union([
      t.UnionEnum(['s', 'm', 'l', 'xl'], {
        example: 'm',
        description: "The ticket's size. `null` clears it. Needs the workspace's Size field.",
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  work_stage: t.Optional(
    t.String({
      example: '12345',
      description: "The gid of one of the ticket's teamspace work stages.",
    }),
  ),
  assignee: t.Optional(
    t.Union([
      t.String({
        example: '12345',
        description:
          'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the ticket.',
      }),
      t.Null(),
    ]),
  ),
  teamspace: t.Optional(
    t.Union([
      t.String({
        example: '12345',
        description:
          "The gid of the teamspace to put the ticket in, or `null` to take the ticket out of its teamspace. Moving a ticket to another teamspace sets its work stage to the new teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise. An explicit `work_stage` in the same request takes precedence. `null` needs the ticket to be in at least one release.",
      }),
      t.Null(),
    ]),
  ),
})

export const CommandTodoCreateRequestSchema = t.Object({
  name: t.String({ example: 'Write the tests', description: 'The name of the to-do.' }),
  assignee: t.Optional(
    t.String({
      example: '12345',
      description:
        'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user.',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '124816',
      description:
        "A to-do of the ticket to insert the new to-do before. Send `insert_before` or `insert_after`, not both. Without either, the to-do goes at the end of the ticket's to-dos.",
    }),
  ),
  insert_after: t.Optional(
    t.String({
      example: '987654',
      description:
        'A to-do of the ticket to insert the new to-do after. Send `insert_before` or `insert_after`, not both.',
    }),
  ),
})

export const CommandTodoUpdateRequestSchema = t.Object({
  name: t.Optional(t.String({ example: 'Write the tests', description: 'The name of the to-do.' })),
  assignee: t.Optional(
    t.Union([
      t.String({
        example: '12345',
        description:
          'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the to-do.',
      }),
      t.Null(),
    ]),
  ),
  is_completed: t.Optional(
    t.Boolean({ example: true, description: '`true` completes the to-do, `false` reopens it.' }),
  ),
})

export const CommandTodoResponseSchema = t.Intersect([
  CommandTodoCompactSchema,
  t.Object({
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          {
            description: "The workspace the to-do belongs to, which is its ticket's workspace.",
            readOnly: true,
          },
        ),
      ]),
    ),
    ticket: t.Optional(
      t.Intersect([
        CommandTicketCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                'The ticket the to-do belongs to. `null` when the to-do has no ticket you can see, for example because the ticket is in the trash.',
              readOnly: true,
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    assignee: t.Optional(
      t.Intersect([
        UserCompactSchema,
        t.Union([t.Object({}, { description: 'The user the to-do is assigned to.' }), t.Null()]),
      ]),
    ),
    is_completed: t.Optional(
      t.Boolean({ example: false, description: 'Whether the to-do is done.' }),
    ),
    completed_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2012-02-22T02:06:58.147Z',
          description:
            "The time at which the to-do was completed, or `null` if it isn't completed.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    delegated_coding_agents: t.ReadonlyOptional(
      t.Array(CommandCodingAgentCompactSchema, {
        description:
          "[Opt In](/docs/inputoutput-options). Coding agents the to-do was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
        readOnly: true,
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the to-do was created.',
        readOnly: true,
      }),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The time at which the to-do was last changed.',
        readOnly: true,
      }),
    ),
  }),
])
