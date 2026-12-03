import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AgentCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['agent'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.literal('asana_teammate'),
          v.description('The subtype of the agent. `asana_teammate` is an Asana-built teammate.'),
          v.metadata({ examples: ['asana_teammate'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The display name of the agent.'),
          v.metadata({ examples: ['Developer Blog Writer'], readOnly: true }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'AgentCompact' }),
)

export type AgentCompact = v.InferOutput<typeof AgentCompactSchema>

export const WorkspaceCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['workspace'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the workspace.'),
          v.metadata({ examples: ['My Company Workspace'] }),
        ),
      }),
    ),
    v.description(
      'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
    ),
  ),
  v.metadata({ ref: 'WorkspaceCompact' }),
)

export type WorkspaceCompact = v.InferOutput<typeof WorkspaceCompactSchema>

export const AgentResponseSchema = v.pipe(
  v.intersect([
    AgentCompactSchema,
    v.object({
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A brief description of what the agent does.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      behavior_guidance: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("A description of the agent's behavior."),
          v.metadata({ readOnly: true }),
        ),
      ),
      workspace: v.pipe(
        v.intersect([WorkspaceCompactSchema, v.object({})]),
        v.description('The workspace this agent is instantiated within.'),
        v.metadata({ readOnly: true }),
      ),
      photo: v.optional(
        v.pipe(
          v.nullable(
            v.partial(
              v.object({
                image_21x21: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image at 21x21 pixels.'),
                ),
                image_27x27: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image at 27x27 pixels.'),
                ),
                image_36x36: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image at 36x36 pixels.'),
                ),
                image_60x60: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image at 60x60 pixels.'),
                ),
                image_128x128: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image at 128x128 pixels.'),
                ),
                image_1024x1024: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('JPEG image at 1024x1024 pixels.'),
                ),
              }),
            ),
          ),
          v.description(
            "A map of the agent's avatar image in various sizes, or null if no photo is set.",
          ),
          v.metadata({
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
          }),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'AgentResponse' }),
)

export type AgentResponse = v.InferOutput<typeof AgentResponseSchema>

export const AllocationBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['allocation'], readOnly: true }),
        ),
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The localized day on which the allocation starts.'),
          v.metadata({ examples: ['2024-02-28'] }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The localized day on which the allocation ends.'),
          v.metadata({ examples: ['2024-02-28'] }),
        ),
        effort: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                type: v.pipe(
                  v.picklist(['hours', 'percent']),
                  v.description(
                    'The units used for tracking effort on an allocation, either "hours" or "percent".',
                  ),
                ),
                value: v.pipe(
                  v.number(),
                  v.description('The numeric effort value on the allocation.'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
          ),
          v.description(
            'The amount of time associated with the allocation, represented as a percentage or number of hours.',
          ),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'AllocationBase' }),
)

export type AllocationBase = v.InferOutput<typeof AllocationBaseSchema>

export const UserCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['user'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description("*Read-only except when same user as requester*. The user's name."),
          v.metadata({ examples: ['Greg Sanchez'] }),
        ),
      }),
    ),
    v.description(
      'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
    ),
  ),
  v.metadata({ ref: 'UserCompact' }),
)

export type UserCompact = v.InferOutput<typeof UserCompactSchema>

export const ProjectCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['project'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
          ),
          v.metadata({ examples: ['Stuff to buy'] }),
        ),
        resource_subtype: v.pipe(
          v.picklist(['default_project', 'custom']),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['default_project'] }),
        ),
      }),
    ),
    v.description(
      'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
    ),
  ),
  v.metadata({ ref: 'ProjectCompact' }),
)

export type ProjectCompact = v.InferOutput<typeof ProjectCompactSchema>

export const AllocationResponseSchema = v.pipe(
  v.intersect([
    AllocationBaseSchema,
    v.partial(
      v.object({
        assignee: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of allocation resource.'),
                  v.metadata({ examples: ['Greg Sanchez'] }),
                ),
              }),
            ),
            v.description('The user or placeholder assigned to the allocation.'),
          ),
        ]),
        created_by: v.pipe(
          UserCompactSchema,
          v.description('The user who created the allocation.'),
        ),
        parent: v.pipe(ProjectCompactSchema, v.description('The project the allocation is on.')),
        resource_subtype: v.pipe(
          v.string(),
          v.description('The subtype of the allocation.'),
          v.metadata({ examples: ['project_allocation'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'AllocationResponse' }),
)

export type AllocationResponse = v.InferOutput<typeof AllocationResponseSchema>

export const AllocationRequestSchema = v.pipe(
  v.intersect([
    AllocationBaseSchema,
    v.partial(
      v.object({
        assignee: v.pipe(
          v.string(),
          v.description(
            'Globally unique identifier for the user or placeholder assigned to the allocation.',
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Globally unique identifier for the project the allocation is on.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'AllocationRequest' }),
)

export type AllocationRequest = v.InferOutput<typeof AllocationRequestSchema>

export const EnumOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['enum_option'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the enum option.'),
          v.metadata({ examples: ['Low'] }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not the enum option is a selectable value for the custom field.',
          ),
          v.metadata({ examples: [true] }),
        ),
        color: v.pipe(
          v.string(),
          v.description('The color of the enum option. Defaults to `none`.'),
          v.metadata({ examples: ['blue'] }),
        ),
      }),
    ),
    v.description(
      'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
    ),
  ),
  v.metadata({ ref: 'EnumOption' }),
)

export type EnumOption = v.InferOutput<typeof EnumOptionSchema>

export const CustomFieldCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['custom_field'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the custom field.'),
          v.metadata({ examples: ['Status'] }),
        ),
        type: v.pipe(
          v.picklist(['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference']),
          v.description(
            '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
          ),
          v.metadata({ readOnly: true }),
        ),
        enum_options: v.pipe(
          v.array(EnumOptionSchema),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
          ),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. This field applies only to [custom field values](/docs/custom-fields-guide#/accessing-custom-field-values-on-tasks-or-projects) and is not available for [custom field definitions](/docs/custom-fields-guide#/accessing-custom-field-definitions).\nDetermines if the custom field is enabled or not. For more details, see the [Custom Fields documentation](/docs/custom-fields-guide#/enabled-and-disabled-values).',
          ),
          v.metadata({ examples: [true], readOnly: true }),
        ),
        representation_type: v.pipe(
          v.picklist([
            'text',
            'enum',
            'multi_enum',
            'number',
            'date',
            'people',
            'formula',
            'custom_id',
            'reference',
          ]),
          v.description('This field tells the type of the custom field.'),
          v.metadata({ examples: ['number'], readOnly: true }),
        ),
        id_prefix: v.pipe(
          v.nullable(v.string()),
          v.description('This field is the unique custom ID string for the custom field.'),
          v.metadata({ examples: ['ID'] }),
        ),
        input_restrictions: v.pipe(
          v.array(
            v.pipe(
              v.picklist(['task', 'project', 'portfolio', 'goal', 'team', 'record']),
              v.description(
                '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
              ),
            ),
          ),
          v.metadata({ examples: [['task']] }),
        ),
        is_formula_field: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. This flag describes whether a custom field is a formula custom field.',
          ),
          v.metadata({ examples: [false] }),
        ),
        is_lookup_field: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
          ),
          v.metadata({ examples: [false] }),
        ),
        date_value: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                date: v.pipe(
                  v.string(),
                  v.description('A string representing the date in YYYY-MM-DD format.'),
                  v.metadata({ examples: ['2024-08-23'] }),
                ),
                date_time: v.pipe(
                  v.string(),
                  v.description(
                    'A string representing the date in ISO 8601 format. If no time value is selected, the value of `date-time` will be `null`.',
                  ),
                  v.metadata({ examples: ['2024-08-23T22:00:00.000Z'] }),
                ),
              }),
            ),
          ),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
          ),
        ),
        enum_value: v.intersect([
          EnumOptionSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
            ),
          ),
        ]),
        multi_enum_values: v.pipe(
          v.array(EnumOptionSchema),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
          ),
        ),
        number_value: v.pipe(
          v.nullable(v.number()),
          v.description('*Conditional*. This number is the value of a `number` custom field.'),
          v.metadata({ examples: [5.2] }),
        ),
        text_value: v.pipe(
          v.nullable(v.string()),
          v.description('*Conditional*. This string is the value of a `text` custom field.'),
          v.metadata({ examples: ['Some Value'] }),
        ),
        display_value: v.pipe(
          v.nullable(v.string()),
          v.description(
            "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
          ),
          v.metadata({ examples: ['blue'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [custom fields](/reference/custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
    ),
  ),
  v.metadata({ ref: 'CustomFieldCompact' }),
)

export type CustomFieldCompact = v.InferOutput<typeof CustomFieldCompactSchema>

export const CustomFieldBaseSchema = v.pipe(
  v.intersect([
    CustomFieldCompactSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/inputoutput-options). The description of the custom field.',
          ),
          v.metadata({ examples: ['Development team priority'] }),
        ),
        enum_options: v.pipe(
          v.array(EnumOptionSchema),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
          ),
        ),
        precision: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Only relevant for custom fields of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
          ),
          v.metadata({ examples: [2] }),
        ),
        format: v.pipe(
          v.picklist(['currency', 'identifier', 'percentage', 'custom', 'duration', 'none']),
          v.description('The format of this custom field.'),
          v.metadata({ examples: ['custom'] }),
        ),
        currency_code: v.pipe(
          v.nullable(v.string()),
          v.description(
            'ISO 4217 currency code to format this custom field. This will be null if the `format` is not `currency`.',
          ),
          v.metadata({ examples: ['EUR'] }),
        ),
        custom_label: v.pipe(
          v.nullable(v.string()),
          v.description(
            'This is the string that appears next to the custom field value. This will be null if the `format` is not `custom`.',
          ),
          v.metadata({ examples: ['gold pieces'] }),
        ),
        custom_label_position: v.pipe(
          v.nullable(v.picklist(['prefix', 'suffix'])),
          v.description(
            'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
          ),
          v.metadata({ examples: ['suffix'] }),
        ),
        is_global_to_workspace: v.pipe(
          v.boolean(),
          v.description(
            'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
          ),
          v.metadata({ examples: [true], readOnly: true }),
        ),
        has_notifications_enabled: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
          ),
          v.metadata({ examples: [true] }),
        ),
        asana_created_field: v.pipe(
          v.nullable(
            v.picklist([
              'a_v_requirements',
              'account_name',
              'actionable',
              'align_shipping_link',
              'align_status',
              'allotted_time',
              'appointment',
              'approval_stage',
              'approved',
              'article_series',
              'board_committee',
              'browser',
              'campaign_audience',
              'campaign_project_status',
              'campaign_regions',
              'channel_primary',
              'client_topic_type',
              'complete_by',
              'contact',
              'contact_email_address',
              'content_channels',
              'content_channels_needed',
              'content_stage',
              'content_type',
              'contract',
              'contract_status',
              'cost',
              'creation_stage',
              'creative_channel',
              'creative_needed',
              'creative_needs',
              'data_sensitivity',
              'deal_size',
              'delivery_appt',
              'delivery_appt_date',
              'department',
              'department_responsible',
              'design_request_needed',
              'design_request_type',
              'discussion_category',
              'do_this_task',
              'editorial_content_status',
              'editorial_content_tag',
              'editorial_content_type',
              'effort',
              'effort_level',
              'est_completion_date',
              'estimated_time',
              'estimated_value',
              'expected_cost',
              'external_steps_needed',
              'favorite_idea',
              'feedback_type',
              'financial',
              'funding_amount',
              'grant_application_process',
              'hiring_candidate_status',
              'idea_status',
              'ids_link',
              'ids_patient_link',
              'implementation_stage',
              'insurance',
              'interview_area',
              'interview_question_score',
              'itero_scan_link',
              'job_s_applied_to',
              'lab',
              'launch_status',
              'lead_status',
              'localization_language',
              'localization_market_team',
              'localization_status',
              'meeting_minutes',
              'meeting_needed',
              'minutes',
              'mrr',
              'must_localize',
              'name_of_foundation',
              'need_to_follow_up',
              'next_appointment',
              'next_steps_sales',
              'num_people',
              'number_of_user_reports',
              'office_location',
              'onboarding_activity',
              'owner',
              'participants_needed',
              'patient_date_of_birth',
              'patient_email',
              'patient_phone',
              'patient_status',
              'phone_number',
              'planning_category',
              'point_of_contact',
              'position',
              'post_format',
              'prescription',
              'priority',
              'priority_level',
              'product',
              'product_stage',
              'progress',
              'project_size',
              'project_status',
              'proposed_budget',
              'publish_status',
              'reason_for_scan',
              'referral',
              'request_type',
              'research_status',
              'responsible_department',
              'responsible_team',
              'risk_assessment_status',
              'room_name',
              'sales_counterpart',
              'sentiment',
              'shipping_link',
              'social_channels',
              'stage',
              'status',
              'status_design',
              'status_of_initiative',
              'system_setup',
              'task_progress',
              'team',
              'team_marketing',
              'team_responsible',
              'time_it_takes_to_complete_tasks',
              'timeframe',
              'treatment_type',
              'type_work_requests_it',
              'use_agency',
              'user_name',
              'vendor_category',
              'vendor_type',
              'word_count',
            ]),
          ),
          v.description(
            '*Conditional*. A unique identifier to associate this field with the template source of truth.',
          ),
          v.metadata({ examples: ['priority'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CustomFieldBase' }),
)

export type CustomFieldBase = v.InferOutput<typeof CustomFieldBaseSchema>

export const CustomFieldRequestSchema = v.pipe(
  v.intersect([
    CustomFieldBaseSchema,
    v.object({
      workspace: v.pipe(
        v.string(),
        v.description('*Create-Only* The workspace to create a custom field in.'),
        v.metadata({ examples: ['1331'] }),
      ),
      owned_by_app: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Allow-listed*. Instructs the API that this Custom Field is app-owned. This parameter is allow-listed to specific apps at this point in time. For apps that are not allow-listed, providing this parameter will result in a `403 Forbidden`.',
          ),
        ),
      ),
      people_value: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
              ),
            ),
          ),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs, emails, or the string "me", reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
          ),
          v.metadata({ examples: [['12345']] }),
        ),
      ),
      reference_value: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('The GID of an object.'))),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of GIDs reflects the objects to be written to a `reference` custom field. Note that *write* operations will replace existing objects (if any) in the custom field with the objects specified in this array.',
          ),
          v.metadata({ examples: [['12345']] }),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'CustomFieldRequest' }),
)

export type CustomFieldRequest = v.InferOutput<typeof CustomFieldRequestSchema>

export const CustomFieldCreateRequestSchema = v.pipe(
  v.intersect([
    CustomFieldRequestSchema,
    v.object({
      resource_subtype: v.pipe(
        v.picklist(['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference']),
        v.description('The type of the custom field. Must be one of the given values.'),
        v.metadata({ examples: ['text'] }),
      ),
    }),
  ]),
  v.metadata({ ref: 'CustomFieldCreateRequest' }),
)

export type CustomFieldCreateRequest = v.InferOutput<typeof CustomFieldCreateRequestSchema>

export const AddCustomFieldSettingRequestSchema = v.pipe(
  v.object({
    custom_field: v.union([
      v.pipe(
        v.string(),
        v.description('The custom field to associate with this container.'),
        v.metadata({ examples: ['14916'] }),
      ),
      CustomFieldCreateRequestSchema,
    ]),
    is_important: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    insert_before: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
        ),
        v.metadata({ examples: ['1331'] }),
      ),
    ),
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
        ),
        v.metadata({ examples: ['1331'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'AddCustomFieldSettingRequest' }),
)

export type AddCustomFieldSettingRequest = v.InferOutput<typeof AddCustomFieldSettingRequestSchema>

export const AddFollowersRequestSchema = v.pipe(
  v.object({
    followers: v.pipe(
      v.string(),
      v.description(
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      ),
      v.metadata({ examples: ['521621,621373'] }),
    ),
  }),
  v.metadata({ ref: 'AddFollowersRequest' }),
)

export type AddFollowersRequest = v.InferOutput<typeof AddFollowersRequestSchema>

export const AddMembersRequestSchema = v.pipe(
  v.object({
    members: v.pipe(
      v.string(),
      v.description(
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      ),
      v.metadata({ examples: ['521621,621373'] }),
    ),
  }),
  v.metadata({ ref: 'AddMembersRequest' }),
)

export type AddMembersRequest = v.InferOutput<typeof AddMembersRequestSchema>

export const AsanaNamedResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the object.'),
          v.metadata({ examples: ['Bug Task'] }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'AsanaNamedResource' }),
)

export type AsanaNamedResource = v.InferOutput<typeof AsanaNamedResourceSchema>

export const AsanaResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'AsanaResource' }),
)

export type AsanaResource = v.InferOutput<typeof AsanaResourceSchema>

export const AttachmentCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['attachment'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the file.'),
          v.metadata({ examples: ['Screenshot.png'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
          ),
          v.metadata({ examples: ['dropbox'] }),
        ),
      }),
    ),
    v.description(
      "An *attachment* object represents any file attached to a task in Asana, whether it's an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.",
    ),
  ),
  v.metadata({ ref: 'AttachmentCompact' }),
)

export type AttachmentCompact = v.InferOutput<typeof AttachmentCompactSchema>

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = v.InferOutput<typeof AttachmentBaseSchema>

export const AttachmentRequestSchema = v.pipe(
  v.object({
    resource_subtype: v.optional(
      v.pipe(
        v.picklist(['asana', 'external']),
        v.description(
          'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
        ),
        v.metadata({ examples: ['external'] }),
      ),
    ),
    file: v.optional(v.pipe(v.file(), v.description('Required for `asana` attachments.\n'))),
    parent: v.pipe(
      v.string(),
      v.description(
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
        ),
      ),
    ),
    connect_to_app: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AttachmentRequest' }),
)

export type AttachmentRequest = v.InferOutput<typeof AttachmentRequestSchema>

export const TaskCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the task.'),
          v.metadata({ examples: ['Bug Task'] }),
        ),
        resource_subtype: v.pipe(
          v.picklist(['default_task', 'milestone', 'approval', 'custom']),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
          ),
          v.metadata({ examples: ['default_task'] }),
        ),
        created_by: v.pipe(
          v.partial(
            v.object({
              gid: v.pipe(
                v.string(),
                v.description('Globally unique identifier of the resource.'),
                v.metadata({ examples: ['1111'] }),
              ),
              resource_type: v.pipe(
                v.string(),
                v.description('The type of resource.'),
                v.metadata({ examples: ['user'] }),
              ),
            }),
          ),
          v.description(
            '[Opt In](/docs/inputoutput-options). A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The *task* is the basic object around which many operations in Asana are centered.',
    ),
  ),
  v.metadata({ ref: 'TaskCompact' }),
)

export type TaskCompact = v.InferOutput<typeof TaskCompactSchema>

export const AttachmentResponseSchema = v.pipe(
  v.intersect([
    AttachmentCompactSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        download_url: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
          ),
          v.metadata({
            examples: ['https://s3.amazonaws.com/assets/1234/Screenshot.png'],
            readOnly: true,
          }),
        ),
        permanent_url: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'A stable URL for accessing the attachment through the Asana web application. This URL redirects to the file download location (e.g., an S3 link) if the user is authenticated and authorized to view the parent object (e.g., a task). Unauthorized users will receive a `403 Forbidden` response. This link is persistent and does not expire, but requires an active session to resolve.',
          ),
          v.metadata({
            examples: ['https://app.asana.com/app/asana/-/get_asset?asset_id=1234567890'],
            readOnly: true,
          }),
        ),
        host: v.pipe(
          v.string(),
          v.description(
            'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
          ),
          v.metadata({ examples: ['dropbox'], readOnly: true }),
        ),
        parent: v.intersect([
          TaskCompactSchema,
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  resource_subtype: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The resource subtype of the parent resource that the filter applies to.',
                    ),
                    v.metadata({ examples: ['default_task'] }),
                  ),
                }),
              ),
            ),
            v.description('The task this attachment is attached to.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The size of the attachment in bytes. Only present when the `resource_subtype` is `asana`.',
          ),
          v.metadata({ examples: [12345], readOnly: true }),
        ),
        view_url: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'The URL where the attachment can be viewed, which may be friendlier to users in a browser than just directing them to a raw file. May be null if no view URL exists for the service.',
          ),
          v.metadata({
            examples: ['https://www.dropbox.com/s/123/Screenshot.png'],
            readOnly: true,
          }),
        ),
        connected_to_app: v.pipe(
          v.boolean(),
          v.description(
            'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'AttachmentResponse' }),
)

export type AttachmentResponse = v.InferOutput<typeof AttachmentResponseSchema>

export const AuditLogEventActorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actor_type: v.pipe(
          v.picklist([
            'user',
            'asana',
            'asana_support',
            'anonymous',
            'external_administrator',
            'data_retention_policy',
          ]),
          v.description(
            'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, `external_administrator`, or `data_retention_policy`.',
          ),
          v.metadata({ examples: ['user'] }),
        ),
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the actor, if it is a user.'),
          v.metadata({ examples: ['1111'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the actor, if it is a user.'),
          v.metadata({ examples: ['Greg Sanchez'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email of the actor, if it is a user.'),
          v.metadata({ examples: ['gregsanchez@example.com'] }),
        ),
      }),
    ),
    v.description('The entity that triggered the event. Will typically be a user.'),
  ),
  v.metadata({ ref: 'AuditLogEventActor' }),
)

export type AuditLogEventActor = v.InferOutput<typeof AuditLogEventActorSchema>

export const AuditLogEventResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resource_type: v.pipe(
          v.string(),
          v.description('The type of resource.'),
          v.metadata({ examples: ['task'] }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description('The subtype of resource. Most resources will not have a subtype.'),
          v.metadata({ examples: ['milestone'] }),
        ),
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource.'),
          v.metadata({ examples: ['1111'] }),
        ),
        name: v.pipe(
          v.nullable(v.string()),
          v.description('The name of the resource.'),
          v.metadata({ examples: ['Example Task'] }),
        ),
        email: v.pipe(v.string(), v.description('The email of the resource, if applicable.')),
      }),
    ),
    v.description('The primary object that was affected by this event.'),
  ),
  v.metadata({ ref: 'AuditLogEventResource' }),
)

export type AuditLogEventResource = v.InferOutput<typeof AuditLogEventResourceSchema>

export const AuditLogEventDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        old_value: v.pipe(
          v.nullable(v.string()),
          v.description('The previous value of the field that was modified in the audited event.'),
        ),
        new_value: v.pipe(
          v.nullable(v.string()),
          v.description('The new value after the modification in the audited event.'),
        ),
        group: v.pipe(
          v.any(),
          v.description(
            'The division or organizational unit where the event occurred. Primarily used to scope role change events (e.g., `user_division_admin_role_changed`), but may appear in other contexts involving group-level changes.',
          ),
        ),
        saml_response: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The response received from the IdP when a user logs in with SAML SSO. Present on `user_login_failed` and `user_login_succeeded` events.',
          ),
        ),
      }),
    ),
    v.description('Event specific details. The schema will vary depending on the `event_type`.'),
  ),
  v.metadata({ ref: 'AuditLogEventDetails' }),
)

export type AuditLogEventDetails = v.InferOutput<typeof AuditLogEventDetailsSchema>

export const AuditLogEventContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context_type: v.pipe(
          v.picklist(['web', 'desktop', 'mobile', 'asana_support', 'asana', 'email', 'api']),
          v.description(
            'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
          ),
          v.metadata({ examples: ['web'] }),
        ),
        api_authentication_method: v.pipe(
          v.picklist(['cookie', 'oauth', 'personal_access_token', 'service_account']),
          v.description(
            'The authentication method used in the context of an API request.\nOnly present if the `context_type` is `api`. Can be one of `cookie`, `oauth`, `personal_access_token`, or `service_account`.',
          ),
        ),
        client_ip_address: v.pipe(
          v.string(),
          v.description('The IP address of the client that initiated the event, if applicable.'),
          v.metadata({ examples: ['1.1.1.1'] }),
        ),
        user_agent: v.pipe(
          v.string(),
          v.description('The user agent of the client that initiated the event, if applicable.'),
          v.metadata({
            examples: [
              'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
            ],
          }),
        ),
        oauth_app_name: v.pipe(
          v.string(),
          v.description(
            'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
          ),
        ),
        rule_name: v.pipe(
          v.string(),
          v.description('The name of the automation rule that initiated the event.'),
          v.metadata({ examples: ['When Task is added to this project'] }),
        ),
        on_behalf_of_user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the user who requested a change via support.'),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
    v.description('The context from which this event originated.'),
  ),
  v.metadata({ ref: 'AuditLogEventContext' }),
)

export type AuditLogEventContext = v.InferOutput<typeof AuditLogEventContextSchema>

export const AuditLogEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the `AuditLogEvent`, as a string.'),
          v.metadata({ examples: ['12345'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the event was created.'),
          v.metadata({ examples: ['2021-01-01T00:00:00.000Z'] }),
        ),
        event_type: v.pipe(
          v.string(),
          v.description('The type of the event.'),
          v.metadata({ examples: ['task_deleted'] }),
        ),
        event_category: v.pipe(
          v.string(),
          v.description('The category that this `event_type` belongs to.'),
          v.metadata({ examples: ['deletion'] }),
        ),
        actor: AuditLogEventActorSchema,
        resource: AuditLogEventResourceSchema,
        details: AuditLogEventDetailsSchema,
        context: AuditLogEventContextSchema,
      }),
    ),
    v.description(
      'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/audit-log-events#supported-audit-log-events) for more details.',
    ),
  ),
  v.metadata({ ref: 'AuditLogEvent' }),
)

export type AuditLogEvent = v.InferOutput<typeof AuditLogEventSchema>

export const BatchRequestActionSchema = v.pipe(
  v.pipe(
    v.object({
      relative_path: v.pipe(
        v.string(),
        v.description(
          'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
        ),
        v.metadata({ examples: ['/tasks/123'] }),
      ),
      method: v.pipe(
        v.picklist(['get', 'post', 'put', 'delete', 'patch', 'head']),
        v.description('The HTTP method you wish to emulate for the action.'),
        v.metadata({ examples: ['get'] }),
      ),
      data: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
          ),
          v.metadata({ examples: [{ assignee: 'me', workspace: '1337' }] }),
        ),
      ),
      options: v.optional(
        v.pipe(
          v.partial(
            v.object({
              limit: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Pagination limit for the request.'),
                v.metadata({ examples: [50] }),
              ),
              offset: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Pagination offset for the request.'),
                v.metadata({ examples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'] }),
              ),
              fields: v.pipe(
                v.array(v.string()),
                v.description('The fields to retrieve in the request.'),
                v.metadata({ examples: [['name', 'gid', 'notes', 'completed']] }),
              ),
            }),
          ),
          v.description(
            'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
          ),
          v.metadata({ examples: [{ limit: 3, fields: ['name', 'notes', 'completed'] }] }),
        ),
      ),
    }),
    v.description('An action object for use in a batch request.'),
  ),
  v.metadata({ ref: 'BatchRequestAction' }),
)

export type BatchRequestAction = v.InferOutput<typeof BatchRequestActionSchema>

export const BatchRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ actions: v.array(BatchRequestActionSchema) })),
    v.description('A request object for use in a batch request.'),
  ),
  v.metadata({ ref: 'BatchRequest' }),
)

export type BatchRequest = v.InferOutput<typeof BatchRequestSchema>

export const BatchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status_code: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The HTTP status code that the invoked endpoint returned.'),
          v.metadata({ examples: [200] }),
        ),
        headers: v.pipe(
          v.object({}),
          v.description(
            'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
          ),
          v.metadata({ examples: [{ location: '/tasks/1234' }] }),
        ),
        body: v.pipe(
          v.object({}),
          v.description('The JSON body that the invoked endpoint returned.'),
          v.metadata({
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
          }),
        ),
      }),
    ),
    v.description('A response object returned from a batch request.'),
  ),
  v.metadata({ ref: 'BatchResponse' }),
)

export type BatchResponse = v.InferOutput<typeof BatchResponseSchema>

export const BudgetCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['budget'], readOnly: true }),
        ),
        budget_type: v.pipe(
          v.picklist(['cost', 'time']),
          v.description(
            'The type of the budget, in "cost" or "time". The value of this property will dictate how the corresponding values for actual, estimate, and total are interpreted.',
          ),
        ),
      }),
    ),
    v.description('A *budget* object represents a budget for a given parent.'),
  ),
  v.metadata({ ref: 'BudgetCompact' }),
)

export type BudgetCompact = v.InferOutput<typeof BudgetCompactSchema>

export const BudgetEstimateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        billable_status_filter: v.pipe(
          v.picklist(['billable', 'non_billable', 'any']),
          v.description(
            'Billable status filter applied to the estimate when `source` is `tasks`. Ignored when `source` is `capacity_plans` or `none`. When not provided, defaults to `billable`.',
          ),
        ),
        source: v.pipe(
          v.picklist(['none', 'tasks', 'capacity_plans']),
          v.description(
            'The data source for the estimate. `tasks`: use task-level estimated time attributed to the parent. `capacity_plans`: use capacity plan estimates attributed to the parent. `none`: disables the estimate; only valid when `enabled` is `false`. When `enabled` is `true`, `source` must not be `none`.',
          ),
          v.metadata({ examples: ['tasks'] }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Controls whether the estimate is displayed in the budget. This flag primarily affects UI presentation and the response payload. When `false` (and `source` is `none`), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description(
      'Defines how the estimate portion of a budget is configured. This object controls whether the estimate is enabled, what data source it uses, and which tasks (by billable status) are included in calculating the estimate value. When disabled (enabled: false and source: none), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
    ),
  ),
  v.metadata({ ref: 'BudgetEstimateRequest' }),
)

export type BudgetEstimateRequest = v.InferOutput<typeof BudgetEstimateRequestSchema>

export const BudgetEstimateResponseSchema = v.pipe(
  v.intersect([
    BudgetEstimateRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          units: v.pipe(
            v.string(),
            v.description(
              'The units of the estimate value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `source` is `none` and `enabled` is `false`, this field will be `null`.',
            ),
            v.metadata({ examples: ['USD'], readOnly: true }),
          ),
          value: v.pipe(
            v.number(),
            v.description(
              'The aggregated estimate value for the budget. This value is computed based on the selected `source` and, when `source` is `tasks`, the specified `billable_status_filter`. When `budget_type` is `time`, represents the aggregated estimated minutes on the parent. When `budget_type` is `cost`, represents the aggregated estimated cost on the parent (estimated time x resource rate). When `source` is `none` and `enabled` is `false`, this field will be `null`.',
            ),
            v.metadata({ examples: [100], readOnly: true }),
          ),
        }),
      ),
      v.description(
        'Represents the computed estimate portion of a budget. This object includes the calculated estimate value and its corresponding units. The estimate reflects aggregated data from the configured source, and when source is tasks, the specified billable_status_filter determines which tasks contribute. When disabled (enabled: false and source: none), both value and units will be null.',
      ),
    ),
  ]),
  v.metadata({ ref: 'BudgetEstimateResponse' }),
)

export type BudgetEstimateResponse = v.InferOutput<typeof BudgetEstimateResponseSchema>

export const BudgetActualRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        billable_status_filter: v.pipe(
          v.picklist(['billable', 'non_billable', 'any']),
          v.description(
            'Billable status filter applied to time tracking entries contributing to the actual value. Determines which entries are included in aggregation. When not provided, defaults to `billable`.',
          ),
          v.metadata({ examples: ['billable'] }),
        ),
      }),
    ),
    v.description(
      'Defines the configuration of the actual portion of a budget. The actual value represents aggregated time tracking data attributed to the budget’s parent. This object controls which time entries are included based on their billable status. When no entries match the selected filter, the value will be 0.',
    ),
  ),
  v.metadata({ ref: 'BudgetActualRequest' }),
)

export type BudgetActualRequest = v.InferOutput<typeof BudgetActualRequestSchema>

export const BudgetActualResponseSchema = v.pipe(
  v.intersect([
    BudgetActualRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          value: v.pipe(
            v.number(),
            v.description(
              'The aggregated actual value for the budget. * When `budget_type` is `time`, represents the total actual minutes from time tracking entries. * When `budget_type` is `cost`, represents the total actual cost, computed as (actual time × resource rate).',
            ),
            v.metadata({ examples: [100], readOnly: true }),
          ),
          units: v.pipe(
            v.string(),
            v.description(
              'The units of the actual value. * When `budget_type` is `time`, units are `"minutes"`. * When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level.',
            ),
            v.metadata({ examples: ['USD'], readOnly: true }),
          ),
        }),
      ),
      v.description(
        'Represents the computed actual portion of a budget. The actual value is derived from time tracking entries attributed to the budget’s parent, filtered according to the specified billable_status_filter. When budget_type is time, it represents minutes; when budget_type is cost, it represents total cost (actual time × resource rate). When no applicable entries exist, value will be 0.',
      ),
    ),
  ]),
  v.metadata({ ref: 'BudgetActualResponse' }),
)

export type BudgetActualResponse = v.InferOutput<typeof BudgetActualResponseSchema>

export const BudgetTotalRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the total value is active and should be displayed in the budget. This flag primarily affects UI presentation and the response payload.',
          ),
          v.metadata({ examples: [true] }),
        ),
        value: v.pipe(
          v.number(),
          v.description(
            "The user-set value for the total budget. When `budget_type` is `time`, represents minutes. When `budget_type` is `cost`, represents the monetary amount in the domain's currency. This value is stored separately for each `budget_type`, so switching between types preserves each value.",
          ),
          v.metadata({ examples: [100] }),
        ),
      }),
    ),
    v.description(
      'Defines how the total portion of a budget is configured. The total represents a user-defined target value, not an aggregated one. This object specifies whether the total is displayed and the current value for the selected budget_type.',
    ),
  ),
  v.metadata({ ref: 'BudgetTotalRequest' }),
)

export type BudgetTotalRequest = v.InferOutput<typeof BudgetTotalRequestSchema>

export const BudgetTotalResponseSchema = v.pipe(
  v.intersect([
    BudgetTotalRequestSchema,
    v.pipe(
      v.partial(
        v.object({
          units: v.pipe(
            v.string(),
            v.description(
              'The units of the total value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `enabled` is `false`, this field will be `null`.',
            ),
            v.metadata({ examples: ['USD'], readOnly: true }),
          ),
        }),
      ),
      v.description(
        'Represents the configured total portion of a budget. The total value is user-defined and may differ for each budget_type. When budget_type is time, it is expressed in minutes; when budget_type is cost, it is expressed in the domain’s ISO 4217 currency code. When enabled is false, both value and units will be null.',
      ),
    ),
  ]),
  v.metadata({ ref: 'BudgetTotalResponse' }),
)

export type BudgetTotalResponse = v.InferOutput<typeof BudgetTotalResponseSchema>

export const BudgetResponseSchema = v.pipe(
  v.intersect([
    BudgetCompactSchema,
    v.partial(
      v.object({
        estimate: BudgetEstimateResponseSchema,
        actual: BudgetActualResponseSchema,
        total: BudgetTotalResponseSchema,
        parent: v.intersect([ProjectCompactSchema, v.object({})]),
      }),
    ),
  ]),
  v.metadata({ ref: 'BudgetResponse' }),
)

export type BudgetResponse = v.InferOutput<typeof BudgetResponseSchema>

export const BudgetRequestSchema = v.pipe(
  v.intersect([
    BudgetCompactSchema,
    v.partial(
      v.object({
        estimate: BudgetEstimateRequestSchema,
        actual: BudgetActualRequestSchema,
        total: BudgetTotalRequestSchema,
        parent: v.pipe(
          v.string(),
          v.description(
            'Globally unique ID of the parent object: project. Can only be set on create, immutable thereafter.',
          ),
          v.metadata({ examples: ['181636'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'BudgetRequest' }),
)

export type BudgetRequest = v.InferOutput<typeof BudgetRequestSchema>

export const CustomFieldResponseSchema = v.pipe(
  v.intersect([
    CustomFieldBaseSchema,
    v.partial(
      v.object({
        representation_type: v.pipe(
          v.picklist([
            'text',
            'enum',
            'multi_enum',
            'number',
            'date',
            'people',
            'formula',
            'custom_id',
            'reference',
          ]),
          v.description('This field tells the type of the custom field.'),
          v.metadata({ examples: ['number'], readOnly: true }),
        ),
        id_prefix: v.pipe(
          v.nullable(v.string()),
          v.description('This field is the unique custom ID string for the custom field.'),
          v.metadata({ examples: ['ID'] }),
        ),
        input_restrictions: v.pipe(
          v.array(
            v.pipe(
              v.picklist(['task', 'project', 'portfolio', 'goal', 'team', 'record']),
              v.description(
                '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
              ),
            ),
          ),
          v.metadata({ examples: [['task']] }),
        ),
        is_formula_field: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. This flag describes whether a custom field is a formula custom field.',
          ),
          v.metadata({ examples: [false] }),
        ),
        is_lookup_field: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
          ),
          v.metadata({ examples: [false] }),
        ),
        is_value_read_only: v.pipe(
          v.boolean(),
          v.description('*Conditional*. This flag describes whether a custom field is read only.'),
          v.metadata({ examples: [false] }),
        ),
        created_by: v.nullable(UserCompactSchema),
        people_value: v.pipe(
          v.array(UserCompactSchema),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/reference/users) objects reflects the values of a `people` custom field.',
          ),
        ),
        reference_value: v.pipe(
          v.array(AsanaNamedResourceSchema),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of objects reflects the values of a `reference` custom field.',
          ),
        ),
        html_text_value: v.pipe(
          v.nullable(v.string()),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `text`. This is the HTML representation of the text value of a custom field, corresponding to the `text_value` plain-text field. See [rich text](/docs/rich-text#reading-rich-text).',
          ),
          v.metadata({ examples: ['<body>Some Value</body>'], readOnly: true }),
        ),
        privacy_setting: v.pipe(
          v.picklist(['public_with_guests', 'public', 'private']),
          v.description(
            'The privacy setting of the custom field. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
          ),
          v.metadata({ examples: ['public_with_guests'] }),
        ),
        default_access_level: v.pipe(
          v.picklist(['admin', 'editor', 'user']),
          v.description(
            "The default access level when inviting new members to the custom field. This isn't applied when the `privacy_setting` is `private`, or the user is a guest. For local fields in a project or portfolio, the user must additionally have permission to modify the container itself.",
          ),
          v.metadata({ examples: ['user'] }),
        ),
        resource_subtype: v.pipe(
          v.picklist(['text', 'enum', 'multi_enum', 'number', 'date', 'people', 'reference']),
          v.description('The type of the custom field. Must be one of the given values.\n'),
          v.metadata({ examples: ['text'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CustomFieldResponse' }),
)

export type CustomFieldResponse = v.InferOutput<typeof CustomFieldResponseSchema>

export const CustomFieldSettingCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['custom_field_setting'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
    ),
  ),
  v.metadata({ ref: 'CustomFieldSettingCompact' }),
)

export type CustomFieldSettingCompact = v.InferOutput<typeof CustomFieldSettingCompactSchema>

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = v.InferOutput<typeof CustomFieldSettingBaseSchema>

export const CustomFieldSettingResponseSchema = v.pipe(
  v.intersect([
    CustomFieldSettingCompactSchema,
    v.partial(
      v.object({
        project: v.intersect([
          ProjectCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Deprecated: new integrations should prefer the `parent` field.* The id of the project that this custom field settings refers to.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        is_important: v.pipe(
          v.boolean(),
          v.description(
            '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a project or portfolio.',
          ),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        parent: v.intersect([
          ProjectCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              'The parent to which the custom field is applied. This can be a project or portfolio and indicates that the tasks or projects that the parent contains may be given custom field values for this custom field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        custom_field: v.intersect([
          CustomFieldResponseSchema,
          v.pipe(
            v.object({}),
            v.description('The custom field that is applied to the `parent`.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'CustomFieldSettingResponse' }),
)

export type CustomFieldSettingResponse = v.InferOutput<typeof CustomFieldSettingResponseSchema>

export const CustomTypeCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['custom_type'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the custom type.'),
          v.metadata({ examples: ['Bug ticket'] }),
        ),
        asana_created_type_identifier: v.pipe(
          v.nullable(
            v.picklist([
              'COMMAND_TICKET',
              'COMMAND_RELEASE',
              'COMMAND_TEAMSPACE',
              'SERVICE_TICKET',
              'SERVICE_CONVERSATION',
              'SERVICE_QUEUE',
            ]),
          ),
          v.description(
            '*Read-only*. A stable identifier present when this custom type was created by Asana as part of an Asana product (for example, a Command ticket type or a Service queue type). `null` for custom types created by users, and for Asana-created types that do not have a public identifier yet. New values may be added over time as Asana products introduce new types; integrations should tolerate unrecognized values.',
          ),
          v.metadata({ examples: ['COMMAND_TICKET'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nCustom Types extend the types of Asana Objects.',
    ),
  ),
  v.metadata({ ref: 'CustomTypeCompact' }),
)

export type CustomTypeCompact = v.InferOutput<typeof CustomTypeCompactSchema>

export const CustomTypeBaseSchema = CustomTypeCompactSchema

export type CustomTypeBase = v.InferOutput<typeof CustomTypeBaseSchema>

export const CustomTypeStatusOptionCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['custom_type_status_option'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the custom type status option.'),
          v.metadata({ examples: ['Solution pending'] }),
        ),
      }),
    ),
    v.description(
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
    ),
  ),
  v.metadata({ ref: 'CustomTypeStatusOptionCompact' }),
)

export type CustomTypeStatusOptionCompact = v.InferOutput<
  typeof CustomTypeStatusOptionCompactSchema
>

export const CustomTypeStatusOptionResponseSchema = v.pipe(
  v.intersect([
    CustomTypeStatusOptionCompactSchema,
    v.partial(
      v.object({
        completion_state: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The completion state the custom type status option corresponds to, all custom types must have one ‘Incomplete’ and ‘Complete’ status option.',
          ),
          v.metadata({ examples: ['Incomplete'] }),
        ),
        enabled: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether or not the custom type status option is a selectable value for the custom type.',
          ),
          v.metadata({ examples: [true] }),
        ),
        color: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The color associated with the custom type status option. Defaults to ‘none’.',
          ),
          v.metadata({ examples: ['blue'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CustomTypeStatusOptionResponse' }),
)

export type CustomTypeStatusOptionResponse = v.InferOutput<
  typeof CustomTypeStatusOptionResponseSchema
>

export const CustomTypeResponseSchema = v.pipe(
  v.intersect([
    CustomTypeCompactSchema,
    v.partial(
      v.object({
        status_options: v.pipe(
          v.nullable(v.array(CustomTypeStatusOptionResponseSchema)),
          v.description('The available options for the custom type.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CustomTypeResponse' }),
)

export type CustomTypeResponse = v.InferOutput<typeof CustomTypeResponseSchema>

export const CustomTypeStatusOptionBaseSchema = CustomTypeStatusOptionCompactSchema

export type CustomTypeStatusOptionBase = v.InferOutput<typeof CustomTypeStatusOptionBaseSchema>

export const DependencyTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DependencyTypeRequest' }),
)

export type DependencyTypeRequest = v.InferOutput<typeof DependencyTypeRequestSchema>

export const SectionCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['section'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the section (i.e. the text displayed as the section header).'),
          v.metadata({ examples: ['Next Actions'] }),
        ),
      }),
    ),
    v.description(
      'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
    ),
  ),
  v.metadata({ ref: 'SectionCompact' }),
)

export type SectionCompact = v.InferOutput<typeof SectionCompactSchema>

export const TaskMembershipSchema = v.pipe(
  v.partial(v.object({ project: ProjectCompactSchema, section: v.nullable(SectionCompactSchema) })),
  v.metadata({ ref: 'TaskMembership' }),
)

export type TaskMembership = v.InferOutput<typeof TaskMembershipSchema>

export const EffectiveTaskMembershipSchema = v.pipe(
  v.pipe(
    v.intersect([
      TaskMembershipSchema,
      v.partial(
        v.object({
          is_inherited: v.pipe(
            v.boolean(),
            v.description(
              'Whether this membership is inherited from an ancestor task (`true`) or is a direct membership (`false`).',
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ]),
    v.description(
      "A task's project membership, indicating whether the membership is direct or inherited from an ancestor task.",
    ),
  ),
  v.metadata({ ref: 'EffectiveTaskMembership' }),
)

export type EffectiveTaskMembership = v.InferOutput<typeof EffectiveTaskMembershipSchema>

export const EmptyResponseSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
    ),
  ),
  v.metadata({ ref: 'EmptyResponse' }),
)

export type EmptyResponse = v.InferOutput<typeof EmptyResponseSchema>

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = v.InferOutput<typeof EnumOptionBaseSchema>

export const EnumOptionInsertRequestSchema = v.pipe(
  v.object({
    enum_option: v.pipe(
      v.string(),
      v.description('The gid of the enum option to relocate.'),
      v.metadata({ examples: ['97285'] }),
    ),
    before_enum_option: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    after_enum_option: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'EnumOptionInsertRequest' }),
)

export type EnumOptionInsertRequest = v.InferOutput<typeof EnumOptionInsertRequestSchema>

export const EnumOptionRequestSchema = v.pipe(
  v.intersect([
    EnumOptionSchema,
    v.partial(
      v.object({
        insert_before: v.pipe(
          v.string(),
          v.description(
            'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
        insert_after: v.pipe(
          v.string(),
          v.description(
            'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'EnumOptionRequest' }),
)

export type EnumOptionRequest = v.InferOutput<typeof EnumOptionRequestSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Message providing more detail about the error that occurred, if available.'),
        v.metadata({ examples: ['project: Missing input'], readOnly: true }),
      ),
      help: v.pipe(
        v.string(),
        v.description(
          'Additional information directing developers to resources on how to address and fix the problem, if available.',
        ),
        v.metadata({
          examples: [
            "For more information on API status codes and how to handle them, read the docs on errors: https://asana.github.io/developer-docs/#errors'",
          ],
          readOnly: true,
        }),
      ),
      phrase: v.pipe(
        v.string(),
        v.description(
          "*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana's logs.",
        ),
        v.metadata({ examples: ['6 sad squid snuggle softly'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ errors: v.array(ErrorSchema) })),
    v.description(
      'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
    ),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const EventResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        user: v.intersect([
          UserCompactSchema,
          v.pipe(v.any(), v.description('The user who triggered the event.')),
        ]),
        resource: v.intersect([
          AsanaNamedResourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The resource which has triggered the event by being modified in some way.',
            ),
          ),
        ]),
        type: v.pipe(
          v.string(),
          v.description(
            '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
          ),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
        action: v.pipe(
          v.string(),
          v.description(
            'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
          ),
          v.metadata({ examples: ['changed'], readOnly: true }),
        ),
        parent: v.intersect([
          AsanaNamedResourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'For added/removed events, the parent object that resource was added to or removed from. The parent will be `null` for other event types.',
            ),
          ),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp when the event occurred.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        change: v.pipe(
          v.partial(
            v.object({
              field: v.pipe(
                v.string(),
                v.description('The name of the field that has changed in the resource.'),
                v.metadata({ examples: ['assignee'], readOnly: true }),
              ),
              action: v.pipe(
                v.string(),
                v.description(
                  'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
                ),
                v.metadata({ examples: ['changed'], readOnly: true }),
              ),
              new_value: v.pipe(
                v.any(),
                v.description(
                  "*Conditional.* This property is only present when the value of the event's `change.action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
                ),
                v.metadata({ examples: [{ gid: '12345', resource_type: 'user' }] }),
              ),
              added_value: v.pipe(
                v.any(),
                v.description(
                  "*Conditional.* This property is only present when the value of the event's `change.action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
                ),
                v.metadata({ examples: [{ gid: '12345', resource_type: 'user' }] }),
              ),
              removed_value: v.pipe(
                v.any(),
                v.description(
                  "*Conditional.* This property is only present when the value of the event's `change.action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
                ),
                v.metadata({ examples: [{ gid: '12345', resource_type: 'user' }] }),
              ),
            }),
          ),
          v.description(
            'Information about the type of change that has occurred. This field is only present when the value of the property `action`, describing the action taken on the **resource**, is `changed`.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event's user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
    ),
  ),
  v.metadata({ ref: 'EventResponse' }),
)

export type EventResponse = v.InferOutput<typeof EventResponseSchema>

export const GoalAddSubgoalRequestSchema = v.pipe(
  v.object({
    subgoal: v.pipe(
      v.string(),
      v.description('The goal gid to add as subgoal to a parent goal'),
      v.metadata({ examples: ['1331'] }),
    ),
    insert_before: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        ),
        v.metadata({ examples: ['1331'] }),
      ),
    ),
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        ),
        v.metadata({ examples: ['1331'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GoalAddSubgoalRequest' }),
)

export type GoalAddSubgoalRequest = v.InferOutput<typeof GoalAddSubgoalRequestSchema>

export const GoalAddSupportingWorkRequestSchema = v.pipe(
  v.object({
    supporting_work: v.pipe(
      v.string(),
      v.description('The project/task/portfolio gid to add as supporting work for a goal'),
      v.metadata({ examples: ['1331'] }),
    ),
  }),
  v.metadata({ ref: 'GoalAddSupportingWorkRequest' }),
)

export type GoalAddSupportingWorkRequest = v.InferOutput<typeof GoalAddSupportingWorkRequestSchema>

export const GoalBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['goal'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the goal.'),
          v.metadata({ examples: ['Grow web traffic by 30%'] }),
        ),
        html_notes: v.pipe(
          v.string(),
          v.description(
            'The notes of the goal with formatting as HTML. See [rich text](/docs/rich-text).',
          ),
          v.metadata({ examples: ['<body>Start building brand awareness.</body>'] }),
        ),
        notes: v.pipe(
          v.string(),
          v.description(
            'Free-form textual information associated with the goal (i.e. its description).',
          ),
          v.metadata({ examples: ['Start building brand awareness.'] }),
        ),
        due_on: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
          ),
          v.metadata({ examples: ['2019-09-15'] }),
        ),
        start_on: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
          ),
          v.metadata({ examples: ['2019-09-14'] }),
        ),
        is_workspace_level: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. This property is only present when the `workspace` provided is an organization. Whether the goal belongs to the `workspace` (and is listed as part of the workspace’s goals) or not. If it isn’t a workspace-level goal, it is a team-level goal, and is associated with the goal’s team.',
          ),
          v.metadata({ examples: [true] }),
        ),
        liked: v.pipe(
          v.boolean(),
          v.description('True if the goal is liked by the authorized user, false if not.'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'GoalBase' }),
)

export type GoalBase = v.InferOutput<typeof GoalBaseSchema>

export const GoalCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['goal'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the goal.'),
          v.metadata({ examples: ['Grow web traffic by 30%'] }),
        ),
        owner: v.intersect([UserCompactSchema, v.nullable(v.object({}))]),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'GoalCompact' }),
)

export type GoalCompact = v.InferOutput<typeof GoalCompactSchema>

export const GoalMetricBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.literal('number'),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['number'], readOnly: true }),
        ),
        precision: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Conditional*. Only relevant for goal metrics of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
          ),
          v.metadata({ examples: [2] }),
        ),
        unit: v.pipe(
          v.picklist(['none', 'currency', 'percentage']),
          v.description('A supported unit of measure for the goal metric, or none.'),
        ),
        currency_code: v.pipe(
          v.nullable(v.string()),
          v.description(
            'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
          ),
          v.metadata({ examples: ['EUR'] }),
        ),
        initial_number_value: v.pipe(
          v.number(),
          v.description('This number is the start value of a goal metric of type number.'),
          v.metadata({ examples: [5.2] }),
        ),
        target_number_value: v.pipe(
          v.number(),
          v.description(
            'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
          ),
          v.metadata({ examples: [10.2] }),
        ),
        current_number_value: v.pipe(
          v.number(),
          v.description('This number is the current value of a goal metric of type number.'),
          v.metadata({ examples: [8.12] }),
        ),
        current_display_value: v.pipe(
          v.string(),
          v.description('This string is the current value of a goal metric of type string.'),
          v.metadata({ examples: ['8.12'], readOnly: true }),
        ),
        progress_source: v.pipe(
          v.picklist([
            'manual',
            'subgoal_progress',
            'project_task_completion',
            'project_milestone_completion',
            'task_completion',
            'external',
          ]),
          v.description(
            "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals, projects, or tasks, or managed by an integration with an external data source, such as Salesforce.",
          ),
          v.metadata({ examples: ['manual'] }),
        ),
        is_custom_weight: v.pipe(
          v.boolean(),
          v.description(
            "*Conditional*. Only relevant if `metric.progress_source` is one of `subgoal_progress`, `project_task_completion`, `project_milestone_completion`, or `task_completion`. If true, we use the supporting object's custom weight to calculate the goal's progress. If false, we treat all supporting objects as equally weighted",
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'GoalMetricBase' }),
)

export type GoalMetricBase = v.InferOutput<typeof GoalMetricBaseSchema>

export const GoalRemoveSupportingRelationshipRequestSchema = v.pipe(
  v.object({
    supporting_resource: v.pipe(
      v.string(),
      v.description(
        'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, task, or portfolio.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
  }),
  v.metadata({ ref: 'GoalRemoveSupportingRelationshipRequest' }),
)

export type GoalRemoveSupportingRelationshipRequest = v.InferOutput<
  typeof GoalRemoveSupportingRelationshipRequestSchema
>

export const GoalAddSupportingRelationshipRequestSchema = v.pipe(
  v.object({
    supporting_resource: v.pipe(
      v.string(),
      v.description(
        'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, task, or portfolio.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    insert_before: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
        ),
        v.metadata({ examples: ['1331'] }),
      ),
    ),
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
        ),
        v.metadata({ examples: ['1331'] }),
      ),
    ),
    contribution_weight: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Defines how much the supporting goal’s progress contributes to the parent goal’s overall progress. When used with automatically calculated [Goal Metrics](/reference/creategoalmetric) (such as `progress_source = subgoal_progress`), this value must be greater than 0 for the subgoal to count toward the parent goal’s progress.\nAccepts a number between 0 and 1 (inclusive). Defaults to `0`.',
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GoalAddSupportingRelationshipRequest' }),
)

export type GoalAddSupportingRelationshipRequest = v.InferOutput<
  typeof GoalAddSupportingRelationshipRequestSchema
>

export const GoalMetricCurrentValueRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
        current_number_value: v.pipe(
          v.number(),
          v.description(
            '*Conditional*. This number is the current value of a goal metric of type number.',
          ),
          v.metadata({ examples: [8.12] }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'GoalMetricCurrentValueRequest' }),
)

export type GoalMetricCurrentValueRequest = v.InferOutput<
  typeof GoalMetricCurrentValueRequestSchema
>

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = v.InferOutput<typeof GoalMetricRequestSchema>

export const GoalRemoveSubgoalRequestSchema = v.pipe(
  v.object({
    subgoal: v.pipe(
      v.string(),
      v.description('The goal gid to remove as subgoal from the parent goal'),
      v.metadata({ examples: ['1331'] }),
    ),
  }),
  v.metadata({ ref: 'GoalRemoveSubgoalRequest' }),
)

export type GoalRemoveSubgoalRequest = v.InferOutput<typeof GoalRemoveSubgoalRequestSchema>

export const GoalRequestBaseSchema = v.pipe(
  v.intersect([
    GoalBaseSchema,
    v.partial(
      v.object({
        team: v.pipe(
          v.nullable(v.string()),
          v.description(
            '*Conditional*. This property is only present when the `workspace` provided is an organization.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
        workspace: v.pipe(
          v.string(),
          v.description('The `gid` of a workspace.'),
          v.metadata({ examples: ['12345'] }),
        ),
        time_period: v.pipe(
          v.nullable(v.string()),
          v.description('The `gid` of a time period.'),
          v.metadata({ examples: ['12345'] }),
        ),
        owner: v.pipe(
          v.nullable(v.string()),
          v.description('The `gid` of a user.'),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'GoalRequestBase' }),
)

export type GoalRequestBase = v.InferOutput<typeof GoalRequestBaseSchema>

export const GoalRequestSchema = v.pipe(
  v.intersect([
    GoalRequestBaseSchema,
    v.partial(
      v.object({
        followers: v.pipe(
          v.array(v.pipe(v.string(), v.description('The `gid` of a user.'))),
          v.metadata({ examples: [['12345']] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'GoalRequest' }),
)

export type GoalRequest = v.InferOutput<typeof GoalRequestSchema>

export const GoalUpdateRequestSchema = v.pipe(
  v.intersect([
    GoalRequestBaseSchema,
    v.partial(
      v.object({
        status: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
          ),
          v.metadata({ examples: ['green'] }),
        ),
        custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          ),
          v.metadata({ examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }] }),
        ),
        html_custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          ),
          v.metadata({
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'GoalUpdateRequest' }),
)

export type GoalUpdateRequest = v.InferOutput<typeof GoalUpdateRequestSchema>

export const LikeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the object, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        user: UserCompactSchema,
      }),
    ),
    v.description("An object to represent a user's like."),
  ),
  v.metadata({ ref: 'Like' }),
)

export type Like = v.InferOutput<typeof LikeSchema>

export const TeamCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['team'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the team.'),
          v.metadata({ examples: ['Marketing'] }),
        ),
      }),
    ),
    v.description(
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>teams:read</code></p>\n\nA *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
    ),
  ),
  v.metadata({ ref: 'TeamCompact' }),
)

export type TeamCompact = v.InferOutput<typeof TeamCompactSchema>

export const TimePeriodCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['time_period'], readOnly: true }),
        ),
        end_on: v.pipe(
          v.string(),
          v.description('The localized end date of the time period in `YYYY-MM-DD` format.'),
          v.metadata({ examples: ['2019-09-14'] }),
        ),
        start_on: v.pipe(
          v.string(),
          v.description('The localized start date of the time period in `YYYY-MM-DD` format.'),
          v.metadata({ examples: ['2019-09-13'] }),
        ),
        period: v.pipe(
          v.picklist(['FY', 'H1', 'H2', 'Q1', 'Q2', 'Q3', 'Q4']),
          v.description('The cadence and index of the time period.'),
          v.metadata({ examples: ['Q1'] }),
        ),
        display_name: v.pipe(
          v.string(),
          v.description('A string representing the cadence code and the fiscal year.'),
          v.metadata({ examples: ['Q1 FY22'] }),
        ),
      }),
    ),
    v.description(
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_periods:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
    ),
  ),
  v.metadata({ ref: 'TimePeriodCompact' }),
)

export type TimePeriodCompact = v.InferOutput<typeof TimePeriodCompactSchema>

export const StatusUpdateCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['status_update'], readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the status update.'),
          v.metadata({ examples: ['Status Update - Jun 15'] }),
        ),
        resource_subtype: v.pipe(
          v.picklist(['project_status_update', 'portfolio_status_update', 'goal_status_update']),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
          ),
          v.metadata({ examples: ['project_status_update'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the object.",
    ),
  ),
  v.metadata({ ref: 'StatusUpdateCompact' }),
)

export type StatusUpdateCompact = v.InferOutput<typeof StatusUpdateCompactSchema>

export const GoalResponseSchema = v.pipe(
  v.intersect([
    GoalBaseSchema,
    v.partial(
      v.object({
        likes: v.pipe(
          v.array(LikeSchema),
          v.description('Array of likes for users who have liked this goal.'),
          v.metadata({ readOnly: true }),
        ),
        num_likes: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of users who have liked this goal.'),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        team: v.intersect([
          TeamCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              '*Conditional*. This property is only present when the `workspace` provided is an organization.',
            ),
          ),
        ]),
        workspace: v.intersect([WorkspaceCompactSchema, v.object({})]),
        followers: v.pipe(
          v.array(UserCompactSchema),
          v.description('Array of users who are members of this goal.'),
        ),
        time_period: v.intersect([TimePeriodCompactSchema, v.nullable(v.object({}))]),
        metric: v.intersect([
          GoalMetricBaseSchema,
          v.nullable(
            v.partial(
              v.object({
                can_manage: v.pipe(
                  v.boolean(),
                  v.description(
                    '*Conditional*. Only relevant for `progress_source` of type `external`. This boolean indicates whether the requester has the ability to update the current value of this metric. This returns `true` if the external metric was created by the requester, `false` otherwise.',
                  ),
                  v.metadata({ examples: [true], readOnly: true }),
                ),
              }),
            ),
          ),
        ]),
        owner: v.intersect([UserCompactSchema, v.nullable(v.object({}))]),
        current_status_update: v.intersect([
          StatusUpdateCompactSchema,
          v.pipe(
            v.nullable(v.any()),
            v.description('The latest `status_update` posted to this goal.'),
          ),
        ]),
        status: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
          ),
          v.metadata({ examples: ['green'], readOnly: true }),
        ),
        privacy_setting: v.pipe(
          v.picklist(['public_to_workspace', 'members_only']),
          v.description('The privacy setting of the goal.'),
          v.metadata({ examples: ['public_to_workspace'] }),
        ),
        default_access_level: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description('The default access level when inviting new members to the goal'),
          v.metadata({ examples: ['editor'] }),
        ),
        custom_fields: v.pipe(
          v.array(CustomFieldCompactSchema),
          v.description(
            'Array of custom field values applied directly to the goal itself. These represent the values set on the goal, not the fields available for items in the goal.',
          ),
        ),
        custom_field_settings: v.pipe(
          v.array(CustomFieldSettingResponseSchema),
          v.description(
            'Array of custom field definitions that are enabled for the goal. These represent which custom fields are available to be used on items within the goal, but do not include any values.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'GoalResponse' }),
)

export type GoalResponse = v.InferOutput<typeof GoalResponseSchema>

export const GoalRelationshipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['goal_relationship'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.picklist(['subgoal', 'supporting_work']),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['subgoal'], readOnly: true }),
        ),
        supporting_resource: v.intersect([
          ProjectCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              'The supporting resource that supports the goal. This can be either a project, task, portfolio, or goal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        contribution_weight: v.pipe(
          v.number(),
          v.description(
            "The weight that the supporting resource's progress contributes to the supported goal's progress. This can be 0, 1, or any value in between.",
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    v.description(
      'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, a task, or a portfolio.',
    ),
  ),
  v.metadata({ ref: 'GoalRelationshipCompact' }),
)

export type GoalRelationshipCompact = v.InferOutput<typeof GoalRelationshipCompactSchema>

export const GoalRelationshipBaseSchema = v.pipe(
  v.intersect([
    GoalRelationshipCompactSchema,
    v.partial(
      v.object({
        supported_goal: v.intersect([
          GoalCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The goal that the supporting resource supports.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'GoalRelationshipBase' }),
)

export type GoalRelationshipBase = v.InferOutput<typeof GoalRelationshipBaseSchema>

export const GoalRelationshipRequestSchema = v.pipe(
  v.intersect([GoalRelationshipBaseSchema, v.object({})]),
  v.metadata({ ref: 'GoalRelationshipRequest' }),
)

export type GoalRelationshipRequest = v.InferOutput<typeof GoalRelationshipRequestSchema>

export const GoalRelationshipResponseSchema = v.pipe(
  v.intersect([GoalRelationshipBaseSchema, v.object({})]),
  v.metadata({ ref: 'GoalRelationshipResponse' }),
)

export type GoalRelationshipResponse = v.InferOutput<typeof GoalRelationshipResponseSchema>

export const PortfolioCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['portfolio'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the portfolio.'),
          v.metadata({ examples: ['Bug Portfolio'] }),
        ),
        resource_subtype: v.pipe(
          v.picklist(['default_portfolio', 'custom']),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['default_portfolio'] }),
        ),
      }),
    ),
    v.description(
      'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/reference/project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 1500 items and, like projects, a max of 20 custom fields.',
    ),
  ),
  v.metadata({ ref: 'PortfolioCompact' }),
)

export type PortfolioCompact = v.InferOutput<typeof PortfolioCompactSchema>

export const ProjectTemplateCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['project_template'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the project template.'),
          v.metadata({ examples: ['Packing list'] }),
        ),
      }),
    ),
    v.description(
      'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
    ),
  ),
  v.metadata({ ref: 'ProjectTemplateCompact' }),
)

export type ProjectTemplateCompact = v.InferOutput<typeof ProjectTemplateCompactSchema>

export const GraphExportCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['graph_export'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        download_url: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'Download this URL to retrieve the full export\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
          ),
          v.metadata({
            examples: [
              'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
            ],
            readOnly: true,
          }),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was completed.'),
          v.metadata({ examples: ['2012-02-22T03:06:58.147Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A *graph_export* object represents a request to export the data starting from a parent object',
    ),
  ),
  v.metadata({ ref: 'GraphExportCompact' }),
)

export type GraphExportCompact = v.InferOutput<typeof GraphExportCompactSchema>

export const ResourceExportCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['export_request'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the resource export object was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        download_url: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'Download this URL to retrieve the full export\nin [JSON Lines](https://jsonlines.org/) format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or failed.*',
          ),
          v.metadata({
            examples: [
              'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/object_export/7588024658887731/download/ object_export_2563645399633793_7588024658887731_2023018-201726.jsonl.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Credential=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host',
            ],
            readOnly: true,
          }),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time at which this resource was completed. This will be null if the export is still in progress.',
          ),
          v.metadata({ examples: ['2012-02-22T03:06:58.147Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A *resource_export* object represents a request to bulk export objects for one or more resources.',
    ),
  ),
  v.metadata({ ref: 'ResourceExportCompact' }),
)

export type ResourceExportCompact = v.InferOutput<typeof ResourceExportCompactSchema>

export const JobCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['job'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['duplicate_task'], readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['not_started', 'in_progress', 'succeeded', 'failed']),
          v.description('The current status of this job.'),
          v.metadata({ examples: ['in_progress'], readOnly: true }),
        ),
        dates_rollup_progress: v.pipe(
          v.partial(
            v.object({
              updated_tasks: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of tasks whose dates have been reconciled so far.'),
                v.metadata({ examples: [12], readOnly: true }),
              ),
              total_tasks: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description(
                  'The total number of tasks discovered for reconciliation so far. This value may increase while the job is running and is final when the job completes.',
                ),
                v.metadata({ examples: [40], readOnly: true }),
              ),
            }),
          ),
          v.description(
            'Progress of a subtask date rollup job. Only present on project rollup jobs; the object is empty until the job discovers tasks to reconcile.',
          ),
          v.metadata({ readOnly: true }),
        ),
        new_portfolio: PortfolioCompactSchema,
        new_project: ProjectCompactSchema,
        new_task: v.intersect([TaskCompactSchema, v.nullable(v.object({}))]),
        new_project_template: ProjectTemplateCompactSchema,
        new_graph_export: GraphExportCompactSchema,
        new_resource_export: ResourceExportCompactSchema,
      }),
    ),
    v.description('A *job* is an object representing a process that handles asynchronous work.'),
  ),
  v.metadata({ ref: 'JobCompact' }),
)

export type JobCompact = v.InferOutput<typeof JobCompactSchema>

export const JobBaseSchema = JobCompactSchema

export type JobBase = v.InferOutput<typeof JobBaseSchema>

export const JobResponseSchema = JobCompactSchema

export type JobResponse = v.InferOutput<typeof JobResponseSchema>

export const MarkNotificationsRequestSchema = v.pipe(
  v.object({
    workspace: v.pipe(
      v.string(),
      v.description('GID of the workspace used to route the request.'),
      v.metadata({ examples: ['31326'] }),
    ),
    notification_gids: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('The `gid` of a notification.'))),
        v.minLength(1),
        v.maxLength(50),
      ),
      v.description(
        'The notifications to update. Between 1 and 50 GIDs may be supplied, and duplicate GIDs are ignored.',
      ),
      v.metadata({ examples: [['1234567890', '1234567891']] }),
    ),
  }),
  v.metadata({ ref: 'MarkNotificationsRequest' }),
)

export type MarkNotificationsRequest = v.InferOutput<typeof MarkNotificationsRequestSchema>

export const MarkNotificationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      failed_gids: v.pipe(
        v.array(
          v.pipe(v.string(), v.description('The `gid` of a notification that failed to update.')),
        ),
        v.description(
          'The GIDs from notification_gids that could not be updated, for example because the notification does not exist, does not belong to the caller, or has been deleted. GIDs not listed here were updated successfully. Empty when every GID succeeded.',
        ),
        v.metadata({ examples: [['1234567891']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'MarkNotificationsResponse' }),
)

export type MarkNotificationsResponse = v.InferOutput<typeof MarkNotificationsResponseSchema>

export const MemberCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The type of the member (team or user)'),
          v.metadata({ examples: ['user'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the member'),
          v.metadata({ examples: ['Greg Sanchez'] }),
        ),
      }),
    ),
    v.description('A *member* object represents either a team or user.'),
  ),
  v.metadata({ ref: 'MemberCompact' }),
)

export type MemberCompact = v.InferOutput<typeof MemberCompactSchema>

export const GoalMembershipBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['membership'] }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description('The type of membership.'),
          v.metadata({ examples: ['goal_membership'], readOnly: true }),
        ),
        member: MemberCompactSchema,
        parent: v.intersect([
          GoalCompactSchema,
          v.pipe(v.object({}), v.metadata({ readOnly: true })),
        ]),
        role: v.pipe(
          v.picklist(['commenter', 'editor']),
          v.description('*Deprecated: Describes if the member is a commenter or editor in goal.*'),
          v.metadata({ examples: ['editor'], deprecated: true }),
        ),
        access_level: v.pipe(
          v.picklist(['viewer', 'commenter', 'editor', 'admin']),
          v.description(
            '"Describes the membership access level for the goal. This is preferred over role."',
          ),
          v.metadata({ examples: ['editor'] }),
        ),
        goal: v.intersect([
          GoalCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Deprecated: new integrations should prefer the `parent` field.* A *Goal* is an object in the goal-tracking system that helps your organization drive measurable results.',
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description("This object represents a user's connection to a goal."),
  ),
  v.metadata({ ref: 'GoalMembershipBase' }),
)

export type GoalMembershipBase = v.InferOutput<typeof GoalMembershipBaseSchema>

export const GoalMembershipCompactSchema = v.pipe(
  v.intersect([
    GoalMembershipBaseSchema,
    v.partial(
      v.object({
        is_commenter: v.pipe(
          v.boolean(),
          v.description(
            '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is comment only in goal. This field is deprecated and will always be null.',
          ),
          v.metadata({ examples: [false], deprecated: true, readOnly: true }),
        ),
        is_editor: v.pipe(
          v.boolean(),
          v.description(
            '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is editor in goal. This field is deprecated and will always be null.',
          ),
          v.metadata({ examples: [false], deprecated: true, readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'GoalMembershipCompact' }),
)

export type GoalMembershipCompact = v.InferOutput<typeof GoalMembershipCompactSchema>

export const ProjectMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['project_membership'], readOnly: true }),
        ),
        parent: v.pipe(
          ProjectCompactSchema,
          v.description(
            '[Opt In](/docs/inputoutput-options). The project the user is a member of.',
          ),
        ),
        member: v.pipe(MemberCompactSchema, v.description('Member can be a user or a team.')),
        access_level: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description(
            'Whether the member has admin, editor, commenter, or viewer access to the project.',
          ),
          v.metadata({ examples: ['admin'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      "This object describes a team or a user's membership to a project including their level of access (Admin, Editor, Commenter, or Viewer).",
    ),
  ),
  v.metadata({ ref: 'ProjectMembershipCompact' }),
)

export type ProjectMembershipCompact = v.InferOutput<typeof ProjectMembershipCompactSchema>

export const ProjectMembershipCompactResponseSchema = v.pipe(
  v.intersect([
    ProjectMembershipCompactSchema,
    v.partial(
      v.object({
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['membership'] }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description('Type of the membership.'),
          v.metadata({ examples: ['project_membership'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectMembershipCompactResponse' }),
)

export type ProjectMembershipCompactResponse = v.InferOutput<
  typeof ProjectMembershipCompactResponseSchema
>

export const PortfolioMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['portfolio_membership'], readOnly: true }),
        ),
        parent: v.pipe(
          PortfolioCompactSchema,
          v.description('The portfolio the user is a member of.'),
        ),
        member: v.pipe(MemberCompactSchema, v.description('Member can be a user or a team.')),
        access_level: v.pipe(
          v.picklist(['admin', 'editor', 'viewer']),
          v.description(
            'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
          ),
          v.metadata({ examples: ['admin'], readOnly: true }),
        ),
      }),
    ),
    v.description('This object determines if a user is a member of a portfolio.'),
  ),
  v.metadata({ ref: 'PortfolioMembershipCompact' }),
)

export type PortfolioMembershipCompact = v.InferOutput<typeof PortfolioMembershipCompactSchema>

export const PortfolioMembershipCompactResponseSchema = v.pipe(
  v.intersect([
    PortfolioMembershipCompactSchema,
    v.partial(
      v.object({
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['membership'] }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description('Type of the membership.'),
          v.metadata({ examples: ['portfolio_membership'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'PortfolioMembershipCompactResponse' }),
)

export type PortfolioMembershipCompactResponse = v.InferOutput<
  typeof PortfolioMembershipCompactResponseSchema
>

export const CustomFieldMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['custom_field_membership'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description('Type of the membership.'),
          v.metadata({ examples: ['custom_field_membership'] }),
        ),
        parent: v.pipe(
          CustomFieldCompactSchema,
          v.description('The custom field the user or team is a member of.'),
        ),
        member: v.pipe(MemberCompactSchema, v.description('Member can be a user or a team.')),
        access_level: v.pipe(
          v.picklist(['admin', 'editor', 'user']),
          v.description(
            'Whether the member has admin, editor, or user access to the custom field.',
          ),
          v.metadata({ examples: ['admin'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      "This object describes a user or team's membership to a custom field including their level of access (Admin, Editor, or User).",
    ),
  ),
  v.metadata({ ref: 'CustomFieldMembershipCompact' }),
)

export type CustomFieldMembershipCompact = v.InferOutput<typeof CustomFieldMembershipCompactSchema>

export const CustomTypeMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['custom_type_membership'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description('Type of the membership.'),
          v.metadata({ examples: ['custom_type_membership'] }),
        ),
        parent: v.pipe(
          CustomTypeCompactSchema,
          v.description('The custom type the user or team is a member of.'),
        ),
        member: v.pipe(MemberCompactSchema, v.description('Member can be a user or a team.')),
        access_level: v.pipe(
          v.picklist(['admin', 'editor', 'user', 'viewer']),
          v.description(
            'Whether the member has admin, editor, user, or viewer access to the custom type.',
          ),
          v.metadata({ examples: ['admin'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      "This object describes a user or team's membership to a custom type including their level of access (Admin, Editor, User, or Viewer).",
    ),
  ),
  v.metadata({ ref: 'CustomTypeMembershipCompact' }),
)

export type CustomTypeMembershipCompact = v.InferOutput<typeof CustomTypeMembershipCompactSchema>

export const TableCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['table'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the table.'),
          v.metadata({ examples: ['Vendor contracts'] }),
        ),
      }),
    ),
    v.description(
      'A *table* is a container for structured records (rows), with columns defined by custom field settings.',
    ),
  ),
  v.metadata({ ref: 'TableCompact' }),
)

export type TableCompact = v.InferOutput<typeof TableCompactSchema>

export const TableMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['membership'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description('Type of the membership.'),
          v.metadata({ examples: ['table_membership'] }),
        ),
        parent: v.pipe(
          TableCompactSchema,
          v.description('The table the user or team is a member of.'),
        ),
        member: v.pipe(MemberCompactSchema, v.description('Member can be a user or a team.')),
        access_level: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description("The member's access level in the table."),
          v.metadata({ examples: ['viewer'], readOnly: true }),
        ),
      }),
    ),
    v.description("A user or team's membership in a table."),
  ),
  v.metadata({ ref: 'TableMembershipCompact' }),
)

export type TableMembershipCompact = v.InferOutput<typeof TableMembershipCompactSchema>

export const RecordItemCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['record'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the record.'),
          v.metadata({ examples: ['Q3 renewal'] }),
        ),
      }),
    ),
    v.description(
      "A *record* is a single row in a table. Fields on a record are backed by the table's custom field settings.",
    ),
  ),
  v.metadata({ ref: 'RecordItemCompact' }),
)

export type RecordItemCompact = v.InferOutput<typeof RecordItemCompactSchema>

export const RecordMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['membership'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description('Type of the membership.'),
          v.metadata({ examples: ['record_membership'] }),
        ),
        parent: v.pipe(
          RecordItemCompactSchema,
          v.description('The record the user or team is a member of.'),
        ),
        member: v.pipe(MemberCompactSchema, v.description('Member can be a user or a team.')),
        access_level: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description("The member's access level in the record."),
          v.metadata({ examples: ['viewer'], readOnly: true }),
        ),
      }),
    ),
    v.description("A user or team's membership in a record."),
  ),
  v.metadata({ ref: 'RecordMembershipCompact' }),
)

export type RecordMembershipCompact = v.InferOutput<typeof RecordMembershipCompactSchema>

export const MembershipCompactSchema = v.pipe(
  v.union([
    GoalMembershipCompactSchema,
    ProjectMembershipCompactResponseSchema,
    PortfolioMembershipCompactResponseSchema,
    CustomFieldMembershipCompactSchema,
    CustomTypeMembershipCompactSchema,
    TableMembershipCompactSchema,
    RecordMembershipCompactSchema,
  ]),
  v.metadata({ ref: 'MembershipCompact' }),
)

export type MembershipCompact = v.InferOutput<typeof MembershipCompactSchema>

export const ModifyDependenciesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dependencies: v.pipe(
          v.array(v.string()),
          v.description('An array of task gids that a task depends on.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ dependencies: ['133713', '184253'] }] }),
  ),
  v.metadata({ ref: 'ModifyDependenciesRequest' }),
)

export type ModifyDependenciesRequest = v.InferOutput<typeof ModifyDependenciesRequestSchema>

export const ModifyDependentsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dependents: v.pipe(
          v.array(v.string()),
          v.description('An array of task gids that are dependents of the given task.'),
        ),
      }),
    ),
    v.description('A set of dependent tasks.'),
    v.metadata({ examples: [{ dependents: ['133713', '184253'] }] }),
  ),
  v.metadata({ ref: 'ModifyDependentsRequest' }),
)

export type ModifyDependentsRequest = v.InferOutput<typeof ModifyDependentsRequestSchema>

export const NextPageSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.description('Pagination offset for the request.'),
            v.metadata({ examples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'], readOnly: true }),
          ),
          path: v.pipe(
            v.string(),
            v.description('A relative path containing the query parameters to fetch for next_page'),
            v.metadata({
              examples: [
                '/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
              ],
              readOnly: true,
            }),
          ),
          uri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A full uri containing the query parameters to fetch for next_page'),
            v.metadata({
              examples: [
                'https://app.asana.com/api/1.0/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
              ],
              readOnly: true,
            }),
          ),
        }),
      ),
    ),
    v.description(
      '*Conditional*. This property is only present when a limit query parameter is provided in the request. When making a paginated request, the API will return a number of results as specified by the limit parameter. If more results exist, then the response will contain a next_page attribute, which will include an offset, a relative path attribute, and a full uri attribute. If there are no more pages available, next_page will be null and no offset will be provided. Note that an offset token will expire after some time, as data may have changed.',
    ),
  ),
  v.metadata({ ref: 'NextPage' }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const NotificationCompactSchema = v.pipe(
  v.pipe(
    v.object({
      gid: v.pipe(
        v.string(),
        v.description('Globally unique identifier of the resource, as a string.'),
        v.metadata({ examples: ['12345'], readOnly: true }),
      ),
      resource_type: v.pipe(
        v.string(),
        v.description('The base type of this resource.'),
        v.metadata({ examples: ['notification'], readOnly: true }),
      ),
    }),
    v.description(
      'A *notification* is a recipient-specific record generated for the authenticated user when a story they should be notified about occurs in Asana. Multiple notifications can refer to the same underlying story, one per eligible recipient.',
    ),
  ),
  v.metadata({ ref: 'NotificationCompact' }),
)

export type NotificationCompact = v.InferOutput<typeof NotificationCompactSchema>

export const NotificationBaseSchema = NotificationCompactSchema

export type NotificationBase = v.InferOutput<typeof NotificationBaseSchema>

export const StoryCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['story'], readOnly: true }),
        ),
        comment_gid: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
          ),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        anchor_gid: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
          ),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        created_by: UserCompactSchema,
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['comment_added'], readOnly: true }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            '*Create-only*. Human-readable text for the story or comment.\nThis will not include the name of the creator.\n*Note: This is not guaranteed to be stable for a given type of story. For example, text for a reassignment may not always say “assigned to …” as the text for a story can both be edited and change based on the language settings of the user making the request.*\nUse the `resource_subtype` property to discover the action that created the story.',
          ),
          v.metadata({ examples: ['marked today'] }),
        ),
      }),
    ),
    v.description('A story represents an activity associated with an object in the Asana system.'),
  ),
  v.metadata({ ref: 'StoryCompact' }),
)

export type StoryCompact = v.InferOutput<typeof StoryCompactSchema>

export const NotificationResponseSchema = v.pipe(
  v.intersect([
    NotificationBaseSchema,
    v.object({
      priority_classification: v.pipe(
        v.literal('unclassified'),
        v.description("The notification's Priority classification."),
        v.metadata({ examples: ['unclassified'], readOnly: true }),
      ),
      story_resource_subtype: v.pipe(
        v.string(),
        v.description('The stable public subtype of the Story that produced the notification.'),
        v.metadata({ examples: ['comment_added'], readOnly: true }),
      ),
      work_objects: v.pipe(
        v.array(AsanaNamedResourceSchema),
        v.description(
          'Work referenced by the notification. Each entry is a compact representation of the underlying Asana resource.',
        ),
        v.metadata({ readOnly: true }),
      ),
      story: v.pipe(
        v.nullable(StoryCompactSchema),
        v.description(
          'The Story that produced the notification. This is `null` when the activity is not exposed through the Stories API.',
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.intersect([
        AsanaNamedResourceSchema,
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            'The computed actor responsible for the underlying activity, or `null` when no actor is available.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ]),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time at which the notification was created.'),
        v.metadata({ examples: ['2026-08-20T18:42:31.123Z'], readOnly: true }),
      ),
      is_read: v.pipe(
        v.boolean(),
        v.description("Whether the notification is effectively read in the user's Inbox."),
        v.metadata({ examples: [false], readOnly: true }),
      ),
    }),
  ]),
  v.metadata({ ref: 'NotificationResponse' }),
)

export type NotificationResponse = v.InferOutput<typeof NotificationResponseSchema>

export const OooEntryBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['ooo_entry'], readOnly: true }),
        ),
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The day on which the OOO entry starts.'),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The day on which the OOO entry ends.'),
          v.metadata({ examples: ['2024-01-15'] }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'OooEntryBase' }),
)

export type OooEntryBase = v.InferOutput<typeof OooEntryBaseSchema>

export const OooEntryResponseSchema = v.pipe(
  v.intersect([
    OooEntryBaseSchema,
    v.partial(
      v.object({
        user: v.pipe(UserCompactSchema, v.description('The user who is out of office.')),
        created_by: v.pipe(UserCompactSchema, v.description('The user who created the OOO entry.')),
      }),
    ),
  ]),
  v.metadata({ ref: 'OooEntryResponse' }),
)

export type OooEntryResponse = v.InferOutput<typeof OooEntryResponseSchema>

export const OooEntryCreateRequestSchema = v.pipe(
  v.intersect([
    OooEntryBaseSchema,
    v.partial(
      v.object({
        user: v.pipe(
          v.string(),
          v.description('Globally unique identifier for the user who is out of office.'),
        ),
        workspace: v.pipe(
          v.string(),
          v.description('Globally unique identifier for the workspace.'),
          v.metadata({ examples: ['98765'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'OooEntryCreateRequest' }),
)

export type OooEntryCreateRequest = v.InferOutput<typeof OooEntryCreateRequestSchema>

export const OooEntryUpdateRequestSchema = OooEntryBaseSchema

export type OooEntryUpdateRequest = v.InferOutput<typeof OooEntryUpdateRequestSchema>

export const OrganizationExportCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['organization_export'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        download_url: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'Download this URL to retrieve the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
          ),
          v.metadata({
            examples: [
              'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
            ],
            readOnly: true,
          }),
        ),
        state: v.pipe(
          v.picklist(['pending', 'started', 'finished', 'error']),
          v.description('The current state of the export.'),
          v.metadata({ examples: ['started'], readOnly: true }),
        ),
        organization: WorkspaceCompactSchema,
      }),
    ),
    v.description(
      'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
    ),
  ),
  v.metadata({ ref: 'OrganizationExportCompact' }),
)

export type OrganizationExportCompact = v.InferOutput<typeof OrganizationExportCompactSchema>

export const OrganizationExportBaseSchema = OrganizationExportCompactSchema

export type OrganizationExportBase = v.InferOutput<typeof OrganizationExportBaseSchema>

export const OrganizationExportRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        organization: v.pipe(
          v.string(),
          v.description('Globally unique identifier for the workspace or organization.'),
          v.metadata({ examples: ['1331'] }),
        ),
      }),
    ),
    v.description(
      'An *organization_export* request starts a job to export the complete data of the given Organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationExportRequest' }),
)

export type OrganizationExportRequest = v.InferOutput<typeof OrganizationExportRequestSchema>

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export type OrganizationExportResponse = v.InferOutput<typeof OrganizationExportResponseSchema>

export const PortfolioAddItemRequestSchema = v.pipe(
  v.object({
    item: v.pipe(
      v.string(),
      v.description('The item to add to the portfolio.'),
      v.metadata({ examples: ['1331'] }),
    ),
    insert_before: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        ),
        v.metadata({ examples: ['1331'] }),
      ),
    ),
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        ),
        v.metadata({ examples: ['1331'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PortfolioAddItemRequest' }),
)

export type PortfolioAddItemRequest = v.InferOutput<typeof PortfolioAddItemRequestSchema>

export const PortfolioBaseSchema = v.pipe(
  v.intersect([
    PortfolioCompactSchema,
    v.partial(
      v.object({
        archived: v.pipe(
          v.boolean(),
          v.description(
            '[Opt In](/docs/inputoutput-options). True if the portfolio is archived, false if not. Archived portfolios do not show in the UI by default and may be treated differently for queries.',
          ),
          v.metadata({ examples: [false] }),
        ),
        color: v.pipe(
          v.picklist([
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
          ]),
          v.description('Color of the portfolio.'),
          v.metadata({ examples: ['light-green'] }),
        ),
        start_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The day on which work for this portfolio begins, or null if the portfolio has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
          ),
          v.metadata({ examples: ['2019-09-14'] }),
        ),
        due_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
          ),
          v.metadata({ examples: ['2019-09-15'] }),
        ),
        default_access_level: v.pipe(
          v.picklist(['admin', 'editor', 'viewer']),
          v.description('The default access level when inviting new members to the portfolio'),
          v.metadata({ examples: ['viewer'] }),
        ),
        public: v.pipe(
          v.boolean(),
          v.description(
            "Defines whether the portfolio is public to its workspace members. `true` if the portfolio is public to workspace members, `false` if it's visible only to members of the portfolio. New portfolios are private by default.",
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'PortfolioBase' }),
)

export type PortfolioBase = v.InferOutput<typeof PortfolioBaseSchema>

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = v.InferOutput<typeof PortfolioMembershipBaseSchema>

export const DeprecatedPortfolioMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['portfolio_membership'], readOnly: true }),
        ),
        portfolio: v.pipe(
          PortfolioCompactSchema,
          v.description(
            '[Opt In](/docs/inputoutput-options). The portfolio the user is a member of.',
          ),
        ),
        user: UserCompactSchema,
        access_level: v.pipe(
          v.picklist(['admin', 'editor', 'viewer']),
          v.description(
            'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
          ),
          v.metadata({ examples: ['admin'], readOnly: true }),
        ),
      }),
    ),
    v.description('This object determines if a user is a member of a portfolio.'),
  ),
  v.metadata({ ref: 'DeprecatedPortfolioMembershipCompact' }),
)

export type DeprecatedPortfolioMembershipCompact = v.InferOutput<
  typeof DeprecatedPortfolioMembershipCompactSchema
>

export const DeprecatedPortfolioMembershipBaseSchema = DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipBase = v.InferOutput<
  typeof DeprecatedPortfolioMembershipBaseSchema
>

export const DeprecatedPortfolioMembershipResponseSchema =
  DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipResponse = v.InferOutput<
  typeof DeprecatedPortfolioMembershipResponseSchema
>

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = v.InferOutput<typeof PortfolioMembershipResponseSchema>

export const PortfolioRemoveItemRequestSchema = v.pipe(
  v.object({
    item: v.pipe(
      v.string(),
      v.description('The item to remove from the portfolio.'),
      v.metadata({ examples: ['1331'] }),
    ),
  }),
  v.metadata({ ref: 'PortfolioRemoveItemRequest' }),
)

export type PortfolioRemoveItemRequest = v.InferOutput<typeof PortfolioRemoveItemRequestSchema>

export const PortfolioRequestSchema = v.pipe(
  v.intersect([
    PortfolioBaseSchema,
    v.partial(
      v.object({
        workspace: v.pipe(
          v.string(),
          v.description(
            '*Create-only*. The workspace or organization that the portfolio belongs to.',
          ),
          v.metadata({ examples: ['167589'] }),
        ),
        custom_type: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          ),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'PortfolioRequest' }),
)

export type PortfolioRequest = v.InferOutput<typeof PortfolioRequestSchema>

export const PortfolioUpdateRequestSchema = v.pipe(
  v.intersect([
    PortfolioBaseSchema,
    v.partial(
      v.object({
        custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          ),
          v.metadata({ examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }] }),
        ),
        html_custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          ),
          v.metadata({
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          }),
        ),
        custom_type: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          ),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'PortfolioUpdateRequest' }),
)

export type PortfolioUpdateRequest = v.InferOutput<typeof PortfolioUpdateRequestSchema>

export const PortfolioResponseSchema = v.pipe(
  v.intersect([
    PortfolioBaseSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        created_by: UserCompactSchema,
        custom_field_settings: v.pipe(
          v.array(CustomFieldSettingResponseSchema),
          v.description(
            'Array of custom field definitions that are enabled for the portfolio. These represent which custom fields are available to be used on items within the portfolio, but do not include any values.',
          ),
        ),
        current_status_update: v.intersect([
          StatusUpdateCompactSchema,
          v.pipe(
            v.nullable(v.any()),
            v.description('The latest `status_update` posted to this portfolio.'),
          ),
        ]),
        custom_fields: v.pipe(
          v.array(CustomFieldCompactSchema),
          v.description(
            'Array of custom field values applied directly to the portfolio itself. These represent the values set on the portfolio, not the fields available for items in the portfolio.',
          ),
        ),
        members: v.pipe(v.array(UserCompactSchema), v.metadata({ readOnly: true })),
        owner: UserCompactSchema,
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Create-only*. The workspace or organization that the portfolio belongs to.',
            ),
          ),
        ]),
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the object within Asana.'),
          v.metadata({
            examples: ['https://app.asana.com/0/resource/123456789/list'],
            readOnly: true,
          }),
        ),
        privacy_setting: v.pipe(
          v.picklist(['public_to_domain', 'members_only']),
          v.description(
            'The privacy setting of the portfolio. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
          ),
          v.metadata({ examples: ['members_only'] }),
        ),
        project_templates: v.pipe(
          v.array(ProjectTemplateCompactSchema),
          v.description('Array of project templates that are in the portfolio'),
          v.metadata({ readOnly: true }),
        ),
        custom_type: v.nullable(CustomTypeCompactSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'PortfolioResponse' }),
)

export type PortfolioResponse = v.InferOutput<typeof PortfolioResponseSchema>

export const PortfolioItemCompactSchema = v.pipe(
  v.union([ProjectCompactSchema, PortfolioCompactSchema]),
  v.metadata({ ref: 'PortfolioItemCompact' }),
)

export type PortfolioItemCompact = v.InferOutput<typeof PortfolioItemCompactSchema>

export const PreviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fallback: v.pipe(
          v.string(),
          v.description('Some fallback text to display if unable to display the full preview.'),
          v.metadata({
            examples: [
              'Greg: Great! I like this idea.\\n\\nhttps//a_company.slack.com/archives/ABCDEFG/12345678',
            ],
          }),
        ),
        footer: v.pipe(
          v.string(),
          v.description('Text to display in the footer.'),
          v.metadata({ examples: ['Mar 17, 2019 1:25 PM'] }),
        ),
        header: v.pipe(
          v.string(),
          v.description('Text to display in the header.'),
          v.metadata({ examples: ['Asana for Slack'] }),
        ),
        header_link: v.pipe(
          v.string(),
          v.description('Where the header will link to.'),
          v.metadata({ examples: ['https://asana.comn/apps/slack'] }),
        ),
        html_text: v.pipe(
          v.string(),
          v.description(
            'HTML formatted text for the body of the preview. See [rich text](/docs/rich-text#reading-rich-text).',
          ),
          v.metadata({ examples: ['<body>Great! I like this idea.</body>'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description('Text for the body of the preview.'),
          v.metadata({ examples: ['Great! I like this idea.'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('Text to display as the title.'),
          v.metadata({ examples: ['Greg'] }),
        ),
        title_link: v.pipe(
          v.string(),
          v.description('Where to title will link to.'),
          v.metadata({ examples: ['https://asana.slack.com/archives/ABCDEFG/12345678'] }),
        ),
      }),
    ),
    v.description(
      'A collection of rich text that will be displayed as a preview to another app.\n\nThis is read-only except for a small group of whitelisted apps.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Preview' }),
)

export type Preview = v.InferOutput<typeof PreviewSchema>

export const ProjectStatusCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['project_status'], readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the project status update.'),
          v.metadata({ examples: ['Status Update - Jun 15'] }),
        ),
      }),
    ),
    v.description(
      '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
    ),
  ),
  v.metadata({ ref: 'ProjectStatusCompact' }),
)

export type ProjectStatusCompact = v.InferOutput<typeof ProjectStatusCompactSchema>

export const ProjectStatusBaseSchema = v.pipe(
  v.intersect([
    ProjectStatusCompactSchema,
    v.partial(
      v.object({
        text: v.pipe(
          v.string(),
          v.description('The text content of the status update.'),
          v.metadata({ examples: ['The project is moving forward according to plan...'] }),
        ),
        html_text: v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
          ),
          v.metadata({
            examples: [
              '<body>The project <strong>is</strong> moving forward according to plan...</body>',
            ],
          }),
        ),
        color: v.pipe(
          v.picklist(['green', 'yellow', 'red', 'blue', 'complete']),
          v.description('The color associated with the status update.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectStatusBase' }),
)

export type ProjectStatusBase = v.InferOutput<typeof ProjectStatusBaseSchema>

export const ProjectStatusResponseSchema = v.pipe(
  v.intersect([
    ProjectStatusBaseSchema,
    v.partial(
      v.object({
        author: UserCompactSchema,
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        created_by: UserCompactSchema,
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the project status.*',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectStatusResponse' }),
)

export type ProjectStatusResponse = v.InferOutput<typeof ProjectStatusResponseSchema>

export const ProjectBaseSchema = v.pipe(
  v.intersect([
    ProjectCompactSchema,
    v.partial(
      v.object({
        archived: v.pipe(
          v.boolean(),
          v.description(
            'True if the project is archived, false if not. Archived projects do not show in the UI by default and may be treated differently for queries.',
          ),
          v.metadata({ examples: [false] }),
        ),
        color: v.pipe(
          v.nullable(
            v.picklist([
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
              'none',
            ]),
          ),
          v.description('Color of the project.'),
          v.metadata({ examples: ['light-green'] }),
        ),
        icon: v.pipe(
          v.nullable(
            v.picklist([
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
            ]),
          ),
          v.description('The icon for a project.'),
          v.metadata({ examples: ['chat_bubbles'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        current_status: v.intersect([
          ProjectStatusResponseSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
            ),
          ),
        ]),
        current_status_update: v.intersect([
          StatusUpdateCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description('The latest `status_update` posted to this project.'),
          ),
        ]),
        custom_field_settings: v.pipe(
          v.array(CustomFieldSettingResponseSchema),
          v.description(
            'Array of custom field definitions that are enabled for the project. These represent which custom fields are available to be used on tasks within the project, but do not include any values.',
          ),
          v.metadata({ readOnly: true }),
        ),
        default_view: v.pipe(
          v.picklist(['list', 'board', 'calendar', 'timeline']),
          v.description('The default view (list, board, calendar, or timeline) of a project.'),
          v.metadata({ examples: ['calendar'] }),
        ),
        due_date: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('*Deprecated: new integrations should prefer the `due_on` field.*'),
          v.metadata({ examples: ['2019-09-15'] }),
        ),
        due_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The day on which this project is due. This takes a date with format YYYY-MM-DD.',
          ),
          v.metadata({ examples: ['2019-09-15'] }),
        ),
        html_notes: v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/inputoutput-options). The notes of the project with formatting as HTML. See [rich text](/docs/rich-text).',
          ),
          v.metadata({ examples: ['<body>These are things we need to purchase.</body>'] }),
        ),
        members: v.pipe(
          v.array(UserCompactSchema),
          v.description('Array of users who are members of this project.'),
          v.metadata({ readOnly: true }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time at which this project was last modified.\n*Note: This does not currently reflect any changes in associations such as tasks or comments that may have been added or removed from the project.*',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        notes: v.pipe(
          v.string(),
          v.description(
            'Free-form textual information associated with the project (ie., its description).',
          ),
          v.metadata({ examples: ['These are things we need to purchase.'] }),
        ),
        public: v.pipe(
          v.boolean(),
          v.description('*Deprecated:* new integrations use `privacy_setting` instead.'),
          v.metadata({ examples: [false], deprecated: true }),
        ),
        privacy_setting: v.pipe(
          v.picklist(['public_to_workspace', 'private_to_team', 'private']),
          v.description(
            'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
          ),
          v.metadata({ examples: ['public_to_workspace'] }),
        ),
        start_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The day on which work for this project begins, or null if the project has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
          ),
          v.metadata({ examples: ['2019-09-14'] }),
        ),
        default_access_level: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description(
            'The default access for users or teams who join or are added as members to the project.',
          ),
          v.metadata({ examples: ['admin'] }),
        ),
        minimum_access_level_for_customization: v.pipe(
          v.picklist(['admin', 'editor']),
          v.description(
            "The minimum access level needed for project members to modify this project's workflow and appearance.",
          ),
          v.metadata({ examples: ['admin'] }),
        ),
        minimum_access_level_for_sharing: v.pipe(
          v.picklist(['admin', 'editor']),
          v.description(
            'The minimum access level needed for project members to share the project and manage project memberships.',
          ),
          v.metadata({ examples: ['admin'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectBase' }),
)

export type ProjectBase = v.InferOutput<typeof ProjectBaseSchema>

export const ProjectBriefCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['project_brief'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A *Project Brief* allows you to explain the what and why of the project to your team.',
    ),
  ),
  v.metadata({ ref: 'ProjectBriefCompact' }),
)

export type ProjectBriefCompact = v.InferOutput<typeof ProjectBriefCompactSchema>

export const ProjectBriefBaseSchema = v.pipe(
  v.intersect([
    ProjectBriefCompactSchema,
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description('The title of the project brief.'),
          v.metadata({ examples: ['Stuff to buy — Project Brief'] }),
        ),
        html_text: v.pipe(
          v.string(),
          v.description(
            'HTML formatted text for the project brief. See [rich text](/docs/rich-text).',
          ),
          v.metadata({ examples: ['<body>This is a <strong>project brief</strong>.</body>'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectBriefBase' }),
)

export type ProjectBriefBase = v.InferOutput<typeof ProjectBriefBaseSchema>

export const ProjectBriefRequestSchema = v.pipe(
  v.intersect([
    ProjectBriefBaseSchema,
    v.partial(
      v.object({
        text: v.pipe(
          v.string(),
          v.description(
            'The plain text of the project brief. When writing to a project brief, you can specify either `html_text` (preferred) or `text`, but not both.',
          ),
          v.metadata({ examples: ['This is a project brief.'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectBriefRequest' }),
)

export type ProjectBriefRequest = v.InferOutput<typeof ProjectBriefRequestSchema>

export const ProjectBriefResponseSchema = v.pipe(
  v.intersect([
    ProjectBriefBaseSchema,
    v.partial(
      v.object({
        text: v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/inputoutput-options). The plain text of the project brief.',
          ),
          v.metadata({ examples: ['This is a project brief.'] }),
        ),
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the object within Asana.'),
          v.metadata({ examples: ['https://app.asana.com/0/11111111/22222222'], readOnly: true }),
        ),
        project: v.intersect([
          ProjectCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The project with which this project brief is associated.'),
          ),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectBriefResponse' }),
)

export type ProjectBriefResponse = v.InferOutput<typeof ProjectBriefResponseSchema>

export const ProjectDuplicateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the new project.'),
      v.metadata({ examples: ['New Project Name'] }),
    ),
    include: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /([allocations|forms|members|notes|permissions|task_assignee|task_attachments|task_dates|task_dependencies|task_followers|task_notes|task_projects|task_subtasks|task_tags|task_templates|task_type_default])(,\1)*/,
          ),
        ),
        v.description(
          'A comma-separated list of elements to include when duplicating a project.\nSome elements are automatically included and cannot be excluded,\nwhile others are **optional** and must be explicitly specified in this field.\n\n**Auto-included fields (non-configurable)**\n- Tasks\n- [Project Views](https://asana.com/features/project-management/project-views)\n(i.e., tabs in a project such as List, Board, Dashboard, etc.)\n- [Rules](https://help.asana.com/s/article/rules)\n\n*Note: The Owner of the Rules copied to the new project is the user who performs the API call.\nIf the duplication is performed using a [Service Account](/docs/authentication#/service-account),\nnote that Service Accounts cannot access the UI to modify or pause Rules.\nTo prevent unwanted automation behavior, consider pausing Rules in the source project before duplication —\ntheir active/paused state is preserved in the new project.*\n\n**Optional fields (configurable)**\n- allocations\n- forms\n- members\n- notes\n- permissions\n- task_assignee\n- task_attachments\n- task_dates\n- task_dependencies\n- task_followers\n- task_notes\n- task_projects\n- task_subtasks\n- task_tags\n- task_templates\n- task_type_default',
        ),
        v.metadata({
          examples: [
            [
              'allocations,forms,members,notes,permissions,task_assignee,task_attachments,task_dates,task_dependencies,task_followers,task_notes,task_projects,task_subtasks,task_tags,task_templates,task_type_default',
            ],
          ],
        }),
      ),
    ),
    schedule_dates: v.optional(
      v.pipe(
        v.partial(
          v.object({
            should_skip_weekends: v.pipe(
              v.boolean(),
              v.description(
                '**Required**: Determines if the auto-shifted dates should skip weekends.',
              ),
              v.metadata({ examples: [true] }),
            ),
            due_on: v.pipe(
              v.string(),
              v.description(
                'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
              ),
              v.metadata({ examples: ['2019-05-21'] }),
            ),
            start_on: v.pipe(
              v.string(),
              v.description(
                'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
              ),
              v.metadata({ examples: ['2019-05-21'] }),
            ),
          }),
        ),
        v.description(
          'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires `should_skip_weekends` and either `start_on` or `due_on`, but not both.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ProjectDuplicateRequest' }),
)

export type ProjectDuplicateRequest = v.InferOutput<typeof ProjectDuplicateRequestSchema>

export const PortfolioDuplicateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the new portfolio.'),
      v.metadata({ examples: ['New Portfolio Name'] }),
    ),
    include: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A comma-separated list of elements to include when duplicating a portfolio.\n\n**Auto-included fields (non-configurable)**\n- Custom field settings\n- Views (tabs)\n\n**Optional fields (configurable)**\n- description\n- members\n- permissions\n- templates\n- rules\n- child_projects\n- child_portfolios',
        ),
        v.metadata({
          examples: [
            ['description,members,permissions,templates,rules,child_projects,child_portfolios'],
          ],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'PortfolioDuplicateRequest' }),
)

export type PortfolioDuplicateRequest = v.InferOutput<typeof PortfolioDuplicateRequestSchema>

export const CustomFieldMembershipBaseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipBase = v.InferOutput<typeof CustomFieldMembershipBaseSchema>

export const CustomFieldMembershipResponseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipResponse = v.InferOutput<
  typeof CustomFieldMembershipResponseSchema
>

export const CustomTypeMembershipBaseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipBase = v.InferOutput<typeof CustomTypeMembershipBaseSchema>

export const CustomTypeMembershipResponseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipResponse = v.InferOutput<typeof CustomTypeMembershipResponseSchema>

export const TableMembershipResponseSchema = TableMembershipCompactSchema

export type TableMembershipResponse = v.InferOutput<typeof TableMembershipResponseSchema>

export const RecordMembershipResponseSchema = RecordMembershipCompactSchema

export type RecordMembershipResponse = v.InferOutput<typeof RecordMembershipResponseSchema>

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = v.InferOutput<typeof ProjectMembershipBaseSchema>

export const ProjectMembershipNormalResponseSchema = v.pipe(
  v.intersect([
    ProjectMembershipCompactSchema,
    v.partial(
      v.object({
        user: UserCompactSchema,
        project: v.pipe(
          ProjectCompactSchema,
          v.description(
            '[Opt In](/docs/inputoutput-options). The project the user is a member of.',
          ),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['project_membership'] }),
        ),
        write_access: v.pipe(
          v.picklist(['full_write', 'comment_only']),
          v.description(
            'Whether the member has full access or comment-only access to the project.',
          ),
          v.metadata({ examples: ['full_write'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectMembershipNormalResponse' }),
)

export type ProjectMembershipNormalResponse = v.InferOutput<
  typeof ProjectMembershipNormalResponseSchema
>

export const ProjectPortfolioSettingCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['project_portfolio_setting'], readOnly: true }),
        ),
        project: v.pipe(
          v.intersect([ProjectCompactSchema, v.object({})]),
          v.description('The project associated with this setting.'),
        ),
        portfolio: v.pipe(
          v.intersect([PortfolioCompactSchema, v.object({})]),
          v.description('The portfolio associated with this setting.'),
        ),
        is_access_control_inherited: v.pipe(
          v.boolean(),
          v.description('When true, the portfolio members gain access to the project.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description(
      'A project portfolio setting represents the relationship between a project and a portfolio, including configuration such as access control inheritance.',
    ),
  ),
  v.metadata({ ref: 'ProjectPortfolioSettingCompact' }),
)

export type ProjectPortfolioSettingCompact = v.InferOutput<
  typeof ProjectPortfolioSettingCompactSchema
>

export const ProjectPortfolioSettingResponseSchema = v.pipe(
  v.intersect([
    ProjectPortfolioSettingCompactSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this project portfolio setting was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectPortfolioSettingResponse' }),
)

export type ProjectPortfolioSettingResponse = v.InferOutput<
  typeof ProjectPortfolioSettingResponseSchema
>

export const ProjectPortfolioSettingUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      is_access_control_inherited: v.pipe(
        v.boolean(),
        v.description('When true, the portfolio members gain access to the project.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectPortfolioSettingUpdateRequest' }),
)

export type ProjectPortfolioSettingUpdateRequest = v.InferOutput<
  typeof ProjectPortfolioSettingUpdateRequestSchema
>

export const ProjectRequestSchema = v.pipe(
  v.intersect([
    ProjectBaseSchema,
    v.partial(
      v.object({
        custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          ),
          v.metadata({ examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }] }),
        ),
        html_custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          ),
          v.metadata({
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          }),
        ),
        followers: v.pipe(
          v.string(),
          v.description(
            '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          ),
          v.metadata({ examples: ['12345,23456'] }),
        ),
        owner: v.pipe(
          v.nullable(v.string()),
          v.description('The current owner of the project, may be null.'),
          v.metadata({ examples: ['12345'] }),
        ),
        team: v.pipe(
          v.string(),
          v.description(
            '*Deprecated:* The team to share this project with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` to share a project with a team after creation.',
          ),
          v.metadata({ examples: ['12345'], deprecated: true }),
        ),
        workspace: v.pipe(
          v.string(),
          v.description('The `gid` of a workspace.'),
          v.metadata({ examples: ['12345'] }),
        ),
        custom_type: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          ),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectRequest' }),
)

export type ProjectRequest = v.InferOutput<typeof ProjectRequestSchema>

export const ProjectUpdateRequestSchema = v.pipe(
  v.intersect([
    ProjectBaseSchema,
    v.partial(
      v.object({
        custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          ),
          v.metadata({ examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }] }),
        ),
        html_custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          ),
          v.metadata({
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          }),
        ),
        followers: v.pipe(
          v.string(),
          v.description(
            '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          ),
          v.metadata({ examples: ['12345,23456'] }),
        ),
        owner: v.pipe(
          v.nullable(v.string()),
          v.description('The current owner of the project, may be null.'),
          v.metadata({ examples: ['12345'] }),
        ),
        team: v.pipe(
          v.string(),
          v.description(
            '*Deprecated:* Updating the team a project is shared with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` instead to manage team sharing.',
          ),
          v.metadata({ examples: ['12345'], deprecated: true }),
        ),
        custom_type: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          ),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectUpdateRequest' }),
)

export type ProjectUpdateRequest = v.InferOutput<typeof ProjectUpdateRequestSchema>

export const ProjectResponseSchema = v.pipe(
  v.intersect([
    ProjectBaseSchema,
    v.partial(
      v.object({
        custom_fields: v.pipe(
          v.array(CustomFieldCompactSchema),
          v.description(
            'Array of custom field values applied directly to the project itself. These represent the values set on the project, not the fields available for tasks in the project.',
          ),
          v.metadata({ readOnly: true }),
        ),
        completed: v.pipe(
          v.boolean(),
          v.description('True if the project is currently marked complete, false if not.'),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The time at which this project was completed, or null if the project is not completed.',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        completed_by: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'The user that marked this project complete, or null if the project is not completed.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        followers: v.pipe(
          v.array(UserCompactSchema),
          v.description(
            'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          ),
          v.metadata({ readOnly: true }),
        ),
        owner: v.pipe(
          v.intersect([UserCompactSchema, v.nullable(v.object({}))]),
          v.description('The current owner of the project, may be null.'),
        ),
        team: v.intersect([
          TeamCompactSchema,
          v.pipe(v.object({}), v.description('The team that this project is shared with.')),
        ]),
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the object within Asana.'),
          v.metadata({
            examples: ['https://app.asana.com/1/12345/project/123456789'],
            readOnly: true,
          }),
        ),
        project_brief: v.intersect([
          ProjectBriefCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              '[Opt In](/docs/inputoutput-options). The project brief associated with this project.',
            ),
          ),
        ]),
        created_from_template: v.intersect([
          ProjectTemplateCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              '[Opt In](/docs/inputoutput-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
            ),
          ),
        ]),
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time. If the workspace for your project is an organization, you must also supply a `team` in the request body.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        custom_type: v.nullable(CustomTypeCompactSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectResponse' }),
)

export type ProjectResponse = v.InferOutput<typeof ProjectResponseSchema>

export const ProjectSectionInsertRequestSchema = v.pipe(
  v.object({
    section: v.pipe(
      v.string(),
      v.description('The section to reorder.'),
      v.metadata({ examples: ['321654'] }),
    ),
    before_section: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Insert the given section immediately before the section specified by this parameter.',
        ),
        v.metadata({ examples: ['86420'] }),
      ),
    ),
    after_section: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Insert the given section immediately after the section specified by this parameter.',
        ),
        v.metadata({ examples: ['987654'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'ProjectSectionInsertRequest' }),
)

export type ProjectSectionInsertRequest = v.InferOutput<typeof ProjectSectionInsertRequestSchema>

export const ProjectStatusRequestSchema = v.pipe(
  v.intersect([
    ProjectStatusBaseSchema,
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['color'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'ProjectStatusRequest' }),
)

export type ProjectStatusRequest = v.InferOutput<typeof ProjectStatusRequestSchema>

export const DateVariableCompactSchema = v.pipe(
  v.partial(
    v.object({
      gid: v.pipe(
        v.string(),
        v.description(
          'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
        ),
        v.metadata({ examples: ['1'], readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the date variable.'),
        v.metadata({ examples: ['Start Date'], readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of what the date variable is used for when instantiating a project.',
        ),
        v.metadata({ examples: ['Choose a start date for your project.'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DateVariableCompact' }),
)

export type DateVariableCompact = v.InferOutput<typeof DateVariableCompactSchema>

export const TemplateRoleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the template role.'),
          v.metadata({ examples: ['Designer'] }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'TemplateRole' }),
)

export type TemplateRole = v.InferOutput<typeof TemplateRoleSchema>

export const ProjectTemplateBaseSchema = v.pipe(
  v.intersect([
    ProjectTemplateCompactSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Free-form textual information associated with the project template'),
          v.metadata({ examples: ['These are things we need to pack for a trip.'] }),
        ),
        html_description: v.pipe(
          v.string(),
          v.description(
            'The description of the project template with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).',
          ),
          v.metadata({ examples: ['<body>These are things we need to pack for a trip.</body>'] }),
        ),
        public: v.pipe(
          v.boolean(),
          v.description('True if the project template is public to its team.'),
          v.metadata({ examples: [false] }),
        ),
        owner: v.pipe(
          v.intersect([UserCompactSchema, v.nullable(v.object({}))]),
          v.description('The current owner of the project template, may be null.'),
        ),
        team: TeamCompactSchema,
        requested_dates: v.pipe(
          v.array(DateVariableCompactSchema),
          v.description(
            'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
          ),
          v.metadata({ readOnly: true }),
        ),
        color: v.pipe(
          v.nullable(
            v.picklist([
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
            ]),
          ),
          v.description('Color of the project template.'),
          v.metadata({ examples: ['light-green'] }),
        ),
        requested_roles: v.pipe(
          v.array(TemplateRoleSchema),
          v.description(
            'Array of template roles in this project template. User Ids can be provided for these variables when instantiating a project to assign template tasks to the user.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectTemplateBase' }),
)

export type ProjectTemplateBase = v.InferOutput<typeof ProjectTemplateBaseSchema>

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = v.InferOutput<typeof ProjectTemplateResponseSchema>

export const DateVariableRequestSchema = v.pipe(
  v.partial(
    v.object({
      gid: v.pipe(
        v.string(),
        v.description(
          'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      value: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date with which the date variable should be replaced when instantiating a project. This takes a date with `YYYY-MM-DD` format.',
        ),
        v.metadata({ examples: ['2022-01-01'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DateVariableRequest' }),
)

export type DateVariableRequest = v.InferOutput<typeof DateVariableRequestSchema>

export const RequestedRoleRequestSchema = v.pipe(
  v.partial(
    v.object({
      gid: v.pipe(
        v.string(),
        v.description('Globally unique identifier of the template role in the project template.'),
        v.metadata({ examples: ['1'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'A string identifying a user that should be assigned to the template role. This can either be the string "me", an email, or the gid of a user.',
        ),
        v.metadata({ examples: ['123'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestedRoleRequest' }),
)

export type RequestedRoleRequest = v.InferOutput<typeof RequestedRoleRequestSchema>

export const ProjectTemplateInstantiateProjectRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the new project.'),
      v.metadata({ examples: ['New Project Name'] }),
    ),
    team: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '*Optional*. Sets the team of the new project. If the project template exists in an _organization_, you may specify a value for `team`. If no value is provided then it defaults to the same team as the project template.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    public: v.optional(
      v.pipe(
        v.boolean(),
        v.description('*Deprecated:* new integrations use `privacy_setting` instead.'),
        v.metadata({ examples: [true], deprecated: true }),
      ),
    ),
    privacy_setting: v.optional(
      v.pipe(
        v.picklist(['public_to_workspace', 'private_to_team', 'private']),
        v.description(
          'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
        ),
        v.metadata({ examples: ['public_to_workspace'] }),
      ),
    ),
    is_strict: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    requested_dates: v.optional(
      v.pipe(
        v.array(DateVariableRequestSchema),
        v.description(
          '*Conditional*. Array of mappings of date variables to calendar dates. This property is required in the instantiation request if the project template includes dates (e.g., a start date on a task).',
        ),
      ),
    ),
    requested_roles: v.optional(
      v.pipe(
        v.array(RequestedRoleRequestSchema),
        v.description('Array of mappings of template roles to users.'),
      ),
    ),
  }),
  v.metadata({ ref: 'ProjectTemplateInstantiateProjectRequest' }),
)

export type ProjectTemplateInstantiateProjectRequest = v.InferOutput<
  typeof ProjectTemplateInstantiateProjectRequestSchema
>

export const ProjectSaveAsTemplateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the new project template.'),
      v.metadata({ examples: ['New Project Template'] }),
    ),
    team: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sets the team of the new project template. If the project exists in an organization, specify team and not workspace.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    workspace: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sets the workspace of the new project template. Only specify workspace if the project exists in a workspace.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    public: v.pipe(
      v.boolean(),
      v.description('Sets the project template to public to its team.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'ProjectSaveAsTemplateRequest' }),
)

export type ProjectSaveAsTemplateRequest = v.InferOutput<typeof ProjectSaveAsTemplateRequestSchema>

export const RuleTriggerRequestSchema = v.pipe(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'The ID of the resource. For the duration of the beta, this resource is always a task, and this task must exist in the project in which the rule is created.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    action_data: v.pipe(
      v.any(),
      v.description(
        'The dynamic keys and values of the request. These fields are intended to be used in the action for the rule associated with this trigger.',
      ),
      v.metadata({ examples: [{ jira_ticket_name: 'Test', jira_ticket_id: '123' }] }),
    ),
  }),
  v.metadata({ ref: 'RuleTriggerRequest' }),
)

export type RuleTriggerRequest = v.InferOutput<typeof RuleTriggerRequestSchema>

export const RuleTriggerResponseSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Message providing more detail about the result'),
        v.metadata({ examples: ['Successfully saved the payload and ran the rule'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'RuleTriggerResponse' }),
)

export type RuleTriggerResponse = v.InferOutput<typeof RuleTriggerResponseSchema>

export const RemoveCustomFieldSettingRequestSchema = v.pipe(
  v.object({
    custom_field: v.pipe(
      v.string(),
      v.description('The custom field to remove from this portfolio.'),
      v.metadata({ examples: ['14916'] }),
    ),
  }),
  v.metadata({ ref: 'RemoveCustomFieldSettingRequest' }),
)

export type RemoveCustomFieldSettingRequest = v.InferOutput<
  typeof RemoveCustomFieldSettingRequestSchema
>

export const RemoveFollowersRequestSchema = v.pipe(
  v.object({
    followers: v.pipe(
      v.string(),
      v.description(
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      ),
      v.metadata({ examples: ['521621,621373'] }),
    ),
  }),
  v.metadata({ ref: 'RemoveFollowersRequest' }),
)

export type RemoveFollowersRequest = v.InferOutput<typeof RemoveFollowersRequestSchema>

export const RemoveMembersRequestSchema = v.pipe(
  v.object({
    members: v.pipe(
      v.string(),
      v.description(
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      ),
      v.metadata({ examples: ['521621,621373'] }),
    ),
  }),
  v.metadata({ ref: 'RemoveMembersRequest' }),
)

export type RemoveMembersRequest = v.InferOutput<typeof RemoveMembersRequestSchema>

export const ResourceExportFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        'assigned_by.any': v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
          v.description(
            'Filter by the users who assigned the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
          ),
        ),
        'assignee.any': v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
          v.description(
            'Filter by the users who are assigned to the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
          ),
        ),
        'commented_on_by.any': v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
          v.description(
            'Filter by the users who commented on the resource. This array accepts a list of user GIDs.',
          ),
        ),
        'created_at.after': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Filter results to resources created after a specified date and time.'),
          v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
        ),
        'created_at.before': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Filter results to resources created before a specified date and time.'),
          v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
        ),
        'created_by.any': v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
          v.description(
            'Filter by the users who created the resource. This array accepts a list of user GIDs.',
          ),
        ),
        'followers.any': v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
          v.description(
            'Filter by the users who are following the resource. This array accepts a list of user GIDs.',
          ),
        ),
        'liked_by.any': v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
          v.description(
            'Filter by the users who liked the resource. This array accepts a list of user GIDs.',
          ),
        ),
        'modified_at.after': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Filter results to resources modified after a specified date and time.'),
          v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
        ),
        'modified_at.before': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Filter results to resources modified before a specified date and time.'),
          v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
        ),
      }),
    ),
    v.description(
      'Filters to apply to a resource that will be exported. These filters can be used to narrow down the resources that are included in the export.',
    ),
  ),
  v.metadata({ ref: 'ResourceExportFilters' }),
)

export type ResourceExportFilters = v.InferOutput<typeof ResourceExportFiltersSchema>

export const ResourceExportRequestParameterSchema = v.pipe(
  v.partial(
    v.object({
      resource_type: v.pipe(
        v.string(),
        v.description(
          'The type of the resource to be exported. This can be a task, team, or message.',
        ),
        v.metadata({ examples: ['task'] }),
      ),
      filters: ResourceExportFiltersSchema,
      fields: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['gid'] }))),
        v.description(
          'An array of fields to include for the resource type. If not provided, all non-optional fields for the resource type will be included. This conforms to the fields optional parameter available for all Asana endpoints which is documented [here](https://developers.asana.com/docs/inputoutput-options)',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ResourceExportRequestParameter' }),
)

export type ResourceExportRequestParameter = v.InferOutput<
  typeof ResourceExportRequestParameterSchema
>

export const ResourceExportRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        workspace: v.pipe(
          v.string(),
          v.description('Gid of a workspace.'),
          v.metadata({ examples: ['12345'] }),
        ),
        export_request_parameters: v.pipe(
          v.array(ResourceExportRequestParameterSchema),
          v.description(
            'An object containing the parameters for the export request. The keys of this object are the GIDs of the resources to be exported. The values are objects with additional parameters for each resource.',
          ),
        ),
      }),
    ),
    v.description(
      'A *resource_export* request starts a job to bulk export objects for one or more resources.',
    ),
  ),
  v.metadata({ ref: 'ResourceExportRequest' }),
)

export type ResourceExportRequest = v.InferOutput<typeof ResourceExportRequestSchema>

export const ResourceExportResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['job'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'A *resource_export* object represents a request to bulk export objects for one or more resources.',
          ),
          v.metadata({ examples: ['export_request'], readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['not_started', 'in_progress', 'succeeded', 'failed']),
          v.description('The current status of this job.'),
          v.metadata({ examples: ['succeeded'], readOnly: true }),
        ),
        new_resource_export: ResourceExportCompactSchema,
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'ResourceExportResponse' }),
)

export type ResourceExportResponse = v.InferOutput<typeof ResourceExportResponseSchema>

export const GraphExportRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parent: v.pipe(
          v.string(),
          v.description(
            'Globally unique ID of the parent object: goal, project, portfolio, or team.',
          ),
          v.metadata({ examples: ['181636'] }),
        ),
      }),
    ),
    v.description(
      'A *graph_export* request starts a job to export data starting from a parent object.',
    ),
  ),
  v.metadata({ ref: 'GraphExportRequest' }),
)

export type GraphExportRequest = v.InferOutput<typeof GraphExportRequestSchema>

export const GraphExportResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['job'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'A *graph_export* object represents a request to export the data starting from a parent object',
          ),
          v.metadata({ examples: ['graph_export_request'], readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['not_started', 'in_progress', 'succeeded', 'failed']),
          v.description('The current status of this job.'),
          v.metadata({ examples: ['succeeded'], readOnly: true }),
        ),
        new_graph_export: GraphExportCompactSchema,
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'GraphExportResponse' }),
)

export type GraphExportResponse = v.InferOutput<typeof GraphExportResponseSchema>

export const RateCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['rate'], readOnly: true }),
        ),
        parent: ProjectCompactSchema,
        resource: UserCompactSchema,
        rate: v.pipe(
          v.number(),
          v.description('The monetary value of the rate.'),
          v.metadata({ examples: [100] }),
        ),
        currency_code: v.pipe(
          v.string(),
          v.description('The currency code of the rate, set at the domain level.'),
          v.metadata({ examples: ['USD'], readOnly: true }),
        ),
        created_by: v.pipe(UserCompactSchema, v.metadata({ readOnly: true })),
      }),
    ),
    v.description(
      'A *rate* is a monetary value assigned to a resource - `user` or `placeholder` - for a given `parent` object.',
    ),
  ),
  v.metadata({ ref: 'RateCompact' }),
)

export type RateCompact = v.InferOutput<typeof RateCompactSchema>

export const RateBaseSchema = RateCompactSchema

export type RateBase = v.InferOutput<typeof RateBaseSchema>

export const RateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      gid: v.optional(
        v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
      ),
      resource_type: v.optional(
        v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description('Globally unique ID of the parent object: project.'),
        v.metadata({ examples: ['12345'] }),
      ),
      resource: v.pipe(
        v.string(),
        v.description('Globally unique ID of the resource object: user or placeholder.'),
        v.metadata({ examples: ['12345'] }),
      ),
      rate: v.pipe(
        v.number(),
        v.description('The monetary value of the rate.'),
        v.metadata({ examples: [100] }),
      ),
    }),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'RateRequest' }),
)

export type RateRequest = v.InferOutput<typeof RateRequestSchema>

export const RateUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task'], readOnly: true }),
        ),
        rate: v.pipe(
          v.number(),
          v.description('The monetary value of the rate.'),
          v.metadata({ examples: [100] }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'RateUpdateRequest' }),
)

export type RateUpdateRequest = v.InferOutput<typeof RateUpdateRequestSchema>

export const RateResponseSchema = v.pipe(
  v.intersect([RateCompactSchema, v.object({})]),
  v.metadata({ ref: 'RateResponse' }),
)

export type RateResponse = v.InferOutput<typeof RateResponseSchema>

export const PlaceholderCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['user'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description("The placeholder's name."),
          v.metadata({ examples: ['Greg-Placeholder Sanchez'] }),
        ),
      }),
    ),
    v.description(
      'A *placeholder* object represents a placeholder in Asana that can be used to represent a placeholder user.',
    ),
  ),
  v.metadata({ ref: 'PlaceholderCompact' }),
)

export type PlaceholderCompact = v.InferOutput<typeof PlaceholderCompactSchema>

export const PlaceholderRateCompactSchema = v.pipe(
  v.intersect([RateCompactSchema, v.partial(v.object({ resource: PlaceholderCompactSchema }))]),
  v.metadata({ ref: 'PlaceholderRateCompact' }),
)

export type PlaceholderRateCompact = v.InferOutput<typeof PlaceholderRateCompactSchema>

export const RateOrPlaceholderCompactSchema = v.pipe(
  v.union([RateCompactSchema, PlaceholderRateCompactSchema]),
  v.metadata({ ref: 'RateOrPlaceholderCompact' }),
)

export type RateOrPlaceholderCompact = v.InferOutput<typeof RateOrPlaceholderCompactSchema>

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = v.InferOutput<typeof SectionBaseSchema>

export const SectionRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The text to be displayed as the section name. This cannot be an empty string.',
      ),
      v.metadata({ examples: ['Next Actions'] }),
    ),
    insert_before: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
        ),
        v.metadata({ examples: ['86420'] }),
      ),
    ),
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
        ),
        v.metadata({ examples: ['987654'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'SectionRequest' }),
)

export type SectionRequest = v.InferOutput<typeof SectionRequestSchema>

export const SectionResponseSchema = v.pipe(
  v.intersect([
    SectionCompactSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        project: ProjectCompactSchema,
        projects: v.pipe(
          v.array(ProjectCompactSchema),
          v.description('*Deprecated - please use project instead*'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'SectionResponse' }),
)

export type SectionResponse = v.InferOutput<typeof SectionResponseSchema>

export const SectionTaskInsertRequestSchema = v.pipe(
  v.object({
    task: v.pipe(
      v.string(),
      v.description('The task to add to this section.'),
      v.metadata({ examples: ['123456'] }),
    ),
    insert_before: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
        ),
        v.metadata({ examples: ['86420'] }),
      ),
    ),
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
        ),
        v.metadata({ examples: ['987654'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'SectionTaskInsertRequest' }),
)

export type SectionTaskInsertRequest = v.InferOutput<typeof SectionTaskInsertRequestSchema>

export const StatusUpdateBaseSchema = v.pipe(
  v.intersect([
    StatusUpdateCompactSchema,
    v.object({
      text: v.pipe(
        v.string(),
        v.description('The text content of the status update.'),
        v.metadata({ examples: ['The project is moving forward according to plan...'] }),
      ),
      html_text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
          ),
          v.metadata({
            examples: [
              '<body>The project <strong>is</strong> moving forward according to plan...</body>',
            ],
          }),
        ),
      ),
      status_type: v.pipe(
        v.picklist([
          'on_track',
          'at_risk',
          'off_track',
          'on_hold',
          'complete',
          'achieved',
          'partial',
          'missed',
          'dropped',
        ]),
        v.description(
          'The type associated with the status update. This represents the current state of the object this object is on.\n\nThe valid values for `status_type` depend on the parent of the status update:\n- Projects: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Portfolios: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Goals: `on_track`, `at_risk`, `off_track`, `achieved`, `partial`, `missed`, `dropped`.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'StatusUpdateBase' }),
)

export type StatusUpdateBase = v.InferOutput<typeof StatusUpdateBaseSchema>

export const StatusUpdateRequestSchema = v.pipe(
  v.intersect([
    StatusUpdateBaseSchema,
    v.object({
      parent: v.pipe(
        v.string(),
        v.description(
          'The id of parent to send this status update to. This can be a project, goal or portfolio.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'StatusUpdateRequest' }),
)

export type StatusUpdateRequest = v.InferOutput<typeof StatusUpdateRequestSchema>

export const ReactionSummaryItemCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emoji_base: v.pipe(
          v.string(),
          v.description('The emoji base character used in the reaction.'),
          v.metadata({ examples: ['👎'] }),
        ),
        variant: v.pipe(
          v.string(),
          v.description('The full emoji string used in the reaction.'),
          v.metadata({ examples: ['👎🏼'] }),
        ),
        count: v.pipe(
          v.number(),
          v.description('The number of reactions with the emoji variant on the object.'),
          v.metadata({ examples: [1] }),
        ),
        reacted: v.pipe(
          v.boolean(),
          v.description(
            'Whether the current user has reacted with the emoji variant on the object.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description('A summary of an emoji reaction on an object.'),
  ),
  v.metadata({ ref: 'ReactionSummaryItemCompact' }),
)

export type ReactionSummaryItemCompact = v.InferOutput<typeof ReactionSummaryItemCompactSchema>

export const StatusUpdateResponseSchema = v.pipe(
  v.intersect([
    StatusUpdateBaseSchema,
    v.partial(
      v.object({
        author: UserCompactSchema,
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        created_by: UserCompactSchema,
        hearted: v.pipe(
          v.boolean(),
          v.description(
            '*Deprecated - please use liked instead* True if the status is hearted by the authorized user, false if not.',
          ),
          v.metadata({ examples: [true], readOnly: true }),
        ),
        hearts: v.pipe(
          v.array(LikeSchema),
          v.description(
            '*Deprecated - please use likes instead* Array of likes for users who have hearted this status.',
          ),
          v.metadata({ readOnly: true }),
        ),
        liked: v.pipe(
          v.boolean(),
          v.description('True if the status is liked by the authorized user, false if not.'),
          v.metadata({ examples: [true] }),
        ),
        likes: v.pipe(
          v.array(LikeSchema),
          v.description('Array of likes for users who have liked this status.'),
          v.metadata({ readOnly: true }),
        ),
        reaction_summary: v.pipe(
          v.array(ReactionSummaryItemCompactSchema),
          v.description('Summary of emoji reactions on this status.'),
          v.metadata({ readOnly: true }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the status.*',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        num_hearts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Deprecated - please use likes instead* The number of users who have hearted this status.',
          ),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        num_likes: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of users who have liked this status.'),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        parent: v.intersect([
          ProjectCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              'The parent of the status update. This can be a project, goal or portfolio, and indicates that this status was sent on that object.',
            ),
          ),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'StatusUpdateResponse' }),
)

export type StatusUpdateResponse = v.InferOutput<typeof StatusUpdateResponseSchema>

export const StoryBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['story'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['comment_added'], readOnly: true }),
        ),
        text: v.pipe(
          v.string(),
          v.description('The plain text of the comment to add. Cannot be used with html_text.'),
          v.metadata({ examples: ['This is a comment.'] }),
        ),
        html_text: v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/inputoutput-options). HTML formatted text for a comment. This will not include the name of the creator. See [rich text](/docs/rich-text).',
          ),
          v.metadata({ examples: ['<body>This is a comment.</body>'] }),
        ),
        is_pinned: v.pipe(
          v.boolean(),
          v.description('*Conditional*. Whether the story should be pinned on the resource.'),
          v.metadata({ examples: [false] }),
        ),
        sticker_name: v.pipe(
          v.picklist([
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
          ]),
          v.description('The name of the sticker in this story. `null` if there is no sticker.'),
          v.metadata({ examples: ['dancing_unicorn'] }),
        ),
      }),
    ),
    v.description('A story represents an activity associated with an object in the Asana system.'),
  ),
  v.metadata({ ref: 'StoryBase' }),
)

export type StoryBase = v.InferOutput<typeof StoryBaseSchema>

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = v.InferOutput<typeof StoryRequestSchema>

export const TaskStoryCreateRequestSchema = v.pipe(
  v.intersect([
    StoryBaseSchema,
    v.partial(
      v.object({
        parent_comment: v.pipe(
          v.string(),
          v.description(
            'The GID of the top-level comment envelope to reply to, exposed as `comment_gid` on story reads. This is not the story `gid`. Retrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid`. The parent must belong to the task in the request URL and must not itself be a reply. Works with either `text` or `html_text`. Omit this input to create a top-level comment.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TaskStoryCreateRequest' }),
)

export type TaskStoryCreateRequest = v.InferOutput<typeof TaskStoryCreateRequestSchema>

export const StoryResponseDatesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        start_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
          ),
          v.metadata({ examples: ['2019-09-14'] }),
        ),
        due_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
          ),
          v.metadata({ examples: ['2019-09-15T02:06:58.158Z'] }),
        ),
        due_on: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
          ),
          v.metadata({ examples: ['2019-09-15'] }),
        ),
      }),
    ),
    v.description('*Conditional*'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'StoryResponseDates' }),
)

export type StoryResponseDates = v.InferOutput<typeof StoryResponseDatesSchema>

export const TagCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['tag'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
          ),
          v.metadata({ examples: ['Stuff to buy'] }),
        ),
      }),
    ),
    v.description(
      'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
    ),
  ),
  v.metadata({ ref: 'TagCompact' }),
)

export type TagCompact = v.InferOutput<typeof TagCompactSchema>

export const StoryResponseSchema = v.pipe(
  v.intersect([
    StoryBaseSchema,
    v.partial(
      v.object({
        comment_gid: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
          ),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        anchor_gid: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
          ),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        created_by: UserCompactSchema,
        type: v.pipe(
          v.picklist(['comment', 'system']),
          v.metadata({ examples: ['comment'], readOnly: true }),
        ),
        is_editable: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. Whether the text of the story can be edited after creation.',
          ),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        is_edited: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. Whether the text of the story has been edited after creation.',
          ),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        hearted: v.pipe(
          v.boolean(),
          v.description(
            '*Deprecated - please use likes instead*\n*Conditional*. True if the story is hearted by the authorized user, false if not.',
          ),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        hearts: v.pipe(
          v.array(LikeSchema),
          v.description(
            '*Deprecated - please use likes instead*\n\n*Conditional*. Array of likes for users who have hearted this story.',
          ),
          v.metadata({ readOnly: true }),
        ),
        num_hearts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
          ),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        liked: v.pipe(
          v.boolean(),
          v.description(
            '*Conditional*. True if the story is liked by the authorized user, false if not.',
          ),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        likes: v.pipe(
          v.array(LikeSchema),
          v.description('*Conditional*. Array of likes for users who have liked this story.'),
          v.metadata({ readOnly: true }),
        ),
        num_likes: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('*Conditional*. The number of users who have liked this story.'),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        reaction_summary: v.pipe(
          v.array(ReactionSummaryItemCompactSchema),
          v.description('Summary of emoji reactions on this story.'),
          v.metadata({ readOnly: true }),
        ),
        previews: v.pipe(
          v.array(PreviewSchema),
          v.description(
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>attachments:read</code></p>\n\n*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
          ),
          v.metadata({ readOnly: true }),
        ),
        old_name: v.pipe(
          v.string(),
          v.description('*Conditional* The previous name of the task before a name change.'),
          v.metadata({ examples: ['This was the old name'] }),
        ),
        new_name: v.pipe(
          v.nullable(v.string()),
          v.description('*Conditional* The updated name of the task after a name change.'),
          v.metadata({ examples: ['This is the new name'], readOnly: true }),
        ),
        old_dates: StoryResponseDatesSchema,
        new_dates: StoryResponseDatesSchema,
        old_resource_subtype: v.pipe(
          v.string(),
          v.description('*Conditional*'),
          v.metadata({ examples: ['default_task'], readOnly: true }),
        ),
        new_resource_subtype: v.pipe(
          v.string(),
          v.description('*Conditional*'),
          v.metadata({ examples: ['milestone'], readOnly: true }),
        ),
        story: v.pipe(
          StoryCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        assignee: v.pipe(
          UserCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        follower: v.pipe(
          UserCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        old_section: v.pipe(
          SectionCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        new_section: v.pipe(
          SectionCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        task: v.pipe(
          TaskCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        project: v.pipe(
          ProjectCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        tag: v.pipe(
          TagCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        custom_field: v.pipe(
          CustomFieldCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        old_text_value: v.pipe(
          v.string(),
          v.description(
            '*Conditional* The previous value of a text-type field before it was updated.',
          ),
          v.metadata({ examples: ['This was the old text'], readOnly: true }),
        ),
        new_text_value: v.pipe(
          v.string(),
          v.description('*Conditional* The new value of a text-type field after it was updated.'),
          v.metadata({ examples: ['This is the new text'], readOnly: true }),
        ),
        old_number_value: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            '*Conditional* The previous value of a number-type custom field before the update.',
          ),
          v.metadata({ examples: [1], readOnly: true }),
        ),
        new_number_value: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Conditional* The new value of a number-type custom field after the update.',
          ),
          v.metadata({ examples: [2], readOnly: true }),
        ),
        old_enum_value: v.pipe(
          EnumOptionSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        new_enum_value: v.pipe(
          EnumOptionSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        old_date_value: v.pipe(
          v.intersect([
            StoryResponseDatesSchema,
            v.pipe(
              v.any(),
              v.description('*Conditional*. The old value of a date custom field story.'),
            ),
          ]),
          v.metadata({ readOnly: true }),
        ),
        new_date_value: v.pipe(
          v.intersect([
            StoryResponseDatesSchema,
            v.pipe(
              v.any(),
              v.description('*Conditional* The new value of a date custom field story.'),
            ),
          ]),
          v.metadata({ readOnly: true }),
        ),
        old_people_value: v.pipe(
          v.array(UserCompactSchema),
          v.description('*Conditional*. The old value of a people custom field story.'),
          v.metadata({ readOnly: true }),
        ),
        new_people_value: v.pipe(
          v.array(UserCompactSchema),
          v.description('*Conditional*. The new value of a people custom field story.'),
          v.metadata({ readOnly: true }),
        ),
        old_multi_enum_values: v.pipe(
          v.array(EnumOptionSchema),
          v.description('*Conditional*. The old value of a multi-enum custom field story.'),
          v.metadata({ readOnly: true }),
        ),
        new_multi_enum_values: v.pipe(
          v.array(EnumOptionSchema),
          v.description('*Conditional*. The new value of a multi-enum custom field story.'),
          v.metadata({ readOnly: true }),
        ),
        new_approval_status: v.pipe(
          v.string(),
          v.description('*Conditional*. The new value of approval status.'),
          v.metadata({ examples: ['approved'], readOnly: true }),
        ),
        old_approval_status: v.pipe(
          v.string(),
          v.description('*Conditional*. The old value of approval status.'),
          v.metadata({ examples: ['pending'], readOnly: true }),
        ),
        duplicate_of: v.pipe(
          TaskCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        duplicated_from: v.pipe(
          TaskCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        dependency: v.pipe(
          TaskCompactSchema,
          v.description('*Conditional*'),
          v.metadata({ readOnly: true }),
        ),
        source: v.pipe(
          v.picklist(['web', 'email', 'mobile', 'api', 'unknown']),
          v.description('The component of the Asana product the user used to trigger the story.'),
          v.metadata({ examples: ['web'], readOnly: true }),
        ),
        target: v.intersect([
          TaskCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              'The object this story is associated with. Currently may only be a task.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'StoryResponse' }),
)

export type StoryResponse = v.InferOutput<typeof StoryResponseSchema>

export const RecordItemBaseSchema = RecordItemCompactSchema

export type RecordItemBase = v.InferOutput<typeof RecordItemBaseSchema>

export const RecordItemRequestSchema = v.pipe(
  v.intersect([
    RecordItemCompactSchema,
    v.pipe(
      v.looseObject({
        table: v.pipe(
          v.string(),
          v.description('The table in which this record will be created.'),
          v.metadata({ examples: ['1337'] }),
        ),
        custom_fields: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description(
                  '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
                ),
              ),
            ),
            v.description(
              "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
            ),
            v.metadata({ examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }] }),
          ),
        ),
        unique_fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional client-provided identifier used to deduplicate record creation within a table. If a record already exists in the table with the same `unique_fingerprint`, the request fails with a `409 Conflict` error rather than creating a duplicate.',
            ),
            v.metadata({ examples: ['sfdc-opportunity-0061'] }),
          ),
        ),
        default_access_level: v.optional(
          v.pipe(
            v.picklist(['admin', 'editor', 'commenter', 'viewer']),
            v.description(
              "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
            ),
            v.metadata({ examples: ['viewer'] }),
          ),
        ),
      }),
      v.check((input) => ['name'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'RecordItemRequest' }),
)

export type RecordItemRequest = v.InferOutput<typeof RecordItemRequestSchema>

export const RecordItemUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the record.'),
        v.metadata({ examples: ['Q3 renewal'] }),
      ),
      default_access_level: v.pipe(
        v.picklist(['admin', 'editor', 'commenter', 'viewer']),
        v.description(
          "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
        ),
        v.metadata({ examples: ['viewer'] }),
      ),
      custom_fields: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
            ),
          ),
        ),
        v.description(
          "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RecordItemUpdateRequest' }),
)

export type RecordItemUpdateRequest = v.InferOutput<typeof RecordItemUpdateRequestSchema>

export const RecordItemResponseSchema = v.pipe(
  v.intersect([
    RecordItemCompactSchema,
    v.partial(
      v.object({
        table: v.intersect([
          TableCompactSchema,
          v.pipe(
            v.nullable(v.any()),
            v.description(
              "The table that this record belongs to. Omitted if you don't have access to the table, or null if the record has no associated table.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The workspace this record belongs to.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        custom_fields: v.pipe(
          v.array(CustomFieldResponseSchema),
          v.description('Array of custom field values applied to the record.'),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this record was last modified.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        deleted_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The time at which this resource was deleted, or null if it has not been deleted.',
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: UserCompactSchema,
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the object within Asana.'),
          v.metadata({ examples: ['https://app.asana.com/0/resource/123'], readOnly: true }),
        ),
        comment_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of comments on the record.'),
          v.metadata({ examples: [3], readOnly: true }),
        ),
        is_in_archived_table: v.pipe(
          v.boolean(),
          v.description("True if the record's table is archived, false if not."),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        default_access_level: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description(
            "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
          ),
          v.metadata({ examples: ['viewer'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'RecordItemResponse' }),
)

export type RecordItemResponse = v.InferOutput<typeof RecordItemResponseSchema>

export const TableBaseSchema = TableCompactSchema

export type TableBase = v.InferOutput<typeof TableBaseSchema>

export const TableRequestSchema = v.pipe(
  v.intersect([
    TableCompactSchema,
    v.pipe(
      v.looseObject({
        workspace: v.pipe(
          v.string(),
          v.description(
            '*Create-only*. The workspace or organization in which this table will be created. Once created, tables cannot be moved to a different workspace.',
          ),
          v.metadata({ examples: ['1331'] }),
        ),
      }),
      v.check((input) => ['name'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'TableRequest' }),
)

export type TableRequest = v.InferOutput<typeof TableRequestSchema>

export const TableUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the table.'),
        v.metadata({ examples: ['Vendor contracts'] }),
      ),
      default_access_level: v.pipe(
        v.picklist(['admin', 'editor', 'commenter', 'viewer']),
        v.description(
          'The default access level for users who join or are added as members of the table.',
        ),
        v.metadata({ examples: ['viewer'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TableUpdateRequest' }),
)

export type TableUpdateRequest = v.InferOutput<typeof TableUpdateRequestSchema>

export const CustomFieldTableSettingCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['custom_field_setting'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A *custom field table setting* represents the many-to-many join of a custom field and a table, storing information relevant to that particular pairing.',
    ),
  ),
  v.metadata({ ref: 'CustomFieldTableSettingCompact' }),
)

export type CustomFieldTableSettingCompact = v.InferOutput<
  typeof CustomFieldTableSettingCompactSchema
>

export const CustomFieldTableSettingBaseSchema = CustomFieldTableSettingCompactSchema

export type CustomFieldTableSettingBase = v.InferOutput<typeof CustomFieldTableSettingBaseSchema>

export const CustomFieldTableSettingResponseSchema = v.pipe(
  v.intersect([
    CustomFieldTableSettingCompactSchema,
    v.partial(
      v.object({
        custom_field: v.intersect([
          CustomFieldCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The custom field that is applied to the table.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        is_important: v.pipe(
          v.boolean(),
          v.description(
            '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a table.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CustomFieldTableSettingResponse' }),
)

export type CustomFieldTableSettingResponse = v.InferOutput<
  typeof CustomFieldTableSettingResponseSchema
>

export const TableResponseSchema = v.pipe(
  v.intersect([
    TableCompactSchema,
    v.partial(
      v.object({
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this table was last modified.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Create-only*. The workspace or organization this table is associated with. Once created, tables cannot be moved to a different workspace. This attribute can only be specified at creation time.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        custom_field_settings: v.pipe(
          v.array(CustomFieldTableSettingResponseSchema),
          v.description(
            'Array of custom field definitions that are enabled for the table. These represent which custom fields are available to records in the table, but do not include any values.',
          ),
          v.metadata({ readOnly: true }),
        ),
        default_access_level: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description(
            'The default access level for users who join or are added as members of the table.',
          ),
          v.metadata({ examples: ['viewer'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TableResponse' }),
)

export type TableResponse = v.InferOutput<typeof TableResponseSchema>

export const TagBaseSchema = v.pipe(
  v.intersect([
    TagCompactSchema,
    v.partial(
      v.object({
        color: v.pipe(
          v.nullable(
            v.picklist([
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
            ]),
          ),
          v.description('Color of the tag.'),
          v.metadata({ examples: ['light-green'] }),
        ),
        notes: v.pipe(
          v.string(),
          v.description(
            'Free-form textual information associated with the tag (i.e. its description).',
          ),
          v.metadata({ examples: ['Mittens really likes the stuff from Humboldt.'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TagBase' }),
)

export type TagBase = v.InferOutput<typeof TagBaseSchema>

export const TagCreateTagForWorkspaceRequestSchema = v.pipe(
  v.intersect([
    TagBaseSchema,
    v.partial(
      v.object({
        followers: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
          ),
          v.metadata({ examples: [['12345', '42563']] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TagCreateTagForWorkspaceRequest' }),
)

export type TagCreateTagForWorkspaceRequest = v.InferOutput<
  typeof TagCreateTagForWorkspaceRequestSchema
>

export const TagBaseRequestSchema = TagBaseSchema

export type TagBaseRequest = v.InferOutput<typeof TagBaseRequestSchema>

export const TagCreateRequestSchema = v.pipe(
  v.intersect([
    TagBaseSchema,
    v.partial(
      v.object({
        followers: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
          ),
          v.metadata({ examples: [['12345', '42563']] }),
        ),
        workspace: v.pipe(
          v.string(),
          v.description('Gid of an object.'),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TagCreateRequest' }),
)

export type TagCreateRequest = v.InferOutput<typeof TagCreateRequestSchema>

export const TagUpdateRequestSchema = TagBaseSchema

export type TagUpdateRequest = v.InferOutput<typeof TagUpdateRequestSchema>

export const TagResponseSchema = v.pipe(
  v.intersect([
    TagBaseSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        followers: v.pipe(
          v.array(UserCompactSchema),
          v.description('Array of users following this tag.'),
          v.metadata({ readOnly: true }),
        ),
        workspace: WorkspaceCompactSchema,
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the object within Asana.'),
          v.metadata({
            examples: ['https://app.asana.com/0/resource/123456789/list'],
            readOnly: true,
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TagResponse' }),
)

export type TagResponse = v.InferOutput<typeof TagResponseSchema>

export const TaskAddFollowersRequestSchema = v.pipe(
  v.object({
    followers: v.pipe(
      v.array(v.string()),
      v.description(
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      ),
      v.metadata({ examples: [['13579', '321654']] }),
    ),
  }),
  v.metadata({ ref: 'TaskAddFollowersRequest' }),
)

export type TaskAddFollowersRequest = v.InferOutput<typeof TaskAddFollowersRequestSchema>

export const TaskAddProjectRequestSchema = v.pipe(
  v.object({
    project: v.pipe(
      v.string(),
      v.description('The project to add the task to.'),
      v.metadata({ examples: ['13579'] }),
    ),
    insert_after: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A task in the project to insert the task after, or `null` to insert at the beginning of the list. When used with `section`, `null` will insert at the beginning of the specified section, otherwise the task must be in the specified section.',
        ),
        v.metadata({ examples: ['124816'] }),
      ),
    ),
    insert_before: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A task in the project to insert the task before, or `null` to insert at the end of the list. When used with `section`, `null` will insert at the end of the specified section, otherwise the task must be in the specified section.',
        ),
        v.metadata({ examples: ['432134'] }),
      ),
    ),
    section: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A section in the project to insert the task into. The task will be inserted at the bottom of the section unless combined with `insert_before: null` (end of section) or `insert_after: null` (beginning of section). Can also be combined with non-null `insert_before` or `insert_after` to position relative to a task within the section.',
        ),
        v.metadata({ examples: ['987654'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'TaskAddProjectRequest' }),
)

export type TaskAddProjectRequest = v.InferOutput<typeof TaskAddProjectRequestSchema>

export const TaskAddTagRequestSchema = v.pipe(
  v.object({
    tag: v.pipe(
      v.string(),
      v.description("The tag's gid to add to the task."),
      v.metadata({ examples: ['13579'] }),
    ),
  }),
  v.metadata({ ref: 'TaskAddTagRequest' }),
)

export type TaskAddTagRequest = v.InferOutput<typeof TaskAddTagRequestSchema>

export const TaskBaseSchema = v.pipe(
  v.intersect([
    TaskCompactSchema,
    v.partial(
      v.object({
        approval_status: v.pipe(
          v.picklist(['pending', 'approved', 'rejected', 'changes_requested']),
          v.description(
            '*Conditional* Reflects the approval status of this task. This field is kept in sync with `completed`, meaning `pending` translates to false while `approved`, `rejected`, and `changes_requested` translate to true. If you set completed to true, this field will be set to `approved`.',
          ),
          v.metadata({ examples: ['pending'] }),
        ),
        assignee_status: v.pipe(
          v.picklist(['today', 'upcoming', 'later', 'new', 'inbox']),
          v.description(
            '*Deprecated* Scheduling status of this task for the user it is assigned to. This field can only be set if the assignee is non-null. Setting this field to "inbox" or "upcoming" inserts it at the top of the section, while the other options will insert at the bottom.',
          ),
          v.metadata({ examples: ['upcoming'] }),
        ),
        assigned_by: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'The user who assigned the task. This field is only returned when requesting it via opt_fields, and will be null if the task has no specific assigner (e.g., tasks created without an explicit assigner).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        completed: v.pipe(
          v.boolean(),
          v.description('True if the task is currently marked complete, false if not.'),
          v.metadata({ examples: [false] }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The time at which this task was completed, or null if the task is incomplete.',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        completed_by: v.intersect([
          UserCompactSchema,
          v.pipe(v.nullable(v.any()), v.metadata({ readOnly: true })),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        dependencies: v.pipe(
          v.array(AsanaResourceSchema),
          v.description(
            '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
          ),
          v.metadata({ readOnly: true }),
        ),
        dependents: v.pipe(
          v.array(AsanaResourceSchema),
          v.description(
            '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
          ),
          v.metadata({ readOnly: true }),
        ),
        due_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
          ),
          v.metadata({ examples: ['2019-09-15T02:06:58.147Z'] }),
        ),
        due_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The localized date on which this task is due, or null if the task has no due date. This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`.',
          ),
          v.metadata({ examples: ['2019-09-15'] }),
        ),
        external: v.pipe(
          v.partial(
            v.object({
              gid: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
              data: v.pipe(v.string(), v.metadata({ examples: ['A blob of information.'] })),
            }),
          ),
          v.description(
            '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In](/docs/inputoutput-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
          ),
          v.metadata({ examples: [{ gid: 'my_gid', data: 'A blob of information' }] }),
        ),
        html_notes: v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/inputoutput-options). The notes of the text with formatting as HTML. See [rich text](/docs/rich-text).',
          ),
          v.metadata({
            examples: ['<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>'],
          }),
        ),
        hearted: v.pipe(
          v.boolean(),
          v.description(
            '*Deprecated - please use liked instead* True if the task is hearted by the authorized user, false if not.',
          ),
          v.metadata({ examples: [true], readOnly: true }),
        ),
        hearts: v.pipe(
          v.array(LikeSchema),
          v.description(
            '*Deprecated - please use likes instead* Array of likes for users who have hearted this task.',
          ),
          v.metadata({ readOnly: true }),
        ),
        has_subtasks_date_mismatch: v.pipe(
          v.boolean(),
          v.description(
            "[Opt In](/docs/inputoutput-options). True when one or more descendant subtasks have dates outside the task's own date range. This field reflects the latest computed rollup state and returns false when no rollup has been computed.",
          ),
          v.metadata({ examples: [true], readOnly: true }),
        ),
        is_rendered_as_separator: v.pipe(
          v.boolean(),
          v.description(
            '[Opt In](/docs/inputoutput-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/reference/sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`. This parameter only applies to regular tasks with `resource_subtype` of `default_task`. Tasks with `resource_subtype` of `milestone`, `approval`, or custom task types will not have this property and cannot be rendered as separators.',
          ),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        liked: v.pipe(
          v.boolean(),
          v.description('True if the task is liked by the authorized user, false if not.'),
          v.metadata({ examples: [true] }),
        ),
        likes: v.pipe(
          v.array(LikeSchema),
          v.description('Array of likes for users who have liked this task.'),
          v.metadata({ readOnly: true }),
        ),
        memberships: v.pipe(
          v.array(TaskMembershipSchema),
          v.description(
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\n*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
          ),
          v.metadata({ readOnly: true }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time at which this task was last modified.\n\nThe following conditions will change `modified_at`:\n\n- story is created on a task\n- story is trashed on a task\n- attachment is trashed on a task\n- task is assigned or unassigned\n- custom field value is changed\n- the task itself is trashed\n- Or if any of the following fields are updated:\n  - completed\n  - name\n  - due_date\n  - description\n  - attachments\n  - items\n  - schedule_status\n\nThe following conditions will _not_ change `modified_at`:\n\n- moving to a new container (project, portfolio, etc)\n- comments being added to the task (but the stories they generate\n  _will_ affect `modified_at`)',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the task. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
          ),
          v.metadata({ examples: ['Buy catnip'] }),
        ),
        notes: v.pipe(
          v.string(),
          v.description(
            'Free-form textual information associated with the task (i.e. its description).',
          ),
          v.metadata({ examples: ['Mittens really likes the stuff from Humboldt.'] }),
        ),
        num_hearts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Deprecated - please use likes instead* The number of users who have hearted this task.',
          ),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        num_likes: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of users who have liked this task.'),
          v.metadata({ examples: [5], readOnly: true }),
        ),
        num_subtasks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '[Opt In](/docs/inputoutput-options). The number of subtasks on this task.\n',
          ),
          v.metadata({ examples: [3], readOnly: true }),
        ),
        start_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Date and time on which work begins for the task, or null if the task has no start time. This takes an ISO 8601 date string in UTC and should not be used together with `start_on`.\n*Note: `due_at` must be present in the request when setting or unsetting the `start_at` parameter.*',
          ),
          v.metadata({ examples: ['2019-09-14T02:06:58.147Z'] }),
        ),
        start_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'The day on which work begins for the task , or null if the task has no start date. This takes a date with `YYYY-MM-DD` format and should not be used together with `start_at`.\n*Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter.*',
          ),
          v.metadata({ examples: ['2019-09-14'] }),
        ),
        actual_time_minutes: v.pipe(
          v.nullable(v.number()),
          v.description(
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_entries:read</code></p>\n\nThis value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
          ),
          v.metadata({ examples: [200], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TaskBase' }),
)

export type TaskBase = v.InferOutput<typeof TaskBaseSchema>

export const TaskTemplateCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['task_template'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the task template.'),
          v.metadata({ examples: ['Packing list'] }),
        ),
      }),
    ),
    v.description(
      'A *task template* is an object that allows new tasks to be created with a predefined setup.',
    ),
  ),
  v.metadata({ ref: 'TaskTemplateCompact' }),
)

export type TaskTemplateCompact = v.InferOutput<typeof TaskTemplateCompactSchema>

export const TaskTemplateBaseSchema = TaskTemplateCompactSchema

export type TaskTemplateBase = v.InferOutput<typeof TaskTemplateBaseSchema>

export const TaskTemplateRecipeCompactSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the task that will be created from this template.'),
        v.metadata({ examples: ['Bug Report'] }),
      ),
      task_resource_subtype: v.pipe(
        v.picklist(['default_task', 'milestone_task', 'approval_task']),
        v.description('The subtype of the task that will be created from this template.'),
        v.metadata({ examples: ['default_task'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TaskTemplateRecipeCompact' }),
)

export type TaskTemplateRecipeCompact = v.InferOutput<typeof TaskTemplateRecipeCompactSchema>

export const TaskTemplateRecipeSchema = v.pipe(
  v.intersect([
    TaskTemplateRecipeCompactSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Description of the task that will be created from this template.'),
          v.metadata({ examples: ['Please describe the bug you found and how to reproduce it.'] }),
        ),
        html_description: v.pipe(
          v.string(),
          v.description(
            'HTML description of the task that will be created from this template. See [rich text](/docs/rich-text#reading-rich-text).',
          ),
          v.metadata({ examples: ['Please describe the bug you found and how to reproduce it.'] }),
        ),
        memberships: v.pipe(
          v.array(ProjectCompactSchema),
          v.description(
            'Array of projects that the task created from this template will be added to',
          ),
        ),
        relative_start_on: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The number of days after the task has been instantiated on which that the task will start',
          ),
          v.metadata({ examples: [1] }),
        ),
        relative_due_on: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The number of days after the task has been instantiated on which that the task will be due',
          ),
          v.metadata({ examples: [2] }),
        ),
        due_time: v.pipe(
          v.nullable(v.string()),
          v.description('The time of day that the task will be due'),
          v.metadata({ examples: ['13:15:00.000Z'] }),
        ),
        dependencies: v.pipe(
          v.array(TaskTemplateRecipeCompactSchema),
          v.description(
            'Array of task templates that the task created from this template will depend on',
          ),
        ),
        dependents: v.pipe(
          v.array(TaskTemplateRecipeCompactSchema),
          v.description(
            'Array of task templates that will depend on the task created from this template',
          ),
        ),
        followers: v.pipe(
          v.array(UserCompactSchema),
          v.description(
            'Array of users that will be added as followers to the task created from this template',
          ),
        ),
        attachments: v.pipe(
          v.array(AttachmentCompactSchema),
          v.description(
            'Array of attachments that will be added to the task created from this template',
          ),
        ),
        subtasks: v.pipe(
          v.array(TaskTemplateRecipeCompactSchema),
          v.description(
            'Array of subtasks that will be added to the task created from this template',
          ),
        ),
        custom_fields: v.pipe(
          v.array(CustomFieldCompactSchema),
          v.description(
            'Array of custom fields that will be added to the task created from this template',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TaskTemplateRecipe' }),
)

export type TaskTemplateRecipe = v.InferOutput<typeof TaskTemplateRecipeSchema>

export const TaskTemplateResponseSchema = v.pipe(
  v.intersect([
    TaskTemplateBaseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the task template.'),
          v.metadata({ examples: ['Bug Report Template'] }),
        ),
        project: v.pipe(
          v.nullable(ProjectCompactSchema),
          v.description('The project that this task template belongs to.'),
        ),
        template: v.pipe(
          TaskTemplateRecipeSchema,
          v.description('The configuration for the task that will be created from this template.'),
        ),
        created_by: v.pipe(
          UserCompactSchema,
          v.description('The user who created this task template.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this task template was created.'),
          v.metadata({ examples: ['2019-01-01T00:00:00.000Z'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TaskTemplateResponse' }),
)

export type TaskTemplateResponse = v.InferOutput<typeof TaskTemplateResponseSchema>

export const TaskCountResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        num_tasks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of tasks in a project.'),
          v.metadata({ examples: [200] }),
        ),
        num_incomplete_tasks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of incomplete tasks in a project.'),
          v.metadata({ examples: [50] }),
        ),
        num_completed_tasks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of completed tasks in a project.'),
          v.metadata({ examples: [150] }),
        ),
        num_milestones: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of milestones in a project.'),
          v.metadata({ examples: [10] }),
        ),
        num_incomplete_milestones: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of incomplete milestones in a project.'),
          v.metadata({ examples: [7] }),
        ),
        num_completed_milestones: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of completed milestones in a project.'),
          v.metadata({ examples: [3] }),
        ),
      }),
    ),
    v.description('A response object returned from the task count endpoint.'),
  ),
  v.metadata({ ref: 'TaskCountResponse' }),
)

export type TaskCountResponse = v.InferOutput<typeof TaskCountResponseSchema>

export const TaskDuplicateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the new task.'),
        v.metadata({ examples: ['New Task Name'] }),
      ),
      include: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /([notes|assignee|subtasks|attachments|tags|followers|projects|dates|dependencies|parent])(,\1)*/,
          ),
        ),
        v.description(
          'A comma-separated list of fields that will be duplicated to the new task.\n##### Fields\n- assignee\n- attachments\n- dates\n- dependencies\n- followers\n- notes\n- parent\n- projects\n- subtasks\n- tags',
        ),
        v.metadata({
          examples: [
            [
              'notes,assignee,subtasks,attachments,tags,followers,projects,dates,dependencies,parent',
            ],
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'TaskDuplicateRequest' }),
)

export type TaskDuplicateRequest = v.InferOutput<typeof TaskDuplicateRequestSchema>

export const TaskRemoveFollowersRequestSchema = v.pipe(
  v.object({
    followers: v.pipe(
      v.array(v.string()),
      v.description(
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      ),
      v.metadata({ examples: [['13579', '321654']] }),
    ),
  }),
  v.metadata({ ref: 'TaskRemoveFollowersRequest' }),
)

export type TaskRemoveFollowersRequest = v.InferOutput<typeof TaskRemoveFollowersRequestSchema>

export const TaskRemoveProjectRequestSchema = v.pipe(
  v.object({
    project: v.pipe(
      v.string(),
      v.description('The project to remove the task from.'),
      v.metadata({ examples: ['13579'] }),
    ),
  }),
  v.metadata({ ref: 'TaskRemoveProjectRequest' }),
)

export type TaskRemoveProjectRequest = v.InferOutput<typeof TaskRemoveProjectRequestSchema>

export const TaskRemoveTagRequestSchema = v.pipe(
  v.object({
    tag: v.pipe(
      v.string(),
      v.description("The tag's gid to remove from the task."),
      v.metadata({ examples: ['13579'] }),
    ),
  }),
  v.metadata({ ref: 'TaskRemoveTagRequest' }),
)

export type TaskRemoveTagRequest = v.InferOutput<typeof TaskRemoveTagRequestSchema>

export const TaskTemplateInstantiateTaskRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the new task. If not provided, the name of the task template will be used.',
        ),
        v.metadata({ examples: ['New Task'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TaskTemplateInstantiateTaskRequest' }),
)

export type TaskTemplateInstantiateTaskRequest = v.InferOutput<
  typeof TaskTemplateInstantiateTaskRequestSchema
>

export const TaskRequestBaseSchema = v.pipe(
  v.intersect([
    TaskBaseSchema,
    v.partial(
      v.object({
        assignee: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          ),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
        assignee_section: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
        custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, object, or array (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          ),
          v.metadata({ examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }] }),
        ),
        custom_type: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional:* You can only set custom_type if task `resource_subtype` is `custom`. GID or globally-unique identifier of a task's custom type. The type must be valid for tasks, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
          ),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
        custom_type_status_option: v.pipe(
          v.nullable(v.string()),
          v.description(
            "*Conditional:* You can only set custom_type_status_option if task `resource_subtype` is `custom` GID or globally-unique identifier of a custom type's status option.",
          ),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
        html_custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          ),
          v.metadata({
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          }),
        ),
        parent: v.pipe(
          v.nullable(v.string()),
          v.description('Gid of a task.'),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TaskRequestBase' }),
)

export type TaskRequestBase = v.InferOutput<typeof TaskRequestBaseSchema>

export const TaskCreateRequestSchema = v.pipe(
  v.intersect([
    TaskRequestBaseSchema,
    v.partial(
      v.object({
        followers: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
              ),
            ),
          ),
          v.description(
            '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
          ),
          v.metadata({ examples: [['12345']] }),
        ),
        projects: v.pipe(
          v.array(v.pipe(v.string(), v.description('Gid of a project.'))),
          v.description(
            '*Create-Only* Array of project gids. In order to change projects on an existing task use `addProject` and `removeProject`.',
          ),
          v.metadata({ examples: [['12345']] }),
        ),
        tags: v.pipe(
          v.array(v.pipe(v.string(), v.description('Gid of a tag.'))),
          v.description(
            '*Create-Only* Array of tag gids. In order to change tags on an existing task use `addTag` and `removeTag`.',
          ),
          v.metadata({ examples: [['12345']] }),
        ),
        workspace: v.pipe(
          v.string(),
          v.description('Gid of a workspace.'),
          v.metadata({ examples: ['12345'], readOnly: false }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TaskCreateRequest' }),
)

export type TaskCreateRequest = v.InferOutput<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = TaskRequestBaseSchema

export type TaskUpdateRequest = v.InferOutput<typeof TaskUpdateRequestSchema>

export const TaskResponseSchema = v.pipe(
  v.intersect([
    TaskBaseSchema,
    v.partial(
      v.object({
        assignee: v.nullable(UserCompactSchema),
        assignee_section: v.intersect([
          SectionCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
            ),
          ),
        ]),
        custom_fields: v.pipe(
          v.array(CustomFieldResponseSchema),
          v.description(
            'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field_gid` endpoint. The array includes custom fields from projects the task belongs to directly and from projects inherited from its full ancestor chain.',
          ),
          v.metadata({ readOnly: true }),
        ),
        custom_type: v.nullable(CustomTypeCompactSchema),
        custom_type_status_option: v.nullable(CustomTypeStatusOptionCompactSchema),
        followers: v.pipe(
          v.array(UserCompactSchema),
          v.description('Array of users following this task.'),
          v.metadata({ readOnly: true }),
        ),
        parent: v.intersect([
          TaskCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'The parent of this task, or `null` if this is not a subtask. This property cannot be modified using a PUT request but you can change it with the `setParent` endpoint. You can create subtasks by using the subtasks endpoint.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        projects: v.pipe(
          v.array(ProjectCompactSchema),
          v.description(
            '*Create-only.* Array of projects this task is directly associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
          ),
          v.metadata({ readOnly: true }),
        ),
        effective_memberships: v.pipe(
          v.array(EffectiveTaskMembershipSchema),
          v.description(
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\nOpt-in, read-only. The union of direct and inherited memberships for this task. If the task is both directly associated with and inherits the same project, the direct membership takes precedence.',
          ),
          v.metadata({ readOnly: true }),
        ),
        tags: v.pipe(
          v.array(TagCompactSchema),
          v.description(
            'Array of tags associated with this task. In order to change tags on an existing task use `addTag` and `removeTag`.',
          ),
          v.metadata({ examples: [[{ gid: '59746', name: 'Grade A' }]], readOnly: true }),
        ),
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Create-only*. The workspace this task is associated with. Once created, task cannot be moved to a different workspace. This attribute can only be specified at creation time.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the object within Asana.'),
          v.metadata({
            examples: ['https://app.asana.com/1/12345/task/123456789'],
            readOnly: true,
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TaskResponse' }),
)

export type TaskResponse = v.InferOutput<typeof TaskResponseSchema>

export const TaskSetParentRequestSchema = v.pipe(
  v.object({
    parent: v.pipe(
      v.string(),
      v.description('The new parent of the task, or `null` for no parent.'),
      v.metadata({ examples: ['987654'] }),
    ),
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A subtask of the parent to insert the task after, or `null` to insert at the beginning of the list.',
        ),
        v.metadata({ examples: ['null'] }),
      ),
    ),
    insert_before: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A subtask of the parent to insert the task before, or `null` to insert at the end of the list.',
        ),
        v.metadata({ examples: ['124816'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'TaskSetParentRequest' }),
)

export type TaskSetParentRequest = v.InferOutput<typeof TaskSetParentRequestSchema>

export const TeamAddUserRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        user: v.pipe(
          v.string(),
          v.description(
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
    v.description(
      'A user identification object for specification with the addUser/removeUser endpoints.',
    ),
  ),
  v.metadata({ ref: 'TeamAddUserRequest' }),
)

export type TeamAddUserRequest = v.InferOutput<typeof TeamAddUserRequestSchema>

export const TeamBaseSchema = TeamCompactSchema

export type TeamBase = v.InferOutput<typeof TeamBaseSchema>

export const TeamMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['team_membership'], readOnly: true }),
        ),
        user: UserCompactSchema,
        team: TeamCompactSchema,
        is_guest: v.pipe(
          v.boolean(),
          v.description('Describes if the user is a guest in the team.'),
          v.metadata({ examples: [false] }),
        ),
        is_limited_access: v.pipe(
          v.boolean(),
          v.description('Describes if the user has limited access to the team.'),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        is_admin: v.pipe(
          v.boolean(),
          v.description('Describes if the user is a team admin.'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description("This object represents a user's connection to a team."),
  ),
  v.metadata({ ref: 'TeamMembershipCompact' }),
)

export type TeamMembershipCompact = v.InferOutput<typeof TeamMembershipCompactSchema>

export const TeamMembershipBaseSchema = TeamMembershipCompactSchema

export type TeamMembershipBase = v.InferOutput<typeof TeamMembershipBaseSchema>

export const TeamMembershipResponseSchema = TeamMembershipCompactSchema

export type TeamMembershipResponse = v.InferOutput<typeof TeamMembershipResponseSchema>

export const TeamRemoveUserRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        user: v.pipe(
          v.string(),
          v.description(
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
    v.description(
      'A user identification object for specification with the addUser/removeUser endpoints.',
    ),
  ),
  v.metadata({ ref: 'TeamRemoveUserRequest' }),
)

export type TeamRemoveUserRequest = v.InferOutput<typeof TeamRemoveUserRequestSchema>

export const TeamRequestSchema = v.pipe(
  v.intersect([
    TeamCompactSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('The description of the team.\n'),
          v.metadata({ examples: ['All developers should be members of this team.'] }),
        ),
        html_description: v.pipe(
          v.string(),
          v.description(
            'The description of the team with formatting as HTML. See [rich text](/docs/rich-text).\n',
          ),
          v.metadata({
            examples: ['<body><em>All</em> developers should be members of this team.</body>'],
          }),
        ),
        organization: v.pipe(
          v.string(),
          v.description(
            'The organization/workspace the team belongs to. This must be the same organization you are in and cannot be changed once set.\n',
          ),
          v.metadata({ examples: ['123456789'] }),
        ),
        visibility: v.pipe(
          v.picklist(['secret', 'request_to_join', 'public']),
          v.description('The visibility of the team to users in the same organization\n'),
        ),
        edit_team_name_or_description_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can edit team name and description\n'),
        ),
        edit_team_visibility_or_trash_team_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can edit team visibility and trash teams\n'),
        ),
        member_invite_management_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can accept or deny member invites for a given team\n'),
        ),
        guest_invite_management_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can accept or deny guest invites for a given team\n'),
        ),
        join_request_management_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description(
            "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
          ),
        ),
        team_member_removal_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can remove team members\n'),
        ),
        team_content_management_access_level: v.pipe(
          v.picklist(['no_restriction', 'only_team_admins']),
          v.description('Controls who can create and share content with the team\n'),
        ),
        endorsed: v.pipe(
          v.boolean(),
          v.description('Whether the team has been endorsed\n'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TeamRequest' }),
)

export type TeamRequest = v.InferOutput<typeof TeamRequestSchema>

export const TeamResponseSchema = v.pipe(
  v.intersect([
    TeamCompactSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('[Opt In](/docs/inputoutput-options). The description of the team.\n'),
          v.metadata({ examples: ['All developers should be members of this team.'] }),
        ),
        html_description: v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/inputoutput-options). The description of the team with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).\n',
          ),
          v.metadata({
            examples: ['<body><em>All</em> developers should be members of this team.</body>'],
          }),
        ),
        organization: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(v.object({}), v.description('The organization/workspace the team belongs to.\n')),
        ]),
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the object within Asana.'),
          v.metadata({
            examples: ['https://app.asana.com/0/resource/123456789/list'],
            readOnly: true,
          }),
        ),
        visibility: v.pipe(
          v.picklist(['secret', 'request_to_join', 'public']),
          v.description('The visibility of the team to users in the same organization\n'),
        ),
        edit_team_name_or_description_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can edit team name and description\n'),
        ),
        edit_team_visibility_or_trash_team_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can edit team visibility and trash teams\n'),
        ),
        member_invite_management_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can accept or deny member invites for a given team\n'),
        ),
        guest_invite_management_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can accept or deny guest invites for a given team\n'),
        ),
        join_request_management_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description(
            "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
          ),
        ),
        team_member_removal_access_level: v.pipe(
          v.picklist(['all_team_members', 'only_team_admins']),
          v.description('Controls who can remove team members\n'),
        ),
        team_content_management_access_level: v.pipe(
          v.picklist(['no_restriction', 'only_team_admins']),
          v.description('Controls who can create and share content with the team\n'),
        ),
        endorsed: v.pipe(
          v.boolean(),
          v.description('Whether the team has been endorsed\n'),
          v.metadata({ examples: [false] }),
        ),
        custom_field_settings: v.pipe(
          v.array(CustomFieldSettingResponseSchema),
          v.description('Array of Custom Field Settings applied to the team.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TeamResponse' }),
)

export type TeamResponse = v.InferOutput<typeof TeamResponseSchema>

export const TimePeriodBaseSchema = v.pipe(
  v.intersect([
    TimePeriodCompactSchema,
    v.partial(v.object({ parent: v.nullable(TimePeriodCompactSchema) })),
  ]),
  v.metadata({ ref: 'TimePeriodBase' }),
)

export type TimePeriodBase = v.InferOutput<typeof TimePeriodBaseSchema>

export const TimePeriodResponseSchema = TimePeriodBaseSchema

export type TimePeriodResponse = v.InferOutput<typeof TimePeriodResponseSchema>

export const UserBaseSchema = UserCompactSchema

export type UserBase = v.InferOutput<typeof UserBaseSchema>

export const UserRequestSchema = UserCompactSchema

export type UserRequest = v.InferOutput<typeof UserRequestSchema>

export const UserUpdateRequestSchema = v.pipe(
  v.intersect([
    UserCompactSchema,
    v.partial(
      v.object({
        custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
          ),
          v.metadata({ examples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }] }),
        ),
        html_custom_fields: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
              ),
            ),
          ),
          v.description(
            'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
          ),
          v.metadata({
            examples: [
              {
                '5678904321': '<body><strong>Bold text</strong></body>',
                '4578152156': '<body><code>Code block</code></body>',
              },
            ],
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'UserUpdateRequest' }),
)

export type UserUpdateRequest = v.InferOutput<typeof UserUpdateRequestSchema>

export const UserBaseResponseSchema = v.pipe(
  v.intersect([
    UserCompactSchema,
    v.partial(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description("The user's email address."),
          v.metadata({ examples: ['gsanchez@example.com'], readOnly: true }),
        ),
        photo: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                image_21x21: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image of the user at 21x21 pixels.'),
                ),
                image_27x27: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image of the user at 27x27 pixels.'),
                ),
                image_36x36: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image of the user at 36x36 pixels.'),
                ),
                image_60x60: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image of the user at 60x60 pixels.'),
                ),
                image_128x128: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('PNG image of the user at 128x128 pixels.'),
                ),
                image_1024x1024: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('JPEG image of the user at 1024x1024 pixels.'),
                ),
              }),
            ),
          ),
          v.description(
            "A map of the user's profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).",
          ),
          v.metadata({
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
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'UserBaseResponse' }),
)

export type UserBaseResponse = v.InferOutput<typeof UserBaseResponseSchema>

export const UserResponseSchema = v.pipe(
  v.intersect([
    UserBaseResponseSchema,
    v.partial(
      v.object({
        workspaces: v.pipe(
          v.array(WorkspaceCompactSchema),
          v.description(
            'Workspaces and organizations this user may access.\nNote\\: The API will only return workspaces and organizations that also contain the authenticated user.',
          ),
          v.metadata({ readOnly: true }),
        ),
        custom_fields: v.pipe(
          v.array(CustomFieldCompactSchema),
          v.description('Array of Custom Fields.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserTaskListCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['user_task_list'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the user task list.'),
          v.metadata({ examples: ['My tasks in My Workspace'] }),
        ),
        owner: v.pipe(
          UserCompactSchema,
          v.description(
            'The owner of the user task list, i.e. the person whose My Tasks is represented by this resource.',
          ),
          v.metadata({ readOnly: true }),
        ),
        workspace: v.pipe(
          WorkspaceCompactSchema,
          v.description('The workspace in which the user task list is located.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
    ),
  ),
  v.metadata({ ref: 'UserTaskListCompact' }),
)

export type UserTaskListCompact = v.InferOutput<typeof UserTaskListCompactSchema>

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = v.InferOutput<typeof UserTaskListBaseSchema>

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = v.InferOutput<typeof UserTaskListRequestSchema>

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = v.InferOutput<typeof UserTaskListResponseSchema>

export const WebhookCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['webhook'], readOnly: true }),
        ),
        active: v.pipe(
          v.boolean(),
          v.description(
            'If true, the webhook will send events - if false it is considered inactive and will not generate events.',
          ),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        resource: AsanaNamedResourceSchema,
        target: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The URL to receive the HTTP POST.'),
          v.metadata({ examples: ['https://example.com/receive-webhook/7654'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [event](/reference/events) schema.',
    ),
  ),
  v.metadata({ ref: 'WebhookCompact' }),
)

export type WebhookCompact = v.InferOutput<typeof WebhookCompactSchema>

export const WebhookFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resource_type: v.pipe(
          v.string(),
          v.description(
            'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
          ),
          v.metadata({ examples: ['task'] }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
          ),
          v.metadata({ examples: ['milestone'] }),
        ),
        action: v.pipe(
          v.string(),
          v.description(
            'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [event](/reference/events) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
          ),
          v.metadata({ examples: ['changed'] }),
        ),
        fields: v.pipe(
          v.array(v.string()),
          v.description(
            '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`\n*Note: Subscriptions created on higher-level resources such as a Workspace, Team, or Portfolio do not support fields.*',
          ),
          v.metadata({ examples: [['due_at', 'due_on', 'dependencies']] }),
        ),
      }),
    ),
    v.description(
      'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [event](/reference/events)',
    ),
  ),
  v.metadata({ ref: 'WebhookFilter' }),
)

export type WebhookFilter = v.InferOutput<typeof WebhookFilterSchema>

export const WebhookRequestSchema = v.pipe(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'A resource ID to subscribe to. Many Asana resources are valid to create webhooks on, but higher-level resources require filters.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    target: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The URL to receive the HTTP POST. The full URL will be used to deliver events from this webhook (including parameters) which allows encoding of application-specific state when the webhook is created.',
      ),
      v.metadata({
        examples: [
          'https://example.com/receive-webhook/7654?app_specific_param=app_specific_value',
        ],
      }),
    ),
    filters: v.optional(
      v.pipe(
        v.array(
          v.intersect([
            WebhookFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'A set of filters to specify a whitelist for what types of events will be delivered.',
              ),
            ),
            v.object({}),
          ]),
        ),
        v.description(
          'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'WebhookRequest' }),
)

export type WebhookRequest = v.InferOutput<typeof WebhookRequestSchema>

export const WebhookResponseSchema = v.pipe(
  v.intersect([
    WebhookCompactSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        last_failure_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The timestamp when the webhook last received an error when sending an event to the target.',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        last_failure_content: v.pipe(
          v.string(),
          v.description(
            'The contents of the last error response sent to the webhook when attempting to deliver events to the target.',
          ),
          v.metadata({
            examples: ['500 Server Error\\n\\nCould not complete the request'],
            readOnly: true,
          }),
        ),
        last_success_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The timestamp when the webhook last successfully sent an event to the target.',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        delivery_retry_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of times the webhook has retried delivery of events to the target (resets after a successful attempt).',
          ),
          v.metadata({ examples: [3], readOnly: true }),
        ),
        next_attempt_after: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The timestamp after which the webhook will next attempt to deliver an event to the target.',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        failure_deletion_timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The timestamp when the webhook will be deleted if there is no successful attempt to deliver events to the target',
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        filters: v.pipe(
          v.array(
            v.intersect([
              WebhookFilterSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A set of filters to specify a whitelist for what types of events will be delivered.',
                ),
              ),
              v.object({}),
            ]),
          ),
          v.description(
            'Whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'WebhookResponse' }),
)

export type WebhookResponse = v.InferOutput<typeof WebhookResponseSchema>

export const WebhookUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.pipe(
        v.array(
          v.intersect([
            WebhookFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'A set of filters to specify a whitelist for what types of events will be delivered.',
              ),
            ),
            v.object({}),
          ]),
        ),
        v.description(
          'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'WebhookUpdateRequest' }),
)

export type WebhookUpdateRequest = v.InferOutput<typeof WebhookUpdateRequestSchema>

export const WorkspaceAddUserRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        user: v.pipe(
          v.string(),
          v.description(
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
    v.description(
      'A user identification object for specification with the addUser/removeUser endpoints.',
    ),
  ),
  v.metadata({ ref: 'WorkspaceAddUserRequest' }),
)

export type WorkspaceAddUserRequest = v.InferOutput<typeof WorkspaceAddUserRequestSchema>

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export type WorkspaceBase = v.InferOutput<typeof WorkspaceBaseSchema>

export const WorkspaceMembershipCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['workspace_membership'], readOnly: true }),
        ),
        user: UserCompactSchema,
        workspace: WorkspaceCompactSchema,
      }),
    ),
    v.description('This object determines if a user is a member of a workspace.'),
  ),
  v.metadata({ ref: 'WorkspaceMembershipCompact' }),
)

export type WorkspaceMembershipCompact = v.InferOutput<typeof WorkspaceMembershipCompactSchema>

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = v.InferOutput<typeof WorkspaceMembershipBaseSchema>

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = v.InferOutput<typeof WorkspaceMembershipRequestSchema>

export const WorkspaceMembershipResponseSchema = v.pipe(
  v.intersect([
    WorkspaceMembershipCompactSchema,
    v.partial(
      v.object({
        user_task_list: v.pipe(
          UserTaskListCompactSchema,
          v.description('The user\'s "My tasks" in the workspace.'),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the user is currently associated with the workspace. Returns `true` for users who have joined the workspace or have been invited but not yet accepted.',
          ),
          v.metadata({ readOnly: true }),
        ),
        is_admin: v.pipe(
          v.boolean(),
          v.description('Reflects if this user is an admin of the workspace.'),
          v.metadata({ readOnly: true }),
        ),
        is_guest: v.pipe(
          v.boolean(),
          v.description('Reflects if this user is a guest of the workspace.'),
          v.metadata({ readOnly: true }),
        ),
        is_view_only: v.pipe(
          v.boolean(),
          v.description('Reflects if this user has view only license in the workspace.'),
          v.metadata({ readOnly: true }),
        ),
        vacation_dates: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                start_on: v.pipe(
                  v.string(),
                  v.description(
                    "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
                  ),
                  v.metadata({ examples: ['2022-11-05'], deprecated: true }),
                ),
                end_on: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
                  ),
                  v.metadata({ examples: ['2022-11-07'], deprecated: true }),
                ),
              }),
            ),
          ),
          v.description(
            '*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
          ),
          v.metadata({ deprecated: true, readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'WorkspaceMembershipResponse' }),
)

export type WorkspaceMembershipResponse = v.InferOutput<typeof WorkspaceMembershipResponseSchema>

export const WorkspaceRemoveUserRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        user: v.pipe(
          v.string(),
          v.description(
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
    v.description(
      'A user identification object for specification with the addUser/removeUser endpoints.',
    ),
  ),
  v.metadata({ ref: 'WorkspaceRemoveUserRequest' }),
)

export type WorkspaceRemoveUserRequest = v.InferOutput<typeof WorkspaceRemoveUserRequestSchema>

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export type WorkspaceRequest = v.InferOutput<typeof WorkspaceRequestSchema>

export const WorkspaceResponseSchema = v.pipe(
  v.intersect([
    WorkspaceCompactSchema,
    v.partial(
      v.object({
        email_domains: v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.description('The email domains that are associated with this workspace.'),
          v.metadata({ examples: [['asana.com']] }),
        ),
        is_organization: v.pipe(
          v.boolean(),
          v.description('Whether the workspace is an *organization*.'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'WorkspaceResponse' }),
)

export type WorkspaceResponse = v.InferOutput<typeof WorkspaceResponseSchema>

export const GoalMembershipResponseSchema = v.pipe(
  v.intersect([
    GoalMembershipBaseSchema,
    v.partial(
      v.object({
        user: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Deprecated: new integrations should prefer the `member` field.* A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ]),
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Deprecated:* A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'GoalMembershipResponse' }),
)

export type GoalMembershipResponse = v.InferOutput<typeof GoalMembershipResponseSchema>

export const MembershipUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      access_level: v.pipe(
        v.string(),
        v.description(
          'The role given to the member. Goals can have access levels `editor` or `commenter`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`.',
        ),
        v.metadata({ examples: ['editor'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'MembershipUpdateRequest' }),
)

export type MembershipUpdateRequest = v.InferOutput<typeof MembershipUpdateRequestSchema>

export const MembershipRequestSchema = v.pipe(
  v.partial(
    v.object({
      access_level: v.pipe(
        v.string(),
        v.description(
          'Sets the access level for the member. Goals can have access levels `viewer`, `commenter`, `editor` or `admin`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`. Custom Fields can have access levels `admin`, `editor` or `user`. Tables accept `admin`, `editor`, or `viewer` on creation. Records accept `admin`, `editor`, `commenter`, or `viewer`.',
        ),
        v.metadata({ examples: ['editor'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'MembershipRequest' }),
)

export type MembershipRequest = v.InferOutput<typeof MembershipRequestSchema>

export const CreateMembershipRequestSchema = v.pipe(
  v.intersect([
    MembershipRequestSchema,
    v.partial(
      v.object({
        member: v.pipe(
          v.string(),
          v.description('The gid of the user or team.'),
          v.metadata({ examples: [12345] }),
        ),
        parent: v.pipe(
          v.string(),
          v.description(
            'The gid of the `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` to add the member to.',
          ),
          v.metadata({ examples: ['987654'] }),
        ),
        role: v.pipe(
          v.string(),
          v.description(
            '*Deprecated: new integrations should use access_level* The role given to the member. Optional argument, will default to `commenter` for goals and the default project role for projects. Can be `editor` or `commenter` for goals. Can be `admin`,`editor` or `commenter` for projects.',
          ),
          v.metadata({ examples: ['editor'], deprecated: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CreateMembershipRequest' }),
)

export type CreateMembershipRequest = v.InferOutput<typeof CreateMembershipRequestSchema>

export const MembershipResponseSchema = v.pipe(
  v.union([
    GoalMembershipResponseSchema,
    ProjectMembershipCompactResponseSchema,
    PortfolioMembershipCompactSchema,
    CustomFieldMembershipCompactSchema,
    CustomTypeMembershipCompactSchema,
    TableMembershipCompactSchema,
    RecordMembershipCompactSchema,
  ]),
  v.metadata({ ref: 'MembershipResponse' }),
)

export type MembershipResponse = v.InferOutput<typeof MembershipResponseSchema>

export const UpdateTimeTrackingEntryRequestSchema = v.pipe(
  v.partial(
    v.object({
      duration_minutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('*Optional*. Time in minutes tracked by the entry'),
        v.metadata({ examples: [12] }),
      ),
      entered_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          '*Optional*. The day that this entry is logged on. Defaults to today if no day specified',
        ),
        v.metadata({ examples: ['2023-03-19'] }),
      ),
      attributable_to: v.pipe(
        v.string(),
        v.description('*Optional*. The gid of the project which the time is attributable to.'),
        v.metadata({ examples: ['987654'] }),
      ),
      assignee: v.pipe(
        v.string(),
        v.description('*Optional*. The gid of the user which the time is attributed to.'),
        v.metadata({ examples: ['12345'] }),
      ),
      billable_status: v.pipe(
        v.picklist(['billable', 'nonBillable', 'notApplicable']),
        v.description(
          '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        ),
        v.metadata({ examples: ['billable'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        ),
        v.metadata({ examples: ['My description of work done on this entry'] }),
      ),
      categories: v.pipe(
        v.array(v.string()),
        v.description(
          '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        ),
        v.metadata({ examples: [['12345']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateTimeTrackingEntryRequest' }),
)

export type UpdateTimeTrackingEntryRequest = v.InferOutput<
  typeof UpdateTimeTrackingEntryRequestSchema
>

export const CreateTimeTrackingEntryRequestSchema = v.pipe(
  v.partial(
    v.object({
      duration_minutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time in minutes tracked by the entry. Must be greater than 0'),
        v.metadata({ examples: [12] }),
      ),
      entered_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          '*Optional*. The day that this entry is logged on. Defaults to today if not specified',
        ),
        v.metadata({ examples: ['2023-03-19'] }),
      ),
      attributable_to: v.pipe(
        v.string(),
        v.description('*Optional*. The gid of the project which the time is attributable to.'),
        v.metadata({ examples: ['987654'] }),
      ),
      assignee: v.pipe(
        v.string(),
        v.description(
          "*Optional*. The gid of the user this entry's logged time is attributed to. Defaults to the current user; can only be set to another user if you're their time reviewer or an admin. Reviewer-submitter relationships require the Timesheets and Budgets add-on.",
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      billable_status: v.pipe(
        v.picklist(['billable', 'nonBillable', 'notApplicable']),
        v.description(
          '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        ),
        v.metadata({ examples: ['billable'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        ),
        v.metadata({ examples: ['My description of work done on this entry'] }),
      ),
      categories: v.pipe(
        v.array(v.string()),
        v.description(
          '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
        ),
        v.metadata({ examples: [['12345']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateTimeTrackingEntryRequest' }),
)

export type CreateTimeTrackingEntryRequest = v.InferOutput<
  typeof CreateTimeTrackingEntryRequestSchema
>

export const TimeTrackingCategoryCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['time_tracking_category'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the time tracking category.'),
          v.metadata({ examples: ['Development'] }),
        ),
        color: v.pipe(
          v.picklist([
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
          ]),
          v.description('The color associated with this category for display purposes.'),
          v.metadata({ examples: ['blue'] }),
        ),
      }),
    ),
    v.description(
      "A *time tracking category* is a label that can be assigned to time tracking entries. Categories are workspace-scoped and allow users to classify logged time (e.g., 'Development', 'Meetings').",
    ),
  ),
  v.metadata({ ref: 'TimeTrackingCategoryCompact' }),
)

export type TimeTrackingCategoryCompact = v.InferOutput<typeof TimeTrackingCategoryCompactSchema>

export const TimeTrackingEntryCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['time_tracking_entry'], readOnly: true }),
        ),
        duration_minutes: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time in minutes tracked by the entry.'),
          v.metadata({ examples: [12] }),
        ),
        entered_on: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The day that this entry is logged on.'),
          v.metadata({ examples: ['2015-03-14'] }),
        ),
        attributable_to: v.intersect([
          ProjectCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              "The attributable to project specifies which project's budget a time entry should be counted toward, if the task belongs to more than one project. If it only belongs to one project, it should be that project.",
            ),
          ),
        ]),
        assignee: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.object({}),
            v.description("The user this entry's logged time is attributed to."),
          ),
        ]),
        created_by: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.object({}),
            v.description('User that created a time tracking entry.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        categories: v.pipe(
          v.array(TimeTrackingCategoryCompactSchema),
          v.description(
            '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_categories:read</code></p>\n\nThe categories linked to this time tracking entry.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A generic Asana Resource, containing a globally unique identifier.'),
  ),
  v.metadata({ ref: 'TimeTrackingEntryCompact' }),
)

export type TimeTrackingEntryCompact = v.InferOutput<typeof TimeTrackingEntryCompactSchema>

export const TimeTrackingEntryBaseSchema = v.pipe(
  v.intersect([
    TimeTrackingEntryCompactSchema,
    v.partial(
      v.object({
        task: v.pipe(TaskCompactSchema, v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        approval_status: v.pipe(
          v.picklist(['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED']),
          v.description('*Optional*. The current approval status of the entry.'),
          v.metadata({ examples: ['DRAFT'], readOnly: true }),
        ),
        billable_status: v.pipe(
          v.picklist(['billable', 'nonBillable', 'notApplicable']),
          v.description('*Optional*. The current billable status of the entry.'),
          v.metadata({ examples: ['billable'], readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('*Optional*. The description of the entry.'),
          v.metadata({ examples: ['My description of work done on this entry'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TimeTrackingEntryBase' }),
)

export type TimeTrackingEntryBase = v.InferOutput<typeof TimeTrackingEntryBaseSchema>

export const TimeTrackingCategoryResponseSchema = v.pipe(
  v.intersect([
    TimeTrackingCategoryCompactSchema,
    v.partial(
      v.object({
        is_archived: v.pipe(
          v.boolean(),
          v.description(
            'Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TimeTrackingCategoryResponse' }),
)

export type TimeTrackingCategoryResponse = v.InferOutput<typeof TimeTrackingCategoryResponseSchema>

export const TimeTrackingCategoryBaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description("The name of the time tracking category (e.g., 'Development', 'Meetings')."),
        v.metadata({ examples: ['Development'] }),
      ),
      color: v.pipe(
        v.picklist([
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
        ]),
        v.description('The color associated with this category for display purposes.'),
        v.metadata({ examples: ['blue'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TimeTrackingCategoryBaseRequest' }),
)

export type TimeTrackingCategoryBaseRequest = v.InferOutput<
  typeof TimeTrackingCategoryBaseRequestSchema
>

export const TimeTrackingCategoryCreateRequestSchema = v.pipe(
  v.intersect([
    TimeTrackingCategoryBaseRequestSchema,
    v.pipe(
      v.looseObject({
        workspace: v.pipe(
          v.string(),
          v.description('Globally unique identifier for the workspace.'),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
      v.check((input) => ['name'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'TimeTrackingCategoryCreateRequest' }),
)

export type TimeTrackingCategoryCreateRequest = v.InferOutput<
  typeof TimeTrackingCategoryCreateRequestSchema
>

export const TimeTrackingCategoryUpdateRequestSchema = v.pipe(
  v.intersect([
    TimeTrackingCategoryBaseRequestSchema,
    v.partial(
      v.object({
        is_archived: v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'TimeTrackingCategoryUpdateRequest' }),
)

export type TimeTrackingCategoryUpdateRequest = v.InferOutput<
  typeof TimeTrackingCategoryUpdateRequestSchema
>

export const CreateTimesheetApprovalStatusRequestSchema = v.pipe(
  v.pipe(
    v.object({
      user: v.pipe(
        v.string(),
        v.description('Globally unique identifier for the user whose timesheet this is.'),
        v.metadata({ examples: ['12345'] }),
      ),
      workspace: v.pipe(
        v.string(),
        v.description('Globally unique identifier for the workspace.'),
        v.metadata({ examples: ['12345'] }),
      ),
      start_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The start date of the timesheet week (must be a Monday or Sunday).'),
        v.metadata({ examples: ['2025-01-06'] }),
      ),
      end_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The end date of the timesheet week (must be the following Sunday for Monday starts, or the following Saturday for Sunday starts).',
        ),
        v.metadata({ examples: ['2025-01-12'] }),
      ),
    }),
    v.description('A request to create a timesheet approval status.'),
  ),
  v.metadata({ ref: 'CreateTimesheetApprovalStatusRequest' }),
)

export type CreateTimesheetApprovalStatusRequest = v.InferOutput<
  typeof CreateTimesheetApprovalStatusRequestSchema
>

export const UpdateTimesheetApprovalStatusRequestSchema = v.pipe(
  v.pipe(
    v.object({
      approval_status: v.pipe(
        v.picklist(['submitted', 'draft', 'approved', 'rejected']),
        v.description(
          'The desired approval status to transition to. Valid transitions depend on the current status of the timesheet approval status.',
        ),
        v.metadata({ examples: ['submitted'] }),
      ),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional message to include with the transition (e.g., reason for approval or rejection).',
          ),
          v.metadata({ examples: ['Approved by manager'] }),
        ),
      ),
    }),
    v.description('A request to update a timesheet approval status.'),
  ),
  v.metadata({ ref: 'UpdateTimesheetApprovalStatusRequest' }),
)

export type UpdateTimesheetApprovalStatusRequest = v.InferOutput<
  typeof UpdateTimesheetApprovalStatusRequestSchema
>

export const TimesheetApprovalStatusCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['timesheet_approval_status'], readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this resource was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        user: v.pipe(
          UserCompactSchema,
          v.description('The user whose timesheet this approval status is for.'),
          v.metadata({ readOnly: true }),
        ),
        workspace: v.pipe(
          WorkspaceCompactSchema,
          v.description('The workspace in which the timesheet approval status exists.'),
          v.metadata({ readOnly: true }),
        ),
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The start date of the timesheet week.'),
          v.metadata({ examples: ['2025-01-06'], readOnly: true }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The end date of the timesheet week.'),
          v.metadata({ examples: ['2025-01-12'], readOnly: true }),
        ),
        approval_status: v.pipe(
          v.picklist(['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED']),
          v.description('The current approval status of the timesheet.'),
          v.metadata({ examples: ['DRAFT'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      "A *timesheet approval status* object represents the approval status for a user's timesheet for a given week. It tracks whether the timesheet is in draft, submitted, approved, or rejected status.",
    ),
  ),
  v.metadata({ ref: 'TimesheetApprovalStatusCompact' }),
)

export type TimesheetApprovalStatusCompact = v.InferOutput<
  typeof TimesheetApprovalStatusCompactSchema
>

export const TimesheetApprovalStatusResponseSchema = v.pipe(
  v.intersect([
    TimesheetApprovalStatusCompactSchema,
    v.pipe(
      v.object({}),
      v.description('A full *timesheet approval status* object with all available fields.'),
    ),
  ]),
  v.metadata({ ref: 'TimesheetApprovalStatusResponse' }),
)

export type TimesheetApprovalStatusResponse = v.InferOutput<
  typeof TimesheetApprovalStatusResponseSchema
>

export const AccessRequestTargetIdCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['project'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A *target id* object represents the target resource that the requester wants access to.',
    ),
  ),
  v.metadata({ ref: 'AccessRequestTargetIdCompact' }),
)

export type AccessRequestTargetIdCompact = v.InferOutput<typeof AccessRequestTargetIdCompactSchema>

export const AccessRequestResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['access_request'], readOnly: true }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The message included in the access request, if any.'),
          v.metadata({ examples: ['Please grant me access to this resource.'] }),
        ),
        approval_status: v.pipe(
          v.picklist(['pending', 'approved', 'denied']),
          v.description('The current approval status of the request.'),
          v.metadata({ examples: ['pending'] }),
        ),
        requester: v.pipe(
          UserCompactSchema,
          v.description('The user who made the access request.'),
          v.metadata({ readOnly: true }),
        ),
        target: v.pipe(
          AccessRequestTargetIdCompactSchema,
          v.description('The target resource that the requester wants access to.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      "A *access request* object represents a request to access a shareable resource within Asana. It includes the requester's information, approval status, and target resource details.",
    ),
  ),
  v.metadata({ ref: 'AccessRequestResponse' }),
)

export type AccessRequestResponse = v.InferOutput<typeof AccessRequestResponseSchema>

export const AccessRequestCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      target: v.pipe(
        v.string(),
        v.description(
          'The access requestable object that the user is requesting access to. This is the gid of the target. Supports projects and portfolios.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      message: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The optional message to include with the access request. This can be used to provide context or additional information about the request.',
          ),
          v.metadata({ examples: ["I'm looking to request access to this item."] }),
        ),
      ),
    }),
    v.description('A request to create shareable access for a user.'),
  ),
  v.metadata({ ref: 'AccessRequestCreateRequest' }),
)

export type AccessRequestCreateRequest = v.InferOutput<typeof AccessRequestCreateRequestSchema>

export const AccessRequestApproveRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        access_request_gid: v.pipe(
          v.string(),
          v.description('The ID of the access request that the user is approving.'),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
    v.description('A request to approve access for a user.'),
  ),
  v.metadata({ ref: 'AccessRequestApproveRequest' }),
)

export type AccessRequestApproveRequest = v.InferOutput<typeof AccessRequestApproveRequestSchema>

export const AccessRequestRejectRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        access_request_gid: v.pipe(
          v.string(),
          v.description('The ID of the access request that the user is rejecting.'),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
    v.description('A request to reject access for a user.'),
  ),
  v.metadata({ ref: 'AccessRequestRejectRequest' }),
)

export type AccessRequestRejectRequest = v.InferOutput<typeof AccessRequestRejectRequestSchema>

export const ReactionCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('The ID of the reaction object.'),
          v.metadata({ examples: ['12345'] }),
        ),
        emoji: v.pipe(
          v.string(),
          v.description('The emoji string used in the reaction.'),
          v.metadata({ examples: ['👍'] }),
        ),
        user: v.pipe(UserCompactSchema, v.metadata({ readOnly: true })),
      }),
    ),
    v.description('An emoji reaction on an object.'),
  ),
  v.metadata({ ref: 'ReactionCompact' }),
)

export type ReactionCompact = v.InferOutput<typeof ReactionCompactSchema>

export const RbacRoleCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['role'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the role.'),
          v.metadata({ examples: ['Developer'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the role.'),
          v.metadata({
            examples: ['This role has exclusive access to create app and PAT tokens.'],
          }),
        ),
        is_standard_role: v.pipe(
          v.boolean(),
          v.description(
            'Whether the role is a standard role or a custom role. Defaults to `false`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description(
      'A *role* represents a group of permissions that can be assigned to a user or team.',
    ),
  ),
  v.metadata({ ref: 'RbacRoleCompact' }),
)

export type RbacRoleCompact = v.InferOutput<typeof RbacRoleCompactSchema>

export const RbacRoleBaseSchema = v.pipe(
  v.intersect([
    RbacRoleCompactSchema,
    v.partial(
      v.object({
        creation_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this role was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which this role was last modified.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        base_role_type: v.pipe(
          v.picklist(['guest', 'member', 'admin', 'super_admin', 'csm']),
          v.description('The base role type of the role.'),
        ),
        permissions: v.pipe(
          v.partial(
            v.object({
              create_app_authorization: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can create app authorizations',
                ),
                v.metadata({ examples: [true] }),
              ),
              create_pat_authorization: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can create PAT authorizations',
                ),
                v.metadata({ examples: [true] }),
              ),
              share_goal_with_domain: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can create company-wide goals',
                ),
                v.metadata({ examples: [true] }),
              ),
              share_portfolios_with_org: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can create portfolios that are shared with the organization and share existing portfolios to the organization',
                ),
                v.metadata({ examples: [true] }),
              ),
              assign_roles: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can assign guest, member, and admin roles to other users',
                ),
                v.metadata({ examples: [true] }),
              ),
              manage_roles: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can create, edit, and delete roles',
                ),
                v.metadata({ examples: [true] }),
              ),
              export_project_data: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can export project data'),
                v.metadata({ examples: [true] }),
              ),
              task_deletion_policy: v.pipe(
                v.picklist(['all', 'owned', 'none']),
                v.description('Determines what tasks users with this role are allowed to delete'),
                v.metadata({ examples: ['all'] }),
              ),
              download_mobile_attachments: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can download attachments from mobile app',
                ),
                v.metadata({ examples: [true] }),
              ),
              import_data: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can import data into the domain',
                ),
                v.metadata({ examples: [true] }),
              ),
              create_global_custom_fields: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can create global custom fields',
                ),
                v.metadata({ examples: [true] }),
              ),
              upload_attachments: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can upload attachments'),
                v.metadata({ examples: [true] }),
              ),
              create_team: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can create teams'),
                v.metadata({ examples: [true] }),
              ),
              allowed_guest_invites: v.pipe(
                v.picklist(['all', 'none']),
                v.description(
                  'Controls what type of email users with this role are allowed to invite',
                ),
                v.metadata({ examples: ['all'] }),
              ),
              create_and_edit_ai_automations: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can create and edit AI automations',
                ),
                v.metadata({ examples: [true] }),
              ),
              proactive_ai: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can use proactive AI features',
                ),
                v.metadata({ examples: [true] }),
              ),
              standard_ai: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can use standard AI features'),
                v.metadata({ examples: [true] }),
              ),
              create_and_edit_ai_teammates: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can create and edit AI teammates',
                ),
                v.metadata({ examples: [true] }),
              ),
              share_teams_with_org: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can share teams with the organization',
                ),
                v.metadata({ examples: [true] }),
              ),
              create_goal: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can create goals'),
                v.metadata({ examples: [true] }),
              ),
              create_project: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can create projects'),
                v.metadata({ examples: [true] }),
              ),
              create_read_only_link: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can create read-only links'),
                v.metadata({ examples: [true] }),
              ),
              create_portfolio: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can create portfolios'),
                v.metadata({ examples: [true] }),
              ),
              view_public_teams: v.pipe(
                v.boolean(),
                v.description('Controls whether users with this role can view public teams'),
                v.metadata({ examples: [true] }),
              ),
              view_shared_with_org_projects: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can view projects shared with the organization',
                ),
                v.metadata({ examples: [true] }),
              ),
              view_shared_with_org_tasks: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can view tasks shared with the organization',
                ),
                v.metadata({ examples: [true] }),
              ),
              view_shared_with_org_portfolios: v.pipe(
                v.boolean(),
                v.description(
                  'Controls whether users with this role can view portfolios shared with the organization',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.description('The permissions of the role.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'RbacRoleBase' }),
)

export type RbacRoleBase = v.InferOutput<typeof RbacRoleBaseSchema>

export const RbacRoleResponseSchema = v.pipe(
  v.intersect([
    RbacRoleBaseSchema,
    v.partial(
      v.object({
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              '*Create-only*. The workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'RbacRoleResponse' }),
)

export type RbacRoleResponse = v.InferOutput<typeof RbacRoleResponseSchema>

export const RbacRoleRequestSchema = v.pipe(
  v.intersect([
    RbacRoleBaseSchema,
    v.pipe(
      v.looseObject({
        base_role_type: v.pipe(
          v.picklist(['guest', 'member', 'admin']),
          v.description('The base role type of the role.'),
        ),
        workspace: v.pipe(
          v.string(),
          v.description(
            '*Create-only*. The GID of the workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
      v.check((input) => ['name', 'description'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'RbacRoleRequest' }),
)

export type RbacRoleRequest = v.InferOutput<typeof RbacRoleRequestSchema>

export const RbacRoleUpdateRequestSchema = RbacRoleBaseSchema

export type RbacRoleUpdateRequest = v.InferOutput<typeof RbacRoleUpdateRequestSchema>

export const AiStudioRunCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['ai_studio_run'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A single AI Studio run (rule execution), representing the credits consumed by one execution of an AI Studio rule.',
    ),
  ),
  v.metadata({ ref: 'AiStudioRunCompact' }),
)

export type AiStudioRunCompact = v.InferOutput<typeof AiStudioRunCompactSchema>

export const AiStudioRunResponseSchema = v.pipe(
  v.intersect([
    AiStudioRunCompactSchema,
    v.pipe(
      v.partial(
        v.object({
          rule: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  gid: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['1208111111111111'], readOnly: true }),
                  ),
                  resource_type: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['rule'], readOnly: true }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Auto-summarize incoming requests'], readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description(
              'The rule (AutomationStep) that ran, as a compact reference. Non-null for both standalone rules and multi-step automation steps as long as the step still exists. `null` if the step was deleted after the run. The Rules API is not yet public, so this is not dereferenceable today, but the shape is forward-compatible (consumers can key off `rule.gid`).',
            ),
            v.metadata({ readOnly: true }),
          ),
          automation: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  gid: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['1208222222222222'], readOnly: true }),
                  ),
                  resource_type: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['automation'], readOnly: true }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Intake triage automation'], readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description(
              'The multi-step automation (AutomationWorkflow) the step belonged to when it ran. `null` for standalone rules. Non-null for workflow steps regardless of whether the step itself was later deleted. Each step of a multi-step automation run is returned as its own row with the same `automation`, so group by `automation.gid` to reconstruct per-automation usage. Not dereferenceable yet (no public Automations API).',
            ),
            v.metadata({ readOnly: true }),
          ),
          rule_owner: v.intersect([
            UserCompactSchema,
            v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['owner@example.com'], readOnly: true }),
                  ),
                }),
              ),
              v.description('The user who owns the rule.'),
              v.metadata({ readOnly: true }),
            ),
          ]),
          triggered_by: v.intersect([
            UserCompactSchema,
            v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['runner@example.com'], readOnly: true }),
                  ),
                }),
              ),
              v.description(
                'The user the run executed as, and to whom the credits are attributed. Usually the same as `rule_owner`, but can differ for chained or AI-teammate-triggered runs.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ]),
          triggering_container: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  gid: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['1206000000000001'], readOnly: true }),
                  ),
                  resource_type: v.pipe(
                    v.picklist(['project', 'portfolio']),
                    v.metadata({ examples: ['project'], readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description(
              'The object the rule lives in (its container) — a project or portfolio — as a compact reference. `null` if the container is unavailable.',
            ),
            v.metadata({ readOnly: true }),
          ),
          division: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  gid: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['1205000000000003'], readOnly: true }),
                  ),
                  resource_type: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['division'], readOnly: true }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Engineering'], readOnly: true }),
                  ),
                }),
              ),
            ),
            v.description(
              "The division the actor belonged to at the time of the run, as a compact reference. `null` when division metering is not enabled for the domain. Not dereferenceable yet (no public Division API); `name` reflects the division's current state.",
            ),
            v.metadata({ readOnly: true }),
          ),
          run_started_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the run was triggered.'),
            v.metadata({ examples: ['2026-05-01T14:03:12.000Z'], readOnly: true }),
          ),
          run_completed_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              "When the run finished. `null` for runs that did not complete (e.g. cancelled). Runs still in progress don't appear in this endpoint (a usage record exists only once a run is metered), so this is non-null for every success/failed run.",
            ),
            v.metadata({ examples: ['2026-05-01T14:03:15.220Z'], readOnly: true }),
          ),
          status: v.pipe(
            v.picklist(['success', 'failed', 'cancelled']),
            v.description('The outcome of the run.'),
            v.metadata({ readOnly: true }),
          ),
          model: v.pipe(
            v.string(),
            v.description('The LLM model used for the run.'),
            v.metadata({ examples: ['claude-sonnet-4-6'], readOnly: true }),
          ),
          credits_used: v.pipe(
            v.number(),
            v.description('The number of credits consumed by the run.'),
            v.metadata({ examples: [12], readOnly: true }),
          ),
          credit_source: v.pipe(
            v.picklist(['paid', 'free']),
            v.description('Whether the credits were drawn from a paid or free balance.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      v.description(
        'A single AI Studio run (rule execution). The `gid` is stable and serves as the de-duplication key for incremental loads.',
      ),
    ),
  ]),
  v.metadata({ ref: 'AiStudioRunResponse' }),
)

export type AiStudioRunResponse = v.InferOutput<typeof AiStudioRunResponseSchema>

export const AiStudioSeatCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['ai_studio_seat'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      "A single AI Studio seat allocation, representing one user's access to AI Studio in the workspace.",
    ),
  ),
  v.metadata({ ref: 'AiStudioSeatCompact' }),
)

export type AiStudioSeatCompact = v.InferOutput<typeof AiStudioSeatCompactSchema>

export const AiStudioSeatResponseSchema = v.pipe(
  v.intersect([
    AiStudioSeatCompactSchema,
    v.pipe(
      v.partial(
        v.object({
          user: v.intersect([
            UserCompactSchema,
            v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['user@example.com'], readOnly: true }),
                  ),
                }),
              ),
              v.description('The user who holds the seat.'),
              v.metadata({ readOnly: true }),
            ),
          ]),
          license: v.pipe(
            v.picklist(['ai_studio_plus', 'ai_studio_pro', 'ai_studio_max']),
            v.description(
              "The user's effective AI Studio license tier. `/seats` returns only paid seats, so the free tier is not included.",
            ),
            v.metadata({ readOnly: true }),
          ),
          state: v.pipe(
            v.picklist(['active', 'revoked', 'expired']),
            v.description('The state of the seat.'),
            v.metadata({ readOnly: true }),
          ),
          assigned_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the seat was granted/assigned.'),
            v.metadata({ examples: ['2026-03-01T00:00:00.000Z'], readOnly: true }),
          ),
          revoked_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the seat was revoked or expired. `null` for active seats.'),
            v.metadata({ readOnly: true }),
          ),
          assigned_by: v.intersect([
            UserCompactSchema,
            v.pipe(
              v.nullable(v.object({})),
              v.description('The user who assigned the seat. `null` when assigned by the system.'),
              v.metadata({ readOnly: true }),
            ),
          ]),
        }),
      ),
      v.description('A single AI Studio seat allocation (current snapshot).'),
    ),
  ]),
  v.metadata({ ref: 'AiStudioSeatResponse' }),
)

export type AiStudioSeatResponse = v.InferOutput<typeof AiStudioSeatResponseSchema>

export const CommandCodingAgentSessionCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_coding_agent_session'], readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['launching', 'active', 'completed', 'failed']),
          v.description('The status of the session.'),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    v.description(
      'A *coding agent session* is a run of a coding agent on a Command ticket or to-do.',
    ),
  ),
  v.metadata({ ref: 'CommandCodingAgentSessionCompact' }),
)

export type CommandCodingAgentSessionCompact = v.InferOutput<
  typeof CommandCodingAgentSessionCompactSchema
>

export const CommandCodeChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_code_change'], readOnly: true }),
        ),
        provider: v.pipe(
          v.picklist(['github', 'gitlab']),
          v.description(
            'The code hosting integration the code change comes from. New integrations add values, so accept unknown ones.',
          ),
          v.metadata({ examples: ['github'], readOnly: true }),
        ),
        number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of the code change in its repository.'),
          v.metadata({ examples: [42], readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the code change.'),
          v.metadata({ examples: ['Add code_changes to the ticket object'], readOnly: true }),
        ),
        url: v.pipe(
          v.string(),
          v.description('A link to the code change on the code hosting site.'),
          v.metadata({
            examples: ['https://github.com/octo-org/octo-repo/pull/42'],
            readOnly: true,
          }),
        ),
        state: v.pipe(
          v.nullable(v.picklist(['draft', 'open', 'queued', 'merged', 'closed'])),
          v.description('The state of the code change.'),
          v.metadata({ examples: ['open'], readOnly: true }),
        ),
        repository: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the repository.'),
                v.metadata({ examples: ['octo-repo'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('A link to the repository.'),
                v.metadata({ examples: ['https://github.com/octo-org/octo-repo'] }),
              ),
            }),
          ),
          v.description('The repository the code change belongs to.'),
          v.metadata({ readOnly: true }),
        ),
        author: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                username: v.pipe(
                  v.string(),
                  v.description("The author's username on the code hosting site."),
                  v.metadata({ examples: ['octocat'] }),
                ),
              }),
            ),
          ),
          v.description("The account that opened the code change, or `null` when it isn't known."),
          v.metadata({ readOnly: true }),
        ),
        coding_agent_session: v.intersect([
          CommandCodingAgentSessionCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'The coding agent session that opened the code change, or `null` when no coding agent session opened it.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        created_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which the code change was opened on the code hosting site.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        merged_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "The time at which the code change was merged, or `null` if it isn't merged.",
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A *code change* is a pull request or merge request linked to a Command ticket by a code hosting integration.',
    ),
  ),
  v.metadata({ ref: 'CommandCodeChange' }),
)

export type CommandCodeChange = v.InferOutput<typeof CommandCodeChangeSchema>

export const CommandCodingAgentCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_coding_agent'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The display name of the coding agent.'),
          v.metadata({ examples: ['Cursor'] }),
        ),
      }),
    ),
    v.description(
      'A *coding agent* is a third-party agent, such as Cursor, that can work on Command tickets and to-dos.',
    ),
  ),
  v.metadata({ ref: 'CommandCodingAgentCompact' }),
)

export type CommandCodingAgentCompact = v.InferOutput<typeof CommandCodingAgentCompactSchema>

export const CommandCodingAgentResponseSchema = v.pipe(
  v.intersect([
    CommandCodingAgentCompactSchema,
    v.partial(
      v.object({
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The workspace the coding agent is set up in.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'CommandCodingAgentResponse' }),
)

export type CommandCodingAgentResponse = v.InferOutput<typeof CommandCodingAgentResponseSchema>

export const CommandTicketCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_ticket'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the ticket.'),
          v.metadata({ examples: ['Add the to-do endpoints'] }),
        ),
        short_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Human-readable ID made of the teamspace's ticket prefix and a number. `null` when the ticket has no teamspace.",
          ),
          v.metadata({ examples: ['CODE-42'], readOnly: true }),
        ),
      }),
    ),
    v.description('A *ticket* is a piece of work in a Command teamspace, a release, or both.'),
  ),
  v.metadata({ ref: 'CommandTicketCompact' }),
)

export type CommandTicketCompact = v.InferOutput<typeof CommandTicketCompactSchema>

export const CommandTodoCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_todo'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the to-do.'),
          v.metadata({ examples: ['Write the tests'] }),
        ),
      }),
    ),
    v.description('A *to-do* is a checklist item on a Command ticket.'),
  ),
  v.metadata({ ref: 'CommandTodoCompact' }),
)

export type CommandTodoCompact = v.InferOutput<typeof CommandTodoCompactSchema>

export const CommandCodingAgentSessionResponseSchema = v.pipe(
  v.intersect([
    CommandCodingAgentSessionCompactSchema,
    v.partial(
      v.object({
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The workspace the session runs in.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        coding_agent: v.intersect([
          CommandCodingAgentCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The coding agent running the session.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        target: v.pipe(
          v.union([CommandTicketCompactSchema, CommandTodoCompactSchema]),
          v.description('The ticket or to-do the session works on.'),
          v.metadata({ readOnly: true }),
        ),
        fail_reason: v.pipe(
          v.nullable(
            v.picklist([
              'missing_api_key',
              'missing_teamspace',
              'missing_settings',
              'provider_error',
            ]),
          ),
          v.description('Why the session failed. `null` unless `status` is `failed`.'),
          v.metadata({ examples: ['missing_settings'], readOnly: true }),
        ),
        external_url: v.pipe(
          v.nullable(v.string()),
          v.description(
            "A link to the session in the coding agent's own app, once the agent has started it.",
          ),
          v.metadata({ examples: ['https://cursor.com/agents/bc-123'], readOnly: true }),
        ),
        created_by: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description('The user who started the session.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the session was started.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CommandCodingAgentSessionResponse' }),
)

export type CommandCodingAgentSessionResponse = v.InferOutput<
  typeof CommandCodingAgentSessionResponseSchema
>

export const CommandCodingAgentSessionCreateRequestSchema = v.pipe(
  v.object({
    target: v.pipe(
      v.string(),
      v.description('The gid of the ticket or to-do to start the session on.'),
      v.metadata({ examples: ['12345'] }),
    ),
    coding_agent: v.pipe(
      v.string(),
      v.description(
        "The gid of the coding agent to run the session. It must be set up in the target's workspace.",
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    repository_urls: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description(
          "The URLs of the repositories the coding agent works in. Each must be a repository the user's coding agent connection can access. Coding agents that work in a single repository accept at most one URL. Defaults to the repositories set for the target's teamspace and the user.",
        ),
        v.metadata({ examples: [['https://github.com/acme/frontend']] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CommandCodingAgentSessionCreateRequest' }),
)

export type CommandCodingAgentSessionCreateRequest = v.InferOutput<
  typeof CommandCodingAgentSessionCreateRequestSchema
>

export const CommandLabelCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_label'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the label.'),
          v.metadata({ examples: ['Bug bash'] }),
        ),
        color: v.pipe(
          v.string(),
          v.description('The color of the label. Defaults to `none`.'),
          v.metadata({ examples: ['blue'] }),
        ),
      }),
    ),
    v.description('A *label* categorizes Command tickets. Each teamspace has its own labels.'),
  ),
  v.metadata({ ref: 'CommandLabelCompact' }),
)

export type CommandLabelCompact = v.InferOutput<typeof CommandLabelCompactSchema>

export const CommandLabelCreateRequestSchema = v.pipe(
  v.object({
    teamspace: v.pipe(
      v.string(),
      v.description('The gid of the teamspace to add the label to.'),
      v.metadata({ examples: ['67890'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the label. Leading and trailing spaces are removed.'),
      v.metadata({ examples: ['Bug bash'] }),
    ),
    color: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('The color of the label. Defaults to `none`.'),
        v.metadata({ examples: ['blue'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CommandLabelCreateRequest' }),
)

export type CommandLabelCreateRequest = v.InferOutput<typeof CommandLabelCreateRequestSchema>

export const CommandReleaseCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_release'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the release.'),
          v.metadata({ examples: ['Command API v1'] }),
        ),
      }),
    ),
    v.description('A *release* groups Command tickets that ship together.'),
  ),
  v.metadata({ ref: 'CommandReleaseCompact' }),
)

export type CommandReleaseCompact = v.InferOutput<typeof CommandReleaseCompactSchema>

export const CommandTeamspaceCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_teamspace'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the teamspace.'),
          v.metadata({ examples: ['Platform'] }),
        ),
        is_archived: v.pipe(
          v.boolean(),
          v.description('*Read-only*. True if the teamspace is archived, false if not.'),
          v.metadata({ examples: [false], readOnly: true }),
        ),
      }),
    ),
    v.description('A *teamspace* is where a software team plans and tracks its work in Command.'),
  ),
  v.metadata({ ref: 'CommandTeamspaceCompact' }),
)

export type CommandTeamspaceCompact = v.InferOutput<typeof CommandTeamspaceCompactSchema>

export const CommandReleaseResponseSchema = v.pipe(
  v.intersect([
    CommandReleaseCompactSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description("The release's description as plain text."),
          v.metadata({ examples: ['Everything that ships with the first Command API.'] }),
        ),
        html_description: v.pipe(
          v.string(),
          v.description(
            "The release's description with formatting as HTML. See [rich text](/docs/rich-text).",
          ),
          v.metadata({
            examples: ['<body>Everything that ships with the first Command API.</body>'],
          }),
        ),
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The workspace the release belongs to.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        owner: v.intersect([
          UserCompactSchema,
          v.pipe(v.nullable(v.object({})), v.description('The release owner.')),
        ]),
        start_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('The day work on the release starts.'),
          v.metadata({ examples: ['2026-11-02'] }),
        ),
        due_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('The day the release is due.'),
          v.metadata({ examples: ['2026-12-14'] }),
        ),
        is_completed: v.pipe(
          v.boolean(),
          v.description('Whether the release is complete.'),
          v.metadata({ examples: [false] }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "The time at which the release was completed, or `null` if it isn't completed.",
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        status: v.pipe(
          v.nullable(
            v.picklist([
              'on_track',
              'at_risk',
              'off_track',
              'on_hold',
              'not_started',
              'complete',
              'dropped',
            ]),
          ),
          v.description(
            "The release's status, or `null` if it has none. Where release status is set by users, this is the status of the latest status update. Otherwise Command derives it from the forecast.",
          ),
          v.metadata({ examples: ['on_track'], readOnly: true }),
        ),
        forecast: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            "The day Command forecasts work on the release to complete, or `null` if the release is complete or Command can't forecast it yet.",
          ),
          v.metadata({ examples: ['2026-12-10'], readOnly: true }),
        ),
        teamspaces: v.pipe(
          v.array(CommandTeamspaceCompactSchema),
          v.description('The teamspaces the release is linked to.'),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the release was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the release was last changed.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the release in Command.'),
          v.metadata({
            examples: ['https://app.asana.com/1/12345/dev/release/987654'],
            readOnly: true,
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CommandReleaseResponse' }),
)

export type CommandReleaseResponse = v.InferOutput<typeof CommandReleaseResponseSchema>

export const CommandReleaseCreateRequestSchema = v.pipe(
  v.object({
    workspace: v.pipe(
      v.string(),
      v.description('The gid of the workspace to create the release in.'),
      v.metadata({ examples: ['12345'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the release.'),
      v.metadata({ examples: ['Command API v1'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The release's description as plain text. Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['Everything that ships with the first Command API.'] }),
      ),
    ),
    html_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        ),
        v.metadata({
          examples: ['<body>Everything that ships with the first Command API.</body>'],
        }),
      ),
    ),
    owner: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The release owner. This can either be the string "me", an email, or the gid of a user. Defaults to the user who creates the release. `null` creates the release without an owner.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    start_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          "The day work on the release starts. Needs a `due_on` and can't be after it.",
        ),
        v.metadata({ examples: ['2026-11-02'] }),
      ),
    ),
    due_on: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('The day the release is due.'),
        v.metadata({ examples: ['2026-12-14'] }),
      ),
    ),
    teamspaces: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The gids of the teamspaces to link the release to. The user needs admin access to each one.',
        ),
        v.metadata({ examples: [['67890']] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CommandReleaseCreateRequest' }),
)

export type CommandReleaseCreateRequest = v.InferOutput<typeof CommandReleaseCreateRequestSchema>

export const CommandReleaseUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the release.'),
        v.metadata({ examples: ['Command API v1'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The release's description as plain text. Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['Everything that ships with the first Command API.'] }),
      ),
      html_description: v.pipe(
        v.string(),
        v.description(
          "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        ),
        v.metadata({
          examples: ['<body>Everything that ships with the first Command API.</body>'],
        }),
      ),
      owner: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The release owner. This can either be the string "me", an email, or the gid of a user. `null` clears the owner.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      start_on: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          "The day work on the release starts. Needs a `due_on` and can't be after it. `null` clears it.",
        ),
        v.metadata({ examples: ['2026-11-02'] }),
      ),
      due_on: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('The day the release is due. `null` clears it.'),
        v.metadata({ examples: ['2026-12-14'] }),
      ),
      is_completed: v.pipe(
        v.boolean(),
        v.description('`true` completes the release, `false` reopens it.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CommandReleaseUpdateRequest' }),
)

export type CommandReleaseUpdateRequest = v.InferOutput<typeof CommandReleaseUpdateRequestSchema>

export const CommandReleaseTicketsRequestSchema = v.pipe(
  v.object({
    tickets: v.pipe(
      v.array(v.string()),
      v.description('The gids of the tickets.'),
      v.metadata({ examples: [['12345', '67890']] }),
    ),
  }),
  v.metadata({ ref: 'CommandReleaseTicketsRequest' }),
)

export type CommandReleaseTicketsRequest = v.InferOutput<typeof CommandReleaseTicketsRequestSchema>

export const CommandReleaseTeamspacesRequestSchema = v.pipe(
  v.object({
    teamspaces: v.pipe(
      v.array(v.string()),
      v.description('The gids of the teamspaces. The user needs edit access to each one.'),
      v.metadata({ examples: [['12345', '67890']] }),
    ),
  }),
  v.metadata({ ref: 'CommandReleaseTeamspacesRequest' }),
)

export type CommandReleaseTeamspacesRequest = v.InferOutput<
  typeof CommandReleaseTeamspacesRequestSchema
>

export const CommandWorkStageCompactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gid: v.pipe(
          v.string(),
          v.description('Globally unique identifier of the resource, as a string.'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The base type of this resource.'),
          v.metadata({ examples: ['command_work_stage'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the work stage.'),
          v.metadata({ examples: ['In review'] }),
        ),
        category: v.pipe(
          v.picklist(['unplanned', 'not_started', 'in_progress', 'completed', 'canceled']),
          v.description('The category of the work stage.'),
          v.metadata({ examples: ['in_progress'] }),
        ),
      }),
    ),
    v.description(
      "A *work stage* is a step of a Command teamspace's workflow, such as In progress or In review.",
    ),
  ),
  v.metadata({ ref: 'CommandWorkStageCompact' }),
)

export type CommandWorkStageCompact = v.InferOutput<typeof CommandWorkStageCompactSchema>

export const CommandTeamspaceResponseSchema = v.pipe(
  v.intersect([
    CommandTeamspaceCompactSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description("The teamspace's description as plain text."),
          v.metadata({ examples: ['Everything the platform team is working on.'], readOnly: true }),
        ),
        html_description: v.pipe(
          v.string(),
          v.description(
            "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text).",
          ),
          v.metadata({
            examples: ['<body>Everything the platform team is working on.</body>'],
            readOnly: true,
          }),
        ),
        ticket_prefix: v.pipe(
          v.nullable(v.string()),
          v.description('The prefix of the ticket IDs in this teamspace: `CODE` gives `CODE-42`.'),
          v.metadata({ examples: ['CODE'], readOnly: true }),
        ),
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description('The workspace the teamspace belongs to.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        owner: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description('The teamspace owner.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the teamspace was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the teamspace was last changed.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        permalink_url: v.pipe(
          v.string(),
          v.description('A url that points directly to the teamspace in Command.'),
          v.metadata({
            examples: ['https://app.asana.com/1/12345/dev/space/67890'],
            readOnly: true,
          }),
        ),
        cycle_length_weeks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The length of each cycle in weeks.'),
          v.metadata({ examples: [2], readOnly: true }),
        ),
        cycle_start_on: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The start date of one cycle. All other cycles line up with it.'),
          v.metadata({ examples: ['2026-11-02'], readOnly: true }),
        ),
        current_cycle: v.pipe(
          v.partial(
            v.object({
              start_on: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The cycle's first day."),
                v.metadata({ examples: ['2026-11-02'] }),
              ),
              end_on: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description("The cycle's last day."),
                v.metadata({ examples: ['2026-11-15'] }),
              ),
            }),
          ),
          v.description('The cycle that includes today (UTC).'),
          v.metadata({ readOnly: true }),
        ),
        work_stages: v.pipe(
          v.array(CommandWorkStageCompactSchema),
          v.description(
            "[Opt In](/docs/inputoutput-options). The teamspace's work stages. Use their gids to set a ticket's work stage.",
          ),
          v.metadata({ readOnly: true }),
        ),
        labels: v.pipe(
          v.array(CommandLabelCompactSchema),
          v.description(
            "[Opt In](/docs/inputoutput-options). The teamspace's labels that aren't archived. Use their gids to label the teamspace's tickets.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CommandTeamspaceResponse' }),
)

export type CommandTeamspaceResponse = v.InferOutput<typeof CommandTeamspaceResponseSchema>

export const CommandTeamspaceCreateRequestSchema = v.pipe(
  v.object({
    workspace: v.pipe(
      v.string(),
      v.description('The gid of the workspace to create the teamspace in.'),
      v.metadata({ examples: ['12345'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the teamspace, 1 to 200 characters.'),
      v.metadata({ examples: ['Platform'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['Everything the platform team is working on.'] }),
      ),
    ),
    html_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['<body>Everything the platform team is working on.</body>'] }),
      ),
    ),
    ticket_prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Defaults to a prefix derived from `name`.",
        ),
        v.metadata({ examples: ['CODE'] }),
      ),
    ),
    cycle_length_weeks: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The length of each cycle in weeks, 1 to 12. Defaults to 1.'),
        v.metadata({ examples: [2] }),
      ),
    ),
    cycle_start_on: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The start date of one cycle; all other cycles line up with it. Defaults to the Monday of the current week (UTC). No earlier than today minus (7 x `cycle_length_weeks` - 1) days.',
        ),
        v.metadata({ examples: ['2026-11-02'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CommandTeamspaceCreateRequest' }),
)

export type CommandTeamspaceCreateRequest = v.InferOutput<
  typeof CommandTeamspaceCreateRequestSchema
>

export const CommandTeamspaceUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the teamspace, 1 to 200 characters.'),
        v.metadata({ examples: ['Platform'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['Everything the platform team is working on.'] }),
      ),
      html_description: v.pipe(
        v.string(),
        v.description(
          "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['<body>Everything the platform team is working on.</body>'] }),
      ),
      ticket_prefix: v.pipe(
        v.string(),
        v.description(
          "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Changing it changes the prefix of every existing ticket ID in the teamspace; the numbers stay the same.",
        ),
        v.metadata({ examples: ['CODE'] }),
      ),
      cycle_length_weeks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The length of each cycle in weeks, 1 to 12. When only `cycle_length_weeks` changes, the current start date is kept and, if the cycle it starts no longer includes today, moved forward by whole cycles.',
        ),
        v.metadata({ examples: [2] }),
      ),
      cycle_start_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The start date of one cycle; all other cycles line up with it. No earlier than today minus (7 x `cycle_length_weeks` - 1) days, so the cycle it starts includes today or begins later.',
        ),
        v.metadata({ examples: ['2026-11-02'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CommandTeamspaceUpdateRequest' }),
)

export type CommandTeamspaceUpdateRequest = v.InferOutput<
  typeof CommandTeamspaceUpdateRequestSchema
>

export const CommandTicketResponseSchema = v.pipe(
  v.intersect([
    CommandTicketCompactSchema,
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description("The ticket's description as plain text."),
          v.metadata({ examples: ['Return the full ticket object.'], readOnly: true }),
        ),
        html_description: v.pipe(
          v.string(),
          v.description(
            "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text).",
          ),
          v.metadata({ examples: ['<body>Return the full ticket object.</body>'], readOnly: true }),
        ),
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description(
              'The workspace the ticket belongs to, which is the workspace of its teamspace and releases.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        teamspace: v.intersect([
          CommandTeamspaceCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'The teamspace the ticket belongs to. `null` when the ticket is only in releases.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        type: v.pipe(
          v.nullable(v.picklist(['feature', 'bug', 'chore'])),
          v.description("The ticket's type."),
          v.metadata({ examples: ['feature'], readOnly: true }),
        ),
        size: v.pipe(
          v.nullable(v.picklist(['s', 'm', 'l', 'xl'])),
          v.description(
            "[Opt In](/docs/inputoutput-options). The ticket's size, or `null` when the ticket has no size.",
          ),
          v.metadata({ examples: ['m'], readOnly: true }),
        ),
        work_stage: v.intersect([
          CommandWorkStageCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              "The ticket's work stage, one of its teamspace's work stages. `null` when the ticket has no teamspace.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        is_completed: v.pipe(
          v.boolean(),
          v.description(
            "`true` when the ticket's work stage is in the completed or canceled category.",
          ),
          v.metadata({ examples: [false], readOnly: true }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "The time at which the ticket was completed, or `null` if it isn't completed.",
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        assignee: v.intersect([
          UserCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description('The user the ticket is assigned to.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        labels: v.pipe(
          v.array(CommandLabelCompactSchema),
          v.description(
            "[Opt In](/docs/inputoutput-options). The ticket's labels, from its teamspace's labels. Empty for a ticket without a teamspace. Set them on create with `labels` in the request body, and change them later with `/labels/add` and `/labels/remove`.",
          ),
          v.metadata({ readOnly: true }),
        ),
        releases: v.pipe(
          v.array(CommandReleaseCompactSchema),
          v.description('The releases the ticket belongs to.'),
          v.metadata({ readOnly: true }),
        ),
        dependencies: v.pipe(
          v.array(
            v.union([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]),
          ),
          v.description(
            '[Opt In](/docs/inputoutput-options). What this ticket waits on: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependencies` and `/tasks/{task_gid}/removeDependencies`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        dependents: v.pipe(
          v.array(
            v.union([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]),
          ),
          v.description(
            '[Opt In](/docs/inputoutput-options). What waits on this ticket: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependents` and `/tasks/{task_gid}/removeDependents`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        todos: v.pipe(
          v.array(CommandTodoCompactSchema),
          v.description("The ticket's to-dos, in the order the ticket shows them."),
          v.metadata({ readOnly: true }),
        ),
        delegated_coding_agents: v.pipe(
          v.array(CommandCodingAgentCompactSchema),
          v.description(
            "[Opt In](/docs/inputoutput-options). Coding agents the ticket or one of its to-dos was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
          ),
          v.metadata({ readOnly: true }),
        ),
        coding_agent_sessions: v.pipe(
          v.array(CommandCodingAgentSessionCompactSchema),
          v.description(
            "[Opt In](/docs/inputoutput-options). Coding agent sessions started on the ticket or one of its to-dos that aren't archived, newest first.",
          ),
          v.metadata({ readOnly: true }),
        ),
        code_changes: v.pipe(
          v.array(CommandCodeChangeSchema),
          v.description(
            '[Opt In](/docs/inputoutput-options). Pull requests and merge requests linked to the ticket by a code hosting integration. A pull request linked to several tickets appears on each of them.',
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the ticket was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the ticket was last changed.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        permalink_url: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A url that points directly to the ticket in Command. `null` when the ticket has no teamspace.',
          ),
          v.metadata({
            examples: ['https://app.asana.com/1/12345/dev/space/67890/ticket/321654'],
            readOnly: true,
          }),
        ),
        predicted_start_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            "[Opt In](/docs/inputoutput-options). The day Command's forecast expects work on the ticket to start, or `null` when there's no forecast.",
          ),
          v.metadata({ examples: ['2026-11-02'], readOnly: true }),
        ),
        predicted_completion_on: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            "[Opt In](/docs/inputoutput-options). The day Command's forecast expects the ticket to be completed, or `null` when there's no forecast.",
          ),
          v.metadata({ examples: ['2026-11-13'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CommandTicketResponse' }),
)

export type CommandTicketResponse = v.InferOutput<typeof CommandTicketResponseSchema>

export const CommandTicketCreateRequestSchema = v.pipe(
  v.object({
    silent: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the ticket.'),
      v.metadata({ examples: ['Add the to-do endpoints'] }),
    ),
    teamspace: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The gid of the teamspace to create the ticket in. Send `teamspace`, `releases` or both.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    releases: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "The gids of the releases to add the ticket to. Required when `teamspace` isn't sent. A release that isn't linked to the ticket's teamspace yet gets linked.",
        ),
        v.metadata({ examples: [['12345']] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ticket's description as plain text. Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['Return the full ticket object.'] }),
      ),
    ),
    html_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['<body>Return the full ticket object.</body>'] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['feature', 'bug', 'chore']),
        v.description("The ticket's type. Defaults to `feature`."),
        v.metadata({ examples: ['bug'] }),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.picklist(['s', 'm', 'l', 'xl']),
        v.description("The ticket's size. Needs the workspace's Size field."),
        v.metadata({ examples: ['m'] }),
      ),
    ),
    work_stage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The gid of one of the teamspace's work stages. If omitted, defaults to the teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise.",
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    assignee: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Gids of the teamspace's labels to put on the ticket. Needs a teamspace."),
        v.metadata({ examples: [['12345']] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CommandTicketCreateRequest' }),
)

export type CommandTicketCreateRequest = v.InferOutput<typeof CommandTicketCreateRequestSchema>

export const CommandTicketLabelsRequestSchema = v.pipe(
  v.object({
    labels: v.pipe(
      v.array(v.string()),
      v.description('The gids of the labels.'),
      v.metadata({ examples: [['12345', '67890']] }),
    ),
  }),
  v.metadata({ ref: 'CommandTicketLabelsRequest' }),
)

export type CommandTicketLabelsRequest = v.InferOutput<typeof CommandTicketLabelsRequestSchema>

export const CommandTicketUpdateRequestSchema = v.pipe(
  v.object({
    silent: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the ticket.'),
        v.metadata({ examples: ['Add the to-do endpoints'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ticket's description as plain text. Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['Return the full ticket object.'] }),
      ),
    ),
    html_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
        ),
        v.metadata({ examples: ['<body>Return the full ticket object.</body>'] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['feature', 'bug', 'chore']),
        v.description("The ticket's type."),
        v.metadata({ examples: ['bug'] }),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.nullable(v.picklist(['s', 'm', 'l', 'xl'])),
        v.description("The ticket's size. `null` clears it. Needs the workspace's Size field."),
        v.metadata({ examples: ['m'] }),
      ),
    ),
    work_stage: v.optional(
      v.pipe(
        v.string(),
        v.description("The gid of one of the ticket's teamspace work stages."),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    assignee: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the ticket.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    teamspace: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The gid of the teamspace to put the ticket in, or `null` to take the ticket out of its teamspace. Moving a ticket to another teamspace sets its work stage to the new teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise. An explicit `work_stage` in the same request takes precedence. `null` needs the ticket to be in at least one release.",
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CommandTicketUpdateRequest' }),
)

export type CommandTicketUpdateRequest = v.InferOutput<typeof CommandTicketUpdateRequestSchema>

export const CommandTodoCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the to-do.'),
      v.metadata({ examples: ['Write the tests'] }),
    ),
    assignee: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    insert_before: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A to-do of the ticket to insert the new to-do before. Send `insert_before` or `insert_after`, not both. Without either, the to-do goes at the end of the ticket's to-dos.",
        ),
        v.metadata({ examples: ['124816'] }),
      ),
    ),
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A to-do of the ticket to insert the new to-do after. Send `insert_before` or `insert_after`, not both.',
        ),
        v.metadata({ examples: ['987654'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CommandTodoCreateRequest' }),
)

export type CommandTodoCreateRequest = v.InferOutput<typeof CommandTodoCreateRequestSchema>

export const CommandTodoUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the to-do.'),
        v.metadata({ examples: ['Write the tests'] }),
      ),
      assignee: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the to-do.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      is_completed: v.pipe(
        v.boolean(),
        v.description('`true` completes the to-do, `false` reopens it.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CommandTodoUpdateRequest' }),
)

export type CommandTodoUpdateRequest = v.InferOutput<typeof CommandTodoUpdateRequestSchema>

export const CommandTodoResponseSchema = v.pipe(
  v.intersect([
    CommandTodoCompactSchema,
    v.partial(
      v.object({
        workspace: v.intersect([
          WorkspaceCompactSchema,
          v.pipe(
            v.object({}),
            v.description("The workspace the to-do belongs to, which is its ticket's workspace."),
            v.metadata({ readOnly: true }),
          ),
        ]),
        ticket: v.intersect([
          CommandTicketCompactSchema,
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'The ticket the to-do belongs to. `null` when the to-do has no ticket you can see, for example because the ticket is in the trash.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        assignee: v.intersect([
          UserCompactSchema,
          v.pipe(v.nullable(v.object({})), v.description('The user the to-do is assigned to.')),
        ]),
        is_completed: v.pipe(
          v.boolean(),
          v.description('Whether the to-do is done.'),
          v.metadata({ examples: [false] }),
        ),
        completed_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "The time at which the to-do was completed, or `null` if it isn't completed.",
          ),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        delegated_coding_agents: v.pipe(
          v.array(CommandCodingAgentCompactSchema),
          v.description(
            "[Opt In](/docs/inputoutput-options). Coding agents the to-do was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the to-do was created.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
        modified_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the to-do was last changed.'),
          v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CommandTodoResponse' }),
)

export type CommandTodoResponse = v.InferOutput<typeof CommandTodoResponseSchema>

export const FieldsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const PrettyParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === '' ? undefined : input)),
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
    v.maxValue(100),
  ),
)
export const SearchLimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
    v.maxValue(100),
  ),
)
export const OffsetParamsSchema = resolver(v.string())
export const ArchivedQueryParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const AccessRequestGidParamsSchema = resolver(v.string())
export const AgentPathGidParamsSchema = resolver(v.string())
export const AttachmentPathGidParamsSchema = resolver(v.string())
export const BudgetPathGidParamsSchema = resolver(v.string())
export const CustomFieldPathGidParamsSchema = resolver(v.string())
export const CustomIdParamsSchema = resolver(v.string())
export const CustomTypeGidParamsSchema = resolver(v.string())
export const CustomTypeQueryParamParamsSchema = resolver(v.string())
export const GoalPathGidParamsSchema = resolver(v.string())
export const GoalRelationshipPathGidParamsSchema = resolver(v.string())
export const JobPathGidParamsSchema = resolver(v.string())
export const MembershipPathGidParamsSchema = resolver(v.string())
export const OrganizationExportPathGidParamsSchema = resolver(v.string())
export const ProjectBriefPathGidParamsSchema = resolver(v.string())
export const ProjectPathGidParamsSchema = resolver(v.string())
export const ProjectQueryParamParamsSchema = resolver(v.string())
export const ProjectTemplatePathGidParamsSchema = resolver(v.string())
export const ProjectMembershipPathGidParamsSchema = resolver(v.string())
export const ProjectPortfolioSettingPathGidParamsSchema = resolver(v.string())
export const ProjectStatusPathGidParamsSchema = resolver(v.string())
export const RatePathGidParamsSchema = resolver(v.string())
export const StatusUpdatePathGidParamsSchema = resolver(v.string())
export const PortfolioPathGidParamsSchema = resolver(v.string())
export const PortfolioMembershipPathGidParamsSchema = resolver(v.string())
export const PortfolioQueryParamParamsSchema = resolver(v.string())
export const RuleTriggerPathGidParamsSchema = resolver(v.string())
export const SectionPathGidParamsSchema = resolver(v.string())
export const StoryPathGidParamsSchema = resolver(v.string())
export const TargetQueryParamParamsSchema = resolver(v.string())
export const TagPathGidParamsSchema = resolver(v.string())
export const TaskPathGidParamsSchema = resolver(v.string())
export const TaskTemplatePathGidParamsSchema = resolver(v.string())
export const TeamPathGidParamsSchema = resolver(v.string())
export const TeamQueryParamParamsSchema = resolver(v.string())
export const TeamMembershipPathGidParamsSchema = resolver(v.string())
export const ReleasePathGidParamsSchema = resolver(v.string())
export const TeamspacePathGidParamsSchema = resolver(v.string())
export const CodingAgentSessionPathGidParamsSchema = resolver(v.string())
export const LabelPathGidParamsSchema = resolver(v.string())
export const TicketPathGidParamsSchema = resolver(v.string())
export const TimePeriodPathGidParamsSchema = resolver(v.string())
export const TimeTrackingCategoryPathGidParamsSchema = resolver(v.string())
export const TimeTrackingEntryPathGidParamsSchema = resolver(v.string())
export const TimesheetApprovalStatusPathGidParamsSchema = resolver(v.string())
export const TodoPathGidParamsSchema = resolver(v.string())
export const UserQueryParamParamsSchema = resolver(v.string())
export const UserPathGidParamsSchema = resolver(v.string())
export const UserTaskListPathGidParamsSchema = resolver(v.string())
export const WebhookPathGidParamsSchema = resolver(v.string())
export const WorkspacePathGidParamsSchema = resolver(v.string())
export const WorkspaceQueryParamParamsSchema = resolver(v.string())
export const WorkspaceMembershipPathGidParamsSchema = resolver(v.string())
export const AuditLogStartAtParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const AuditLogEndAtParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const AuditLogEventTypeParamsSchema = resolver(v.string())
export const AuditLogActorTypeParamsSchema = resolver(
  v.picklist(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator']),
)
export const AuditLogActorGidParamsSchema = resolver(v.string())
export const AuditLogResourceGidParamsSchema = resolver(v.string())
export const CompletedSinceParamsSchema = resolver(v.string())
export const StoryResourceSubtypeParamsSchema = resolver(v.literal('comment_added'))
export const StorySortAscendingParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)
export const StoryCreatedAfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const MemberParamsSchema = resolver(v.string())
export const MessagePathGidParamsSchema = resolver(v.string())
export const OooEntryPathGidParamsSchema = resolver(v.string())
export const AllocationPathGidParamsSchema = resolver(v.string())
export const RolePathGidParamsSchema = resolver(v.string())
export const TablePathGidParamsSchema = resolver(v.string())
export const RecordPathGidParamsSchema = resolver(v.string())
export const AiStudioStartAtParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const AiStudioEndAtParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const AiStudioSeatStateParamsSchema = resolver(v.picklist(['active', 'revoked']))
export const AiStudioDivisionGidParamsSchema = resolver(v.string())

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
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const BadRequestResponse = {
  description:
    'This usually occurs because of a missing or malformed parameter. Check the documentation and the syntax of your request and try again.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const UnauthorizedResponse = {
  description:
    'A valid authentication token was not provided with the request, so the API could not associate a user with the request.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const PaymentRequiredResponse = {
  description:
    'The request was valid, but the queried object or object mutation specified in the request is above your current premium level.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ForbiddenResponse = {
  description:
    'The authentication and request syntax was valid but the server is refusing to complete the request. This can happen if you try to read or write to objects or properties that the user does not have access to.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const NotFoundResponse = {
  description:
    'Either the request method and path supplied do not specify a known action in the API, or the object specified by the request does not exist.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ConflictResponse = {
  description:
    'The request could not be completed because it conflicts with the current state of the target resource.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const TooManyRequestsResponse = {
  description:
    'You have exceeded one of the enforced rate limits in the API. See the [documentation on rate limiting](https://developers.asana.com/docs/#rate-limits) for more information.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const InternalServerErrorResponse = {
  description:
    'There was a problem on Asana’s end. In the event of a server error the response body should contain an error phrase. These phrases can be used by Asana support to quickly look up the incident that caused the server error. Some errors are due to server load, and will not supply an error phrase.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const BadGatewayResponse = {
  description: "There is an issue between the load balancers and Asana's API.",
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ServiceUnavailableResponse = {
  description:
    'Either the upstream service is unavailable to the API, or the API has been intentionally shut off.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const GatewayTimeoutResponse = {
  description: 'This request took too long to complete.',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
