import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AgentCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type("'asana_teammate'").describe(
    'The subtype of the agent. `asana_teammate` is an Asana-built teammate.',
  ),
  'name?': type('string').describe('The display name of the agent.'),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type AgentCompact = typeof AgentCompactSchema.infer

export const WorkspaceCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the workspace.'),
}).describe(
  'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
)

export type WorkspaceCompact = typeof WorkspaceCompactSchema.infer

export const AgentResponseSchema = type(AgentCompactSchema).and(
  type({
    'description?': type('string | null').describe('A brief description of what the agent does.'),
    'behavior_guidance?': type('string | null').describe("A description of the agent's behavior."),
    workspace: type(WorkspaceCompactSchema)
      .and(type({}))
      .describe('The workspace this agent is instantiated within.'),
    'photo?': type(
      type({
        'image_21x21?': type('string.url').describe('PNG image at 21x21 pixels.'),
        'image_27x27?': type('string.url').describe('PNG image at 27x27 pixels.'),
        'image_36x36?': type('string.url').describe('PNG image at 36x36 pixels.'),
        'image_60x60?': type('string.url').describe('PNG image at 60x60 pixels.'),
        'image_128x128?': type('string.url').describe('PNG image at 128x128 pixels.'),
        'image_1024x1024?': type('string.url').describe('JPEG image at 1024x1024 pixels.'),
      }),
    )
      .or('null')
      .describe("A map of the agent's avatar image in various sizes, or null if no photo is set."),
  }),
)

export type AgentResponse = typeof AgentResponseSchema.infer

export const AllocationBaseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The localized day on which the allocation starts.'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The localized day on which the allocation ends.'),
  'effort?': type(
    type({
      'type?': type("'hours' | 'percent'").describe(
        'The units used for tracking effort on an allocation, either "hours" or "percent".',
      ),
      'value?': type('number').describe('The numeric effort value on the allocation.'),
    }),
  )
    .or('null')
    .describe(
      'The amount of time associated with the allocation, represented as a percentage or number of hours.',
    ),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type AllocationBase = typeof AllocationBaseSchema.infer

export const UserCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe(
    "*Read-only except when same user as requester*. The user's name.",
  ),
}).describe(
  'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
)

export type UserCompact = typeof UserCompactSchema.infer

export const ProjectCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe(
    'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
  ),
  'resource_subtype?': type("'default_project' | 'custom'").describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
  ),
}).describe(
  'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
)

export type ProjectCompact = typeof ProjectCompactSchema.infer

export const AllocationResponseSchema = type(AllocationBaseSchema).and(
  type({
    'assignee?': type(UserCompactSchema).and(
      type({ 'name?': type('string').describe('The name of allocation resource.') }).describe(
        'The user or placeholder assigned to the allocation.',
      ),
    ),
    'created_by?': UserCompactSchema.describe('The user who created the allocation.'),
    'parent?': ProjectCompactSchema.describe('The project the allocation is on.'),
    'resource_subtype?': type('string').describe('The subtype of the allocation.'),
  }),
)

export type AllocationResponse = typeof AllocationResponseSchema.infer

export const AllocationRequestSchema = type(AllocationBaseSchema).and(
  type({
    'assignee?': type('string').describe(
      'Globally unique identifier for the user or placeholder assigned to the allocation.',
    ),
    'parent?': type('string').describe(
      'Globally unique identifier for the project the allocation is on.',
    ),
  }),
)

export type AllocationRequest = typeof AllocationRequestSchema.infer

export const EnumOptionSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the enum option.'),
  'enabled?': type('boolean').describe(
    'Whether or not the enum option is a selectable value for the custom field.',
  ),
  'color?': type('string').describe('The color of the enum option. Defaults to `none`.'),
}).describe(
  'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
)

export type EnumOption = typeof EnumOptionSchema.infer

export const CustomFieldCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the custom field.'),
  'type?': type(
    "'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people' | 'reference'",
  ).describe(
    '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
  ),
  'enum_options?': type(EnumOptionSchema)
    .array()
    .describe(
      '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
    ),
  'enabled?': type('boolean').describe(
    '*Conditional*. This field applies only to [custom field values](/docs/custom-fields-guide#/accessing-custom-field-values-on-tasks-or-projects) and is not available for [custom field definitions](/docs/custom-fields-guide#/accessing-custom-field-definitions).\nDetermines if the custom field is enabled or not. For more details, see the [Custom Fields documentation](/docs/custom-fields-guide#/enabled-and-disabled-values).',
  ),
  'representation_type?': type(
    "'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people' | 'formula' | 'custom_id' | 'reference'",
  ).describe('This field tells the type of the custom field.'),
  'id_prefix?': type('string | null').describe(
    'This field is the unique custom ID string for the custom field.',
  ),
  'input_restrictions?': type(
    type("'task' | 'project' | 'portfolio' | 'goal' | 'team' | 'record'").describe(
      '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
    ),
  ).array(),
  'is_formula_field?': type('boolean').describe(
    '*Conditional*. This flag describes whether a custom field is a formula custom field.',
  ),
  'is_lookup_field?': type('boolean').describe(
    '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
  ),
  'date_value?': type(
    type({
      'date?': type('string').describe('A string representing the date in YYYY-MM-DD format.'),
      'date_time?': type('string').describe(
        'A string representing the date in ISO 8601 format. If no time value is selected, the value of `date-time` will be `null`.',
      ),
    }),
  )
    .or('null')
    .describe(
      '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
    ),
  'enum_value?': type(EnumOptionSchema).and(
    type(type({}))
      .or('null')
      .describe(
        '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
      ),
  ),
  'multi_enum_values?': type(EnumOptionSchema)
    .array()
    .describe(
      '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
    ),
  'number_value?': type('number | null').describe(
    '*Conditional*. This number is the value of a `number` custom field.',
  ),
  'text_value?': type('string | null').describe(
    '*Conditional*. This string is the value of a `text` custom field.',
  ),
  'display_value?': type('string | null').describe(
    "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
  ),
}).describe(
  'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [custom fields](/reference/custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
)

export type CustomFieldCompact = typeof CustomFieldCompactSchema.infer

export const CustomFieldBaseSchema = type(CustomFieldCompactSchema).and(
  type({
    'description?': type('string').describe(
      '[Opt In](/docs/inputoutput-options). The description of the custom field.',
    ),
    'enum_options?': type(EnumOptionSchema)
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
      ),
    'precision?': type('number.integer').describe(
      'Only relevant for custom fields of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
    ),
    'format?': type(
      "'currency' | 'identifier' | 'percentage' | 'custom' | 'duration' | 'none'",
    ).describe('The format of this custom field.'),
    'currency_code?': type('string | null').describe(
      'ISO 4217 currency code to format this custom field. This will be null if the `format` is not `currency`.',
    ),
    'custom_label?': type('string | null').describe(
      'This is the string that appears next to the custom field value. This will be null if the `format` is not `custom`.',
    ),
    'custom_label_position?': type("'prefix' | 'suffix' | null").describe(
      'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
    ),
    'is_global_to_workspace?': type('boolean').describe(
      'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
    ),
    'has_notifications_enabled?': type('boolean').describe(
      '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
    ),
    'asana_created_field?': type(
      type.enumerated(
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
      ),
    )
      .or('null')
      .describe(
        '*Conditional*. A unique identifier to associate this field with the template source of truth.',
      ),
  }),
)

export type CustomFieldBase = typeof CustomFieldBaseSchema.infer

export const CustomFieldRequestSchema = type(CustomFieldBaseSchema).and(
  type({
    workspace: type('string').describe('*Create-Only* The workspace to create a custom field in.'),
    'owned_by_app?': type('boolean').describe(
      '*Allow-listed*. Instructs the API that this Custom Field is app-owned. This parameter is allow-listed to specific apps at this point in time. For apps that are not allow-listed, providing this parameter will result in a `403 Forbidden`.',
    ),
    'people_value?': type(
      type('string').describe(
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      ),
    )
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs, emails, or the string "me", reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
      ),
    'reference_value?': type(type('string').describe('The GID of an object.'))
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `reference`. This array of GIDs reflects the objects to be written to a `reference` custom field. Note that *write* operations will replace existing objects (if any) in the custom field with the objects specified in this array.',
      ),
  }),
)

export type CustomFieldRequest = typeof CustomFieldRequestSchema.infer

export const CustomFieldCreateRequestSchema = type(CustomFieldRequestSchema).and(
  type({
    resource_subtype: type(
      "'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people' | 'reference'",
    ).describe('The type of the custom field. Must be one of the given values.'),
  }),
)

export type CustomFieldCreateRequest = typeof CustomFieldCreateRequestSchema.infer

export const AddCustomFieldSettingRequestSchema = type({
  custom_field: type(
    type('string').describe('The custom field to associate with this container.'),
  ).or(CustomFieldCreateRequestSchema),
  'is_important?': type('boolean').describe(
    'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
  ),
  'insert_before?': type('string').describe(
    'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  'insert_after?': type('string').describe(
    'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
})

export type AddCustomFieldSettingRequest = typeof AddCustomFieldSettingRequestSchema.infer

export const AddFollowersRequestSchema = type({
  followers: type('string').describe(
    'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  ),
})

export type AddFollowersRequest = typeof AddFollowersRequestSchema.infer

export const AddMembersRequestSchema = type({
  members: type('string').describe(
    'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  ),
})

export type AddMembersRequest = typeof AddMembersRequestSchema.infer

export const AsanaNamedResourceSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the object.'),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type AsanaNamedResource = typeof AsanaNamedResourceSchema.infer

export const AsanaResourceSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type AsanaResource = typeof AsanaResourceSchema.infer

export const AttachmentCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the file.'),
  'resource_subtype?': type('string').describe(
    'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
  ),
}).describe(
  "An *attachment* object represents any file attached to a task in Asana, whether it's an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.",
)

export type AttachmentCompact = typeof AttachmentCompactSchema.infer

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = typeof AttachmentBaseSchema.infer

export const AttachmentRequestSchema = type({
  'resource_subtype?': type("'asana' | 'external'").describe(
    'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
  ),
  'file?': type('File').describe('Required for `asana` attachments.\n'),
  parent: type('string').describe(
    'Required identifier of the parent task, project, or project_brief, as a string.\n',
  ),
  'url?': type('string').describe(
    'The URL of the external resource being attached. Required for attachments of type `external`.\n',
  ),
  'name?': type('string').describe(
    'The name of the external resource being attached. Required for attachments of type `external`.\n',
  ),
  'connect_to_app?': type('boolean').describe(
    '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
  ),
})

export type AttachmentRequest = typeof AttachmentRequestSchema.infer

export const TaskCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the task.'),
  'resource_subtype?': type("'default_task' | 'milestone' | 'approval' | 'custom'").describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
  ),
  'created_by?': type({
    'gid?': type('string').describe('Globally unique identifier of the resource.'),
    'resource_type?': type('string').describe('The type of resource.'),
  }).describe(
    '[Opt In](/docs/inputoutput-options). A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
  ),
}).describe('The *task* is the basic object around which many operations in Asana are centered.')

export type TaskCompact = typeof TaskCompactSchema.infer

export const AttachmentResponseSchema = type(AttachmentCompactSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'download_url?': type('string.url | null').describe(
      'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
    ),
    'permanent_url?': type('string.url | null').describe(
      'A stable URL for accessing the attachment through the Asana web application. This URL redirects to the file download location (e.g., an S3 link) if the user is authenticated and authorized to view the parent object (e.g., a task). Unauthorized users will receive a `403 Forbidden` response. This link is persistent and does not expire, but requires an active session to resolve.',
    ),
    'host?': type('string').describe(
      'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
    ),
    'parent?': type(TaskCompactSchema).and(
      type(
        type({
          'resource_subtype?': type('string | null').describe(
            'The resource subtype of the parent resource that the filter applies to.',
          ),
        }),
      )
        .or('null')
        .describe('The task this attachment is attached to.'),
    ),
    'size?': type('number.integer').describe(
      'The size of the attachment in bytes. Only present when the `resource_subtype` is `asana`.',
    ),
    'view_url?': type('string.url | null').describe(
      'The URL where the attachment can be viewed, which may be friendlier to users in a browser than just directing them to a raw file. May be null if no view URL exists for the service.',
    ),
    'connected_to_app?': type('boolean').describe(
      'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
    ),
  }),
)

export type AttachmentResponse = typeof AttachmentResponseSchema.infer

export const AuditLogEventActorSchema = type({
  'actor_type?': type(
    "'user' | 'asana' | 'asana_support' | 'anonymous' | 'external_administrator' | 'data_retention_policy'",
  ).describe(
    'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, `external_administrator`, or `data_retention_policy`.',
  ),
  'gid?': type('string').describe('Globally unique identifier of the actor, if it is a user.'),
  'name?': type('string').describe('The name of the actor, if it is a user.'),
  'email?': type('string').describe('The email of the actor, if it is a user.'),
}).describe('The entity that triggered the event. Will typically be a user.')

export type AuditLogEventActor = typeof AuditLogEventActorSchema.infer

export const AuditLogEventResourceSchema = type({
  'resource_type?': type('string').describe('The type of resource.'),
  'resource_subtype?': type('string').describe(
    'The subtype of resource. Most resources will not have a subtype.',
  ),
  'gid?': type('string').describe('Globally unique identifier of the resource.'),
  'name?': type('string | null').describe('The name of the resource.'),
  'email?': type('string').describe('The email of the resource, if applicable.'),
}).describe('The primary object that was affected by this event.')

export type AuditLogEventResource = typeof AuditLogEventResourceSchema.infer

export const AuditLogEventDetailsSchema = type({
  'old_value?': type('string | null').describe(
    'The previous value of the field that was modified in the audited event.',
  ),
  'new_value?': type('string | null').describe(
    'The new value after the modification in the audited event.',
  ),
  'group?': type('unknown').describe(
    'The division or organizational unit where the event occurred. Primarily used to scope role change events (e.g., `user_division_admin_role_changed`), but may appear in other contexts involving group-level changes.',
  ),
  'saml_response?': type('string | null').describe(
    'The response received from the IdP when a user logs in with SAML SSO. Present on `user_login_failed` and `user_login_succeeded` events.',
  ),
  '+': 'delete',
}).describe('Event specific details. The schema will vary depending on the `event_type`.')

export type AuditLogEventDetails = typeof AuditLogEventDetailsSchema.infer

export const AuditLogEventContextSchema = type({
  'context_type?': type(
    "'web' | 'desktop' | 'mobile' | 'asana_support' | 'asana' | 'email' | 'api'",
  ).describe(
    'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
  ),
  'api_authentication_method?': type(
    "'cookie' | 'oauth' | 'personal_access_token' | 'service_account'",
  ).describe(
    'The authentication method used in the context of an API request.\nOnly present if the `context_type` is `api`. Can be one of `cookie`, `oauth`, `personal_access_token`, or `service_account`.',
  ),
  'client_ip_address?': type('string').describe(
    'The IP address of the client that initiated the event, if applicable.',
  ),
  'user_agent?': type('string').describe(
    'The user agent of the client that initiated the event, if applicable.',
  ),
  'oauth_app_name?': type('string').describe(
    'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
  ),
  'rule_name?': type('string').describe(
    'The name of the automation rule that initiated the event.',
  ),
  'on_behalf_of_user_id?': type('number.integer').describe(
    'The ID of the user who requested a change via support.',
  ),
}).describe('The context from which this event originated.')

export type AuditLogEventContext = typeof AuditLogEventContextSchema.infer

export const AuditLogEventSchema = type({
  'gid?': type('string').describe(
    'Globally unique identifier of the `AuditLogEvent`, as a string.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the event was created.'),
  'event_type?': type('string').describe('The type of the event.'),
  'event_category?': type('string').describe('The category that this `event_type` belongs to.'),
  'actor?': AuditLogEventActorSchema,
  'resource?': AuditLogEventResourceSchema,
  'details?': AuditLogEventDetailsSchema,
  'context?': AuditLogEventContextSchema,
}).describe(
  'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/audit-log-events#supported-audit-log-events) for more details.',
)

export type AuditLogEvent = typeof AuditLogEventSchema.infer

export const BatchRequestActionSchema = type({
  relative_path: type('string').describe(
    'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
  ),
  method: type("'get' | 'post' | 'put' | 'delete' | 'patch' | 'head'").describe(
    'The HTTP method you wish to emulate for the action.',
  ),
  'data?': type({}).describe(
    'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
  ),
  'options?': type({
    'limit?': type('number.integer').describe('Pagination limit for the request.'),
    'offset?': type('number.integer').describe('Pagination offset for the request.'),
    'fields?': type('string[]').describe('The fields to retrieve in the request.'),
  }).describe(
    'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
  ),
}).describe('An action object for use in a batch request.')

export type BatchRequestAction = typeof BatchRequestActionSchema.infer

export const BatchRequestSchema = type({
  'actions?': type(BatchRequestActionSchema).array(),
}).describe('A request object for use in a batch request.')

export type BatchRequest = typeof BatchRequestSchema.infer

export const BatchResponseSchema = type({
  'status_code?': type('number.integer').describe(
    'The HTTP status code that the invoked endpoint returned.',
  ),
  'headers?': type({}).describe(
    'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
  ),
  'body?': type({}).describe('The JSON body that the invoked endpoint returned.'),
}).describe('A response object returned from a batch request.')

export type BatchResponse = typeof BatchResponseSchema.infer

export const BudgetCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'budget_type?': type("'cost' | 'time'").describe(
    'The type of the budget, in "cost" or "time". The value of this property will dictate how the corresponding values for actual, estimate, and total are interpreted.',
  ),
}).describe('A *budget* object represents a budget for a given parent.')

export type BudgetCompact = typeof BudgetCompactSchema.infer

export const BudgetEstimateRequestSchema = type({
  'billable_status_filter?': type("'billable' | 'non_billable' | 'any'").describe(
    'Billable status filter applied to the estimate when `source` is `tasks`. Ignored when `source` is `capacity_plans` or `none`. When not provided, defaults to `billable`.',
  ),
  'source?': type("'none' | 'tasks' | 'capacity_plans'").describe(
    'The data source for the estimate. `tasks`: use task-level estimated time attributed to the parent. `capacity_plans`: use capacity plan estimates attributed to the parent. `none`: disables the estimate; only valid when `enabled` is `false`. When `enabled` is `true`, `source` must not be `none`.',
  ),
  'enabled?': type('boolean').describe(
    'Controls whether the estimate is displayed in the budget. This flag primarily affects UI presentation and the response payload. When `false` (and `source` is `none`), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
  ),
}).describe(
  'Defines how the estimate portion of a budget is configured. This object controls whether the estimate is enabled, what data source it uses, and which tasks (by billable status) are included in calculating the estimate value. When disabled (enabled: false and source: none), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
)

export type BudgetEstimateRequest = typeof BudgetEstimateRequestSchema.infer

export const BudgetEstimateResponseSchema = type(BudgetEstimateRequestSchema).and(
  type({
    'units?': type('string').describe(
      'The units of the estimate value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `source` is `none` and `enabled` is `false`, this field will be `null`.',
    ),
    'value?': type('number').describe(
      'The aggregated estimate value for the budget. This value is computed based on the selected `source` and, when `source` is `tasks`, the specified `billable_status_filter`. When `budget_type` is `time`, represents the aggregated estimated minutes on the parent. When `budget_type` is `cost`, represents the aggregated estimated cost on the parent (estimated time x resource rate). When `source` is `none` and `enabled` is `false`, this field will be `null`.',
    ),
  }).describe(
    'Represents the computed estimate portion of a budget. This object includes the calculated estimate value and its corresponding units. The estimate reflects aggregated data from the configured source, and when source is tasks, the specified billable_status_filter determines which tasks contribute. When disabled (enabled: false and source: none), both value and units will be null.',
  ),
)

export type BudgetEstimateResponse = typeof BudgetEstimateResponseSchema.infer

export const BudgetActualRequestSchema = type({
  'billable_status_filter?': type("'billable' | 'non_billable' | 'any'").describe(
    'Billable status filter applied to time tracking entries contributing to the actual value. Determines which entries are included in aggregation. When not provided, defaults to `billable`.',
  ),
}).describe(
  'Defines the configuration of the actual portion of a budget. The actual value represents aggregated time tracking data attributed to the budget’s parent. This object controls which time entries are included based on their billable status. When no entries match the selected filter, the value will be 0.',
)

export type BudgetActualRequest = typeof BudgetActualRequestSchema.infer

export const BudgetActualResponseSchema = type(BudgetActualRequestSchema).and(
  type({
    'value?': type('number').describe(
      'The aggregated actual value for the budget. * When `budget_type` is `time`, represents the total actual minutes from time tracking entries. * When `budget_type` is `cost`, represents the total actual cost, computed as (actual time × resource rate).',
    ),
    'units?': type('string').describe(
      'The units of the actual value. * When `budget_type` is `time`, units are `"minutes"`. * When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level.',
    ),
  }).describe(
    'Represents the computed actual portion of a budget. The actual value is derived from time tracking entries attributed to the budget’s parent, filtered according to the specified billable_status_filter. When budget_type is time, it represents minutes; when budget_type is cost, it represents total cost (actual time × resource rate). When no applicable entries exist, value will be 0.',
  ),
)

export type BudgetActualResponse = typeof BudgetActualResponseSchema.infer

export const BudgetTotalRequestSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates whether the total value is active and should be displayed in the budget. This flag primarily affects UI presentation and the response payload.',
  ),
  'value?': type('number').describe(
    "The user-set value for the total budget. When `budget_type` is `time`, represents minutes. When `budget_type` is `cost`, represents the monetary amount in the domain's currency. This value is stored separately for each `budget_type`, so switching between types preserves each value.",
  ),
}).describe(
  'Defines how the total portion of a budget is configured. The total represents a user-defined target value, not an aggregated one. This object specifies whether the total is displayed and the current value for the selected budget_type.',
)

export type BudgetTotalRequest = typeof BudgetTotalRequestSchema.infer

export const BudgetTotalResponseSchema = type(BudgetTotalRequestSchema).and(
  type({
    'units?': type('string').describe(
      'The units of the total value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `enabled` is `false`, this field will be `null`.',
    ),
  }).describe(
    'Represents the configured total portion of a budget. The total value is user-defined and may differ for each budget_type. When budget_type is time, it is expressed in minutes; when budget_type is cost, it is expressed in the domain’s ISO 4217 currency code. When enabled is false, both value and units will be null.',
  ),
)

export type BudgetTotalResponse = typeof BudgetTotalResponseSchema.infer

export const BudgetResponseSchema = type(BudgetCompactSchema).and(
  type({
    'estimate?': BudgetEstimateResponseSchema,
    'actual?': BudgetActualResponseSchema,
    'total?': BudgetTotalResponseSchema,
    'parent?': type(ProjectCompactSchema).and(type({})),
  }),
)

export type BudgetResponse = typeof BudgetResponseSchema.infer

export const BudgetRequestSchema = type(BudgetCompactSchema).and(
  type({
    'estimate?': BudgetEstimateRequestSchema,
    'actual?': BudgetActualRequestSchema,
    'total?': BudgetTotalRequestSchema,
    'parent?': type('string').describe(
      'Globally unique ID of the parent object: project. Can only be set on create, immutable thereafter.',
    ),
  }),
)

export type BudgetRequest = typeof BudgetRequestSchema.infer

export const CustomFieldResponseSchema = type(CustomFieldBaseSchema).and(
  type({
    'representation_type?': type(
      "'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people' | 'formula' | 'custom_id' | 'reference'",
    ).describe('This field tells the type of the custom field.'),
    'id_prefix?': type('string | null').describe(
      'This field is the unique custom ID string for the custom field.',
    ),
    'input_restrictions?': type(
      type("'task' | 'project' | 'portfolio' | 'goal' | 'team' | 'record'").describe(
        '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
      ),
    ).array(),
    'is_formula_field?': type('boolean').describe(
      '*Conditional*. This flag describes whether a custom field is a formula custom field.',
    ),
    'is_lookup_field?': type('boolean').describe(
      '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
    ),
    'is_value_read_only?': type('boolean').describe(
      '*Conditional*. This flag describes whether a custom field is read only.',
    ),
    'created_by?': type(UserCompactSchema).or('null'),
    'people_value?': type(UserCompactSchema)
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/reference/users) objects reflects the values of a `people` custom field.',
      ),
    'reference_value?': type(AsanaNamedResourceSchema)
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `reference`. This array of objects reflects the values of a `reference` custom field.',
      ),
    'html_text_value?': type('string | null').describe(
      '*Conditional*. Only relevant for custom fields of type `text`. This is the HTML representation of the text value of a custom field, corresponding to the `text_value` plain-text field. See [rich text](/docs/rich-text#reading-rich-text).',
    ),
    'privacy_setting?': type("'public_with_guests' | 'public' | 'private'").describe(
      'The privacy setting of the custom field. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
    ),
    'default_access_level?': type("'admin' | 'editor' | 'user'").describe(
      "The default access level when inviting new members to the custom field. This isn't applied when the `privacy_setting` is `private`, or the user is a guest. For local fields in a project or portfolio, the user must additionally have permission to modify the container itself.",
    ),
    'resource_subtype?': type(
      "'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people' | 'reference'",
    ).describe('The type of the custom field. Must be one of the given values.\n'),
  }),
)

export type CustomFieldResponse = typeof CustomFieldResponseSchema.infer

export const CustomFieldSettingCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
}).describe(
  'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
)

export type CustomFieldSettingCompact = typeof CustomFieldSettingCompactSchema.infer

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = typeof CustomFieldSettingBaseSchema.infer

export const CustomFieldSettingResponseSchema = type(CustomFieldSettingCompactSchema).and(
  type({
    'project?': type(ProjectCompactSchema).and(
      type({}).describe(
        '*Deprecated: new integrations should prefer the `parent` field.* The id of the project that this custom field settings refers to.',
      ),
    ),
    'is_important?': type('boolean').describe(
      '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a project or portfolio.',
    ),
    'parent?': type(ProjectCompactSchema).and(
      type({}).describe(
        'The parent to which the custom field is applied. This can be a project or portfolio and indicates that the tasks or projects that the parent contains may be given custom field values for this custom field.',
      ),
    ),
    'custom_field?': type(CustomFieldResponseSchema).and(
      type({}).describe('The custom field that is applied to the `parent`.'),
    ),
  }),
)

export type CustomFieldSettingResponse = typeof CustomFieldSettingResponseSchema.infer

export const CustomTypeCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the custom type.'),
  'asana_created_type_identifier?': type(
    "'COMMAND_TICKET' | 'COMMAND_RELEASE' | 'COMMAND_TEAMSPACE' | 'SERVICE_TICKET' | 'SERVICE_CONVERSATION' | 'SERVICE_QUEUE' | null",
  ).describe(
    '*Read-only*. A stable identifier present when this custom type was created by Asana as part of an Asana product (for example, a Command ticket type or a Service queue type). `null` for custom types created by users, and for Asana-created types that do not have a public identifier yet. New values may be added over time as Asana products introduce new types; integrations should tolerate unrecognized values.',
  ),
}).describe(
  '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nCustom Types extend the types of Asana Objects.',
)

export type CustomTypeCompact = typeof CustomTypeCompactSchema.infer

export const CustomTypeBaseSchema = CustomTypeCompactSchema

export type CustomTypeBase = typeof CustomTypeBaseSchema.infer

export const CustomTypeStatusOptionCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the custom type status option.'),
}).describe(
  '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
)

export type CustomTypeStatusOptionCompact = typeof CustomTypeStatusOptionCompactSchema.infer

export const CustomTypeStatusOptionResponseSchema = type(CustomTypeStatusOptionCompactSchema).and(
  type({
    'completion_state?': type('string | null').describe(
      'The completion state the custom type status option corresponds to, all custom types must have one ‘Incomplete’ and ‘Complete’ status option.',
    ),
    'enabled?': type('boolean | null').describe(
      'Whether or not the custom type status option is a selectable value for the custom type.',
    ),
    'color?': type('string | null').describe(
      'The color associated with the custom type status option. Defaults to ‘none’.',
    ),
  }),
)

export type CustomTypeStatusOptionResponse = typeof CustomTypeStatusOptionResponseSchema.infer

export const CustomTypeResponseSchema = type(CustomTypeCompactSchema).and(
  type({
    'status_options?': type(type(CustomTypeStatusOptionResponseSchema).array())
      .or('null')
      .describe('The available options for the custom type.'),
  }),
)

export type CustomTypeResponse = typeof CustomTypeResponseSchema.infer

export const CustomTypeStatusOptionBaseSchema = CustomTypeStatusOptionCompactSchema

export type CustomTypeStatusOptionBase = typeof CustomTypeStatusOptionBaseSchema.infer

export const DependencyTypeRequestSchema = type({})

export type DependencyTypeRequest = typeof DependencyTypeRequestSchema.infer

export const SectionCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe(
    'The name of the section (i.e. the text displayed as the section header).',
  ),
}).describe(
  'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
)

export type SectionCompact = typeof SectionCompactSchema.infer

export const TaskMembershipSchema = type({
  'project?': ProjectCompactSchema,
  'section?': type(SectionCompactSchema).or('null'),
})

export type TaskMembership = typeof TaskMembershipSchema.infer

export const EffectiveTaskMembershipSchema = type(TaskMembershipSchema)
  .and(
    type({
      'is_inherited?': type('boolean').describe(
        'Whether this membership is inherited from an ancestor task (`true`) or is a direct membership (`false`).',
      ),
    }),
  )
  .describe(
    "A task's project membership, indicating whether the membership is direct or inherited from an ancestor task.",
  )

export type EffectiveTaskMembership = typeof EffectiveTaskMembershipSchema.infer

export const EmptyResponseSchema = type({}).describe(
  'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
)

export type EmptyResponse = typeof EmptyResponseSchema.infer

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = typeof EnumOptionBaseSchema.infer

export const EnumOptionInsertRequestSchema = type({
  enum_option: type('string').describe('The gid of the enum option to relocate.'),
  'before_enum_option?': type('string').describe(
    'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
  ),
  'after_enum_option?': type('string').describe(
    'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
  ),
})

export type EnumOptionInsertRequest = typeof EnumOptionInsertRequestSchema.infer

export const EnumOptionRequestSchema = type(EnumOptionSchema).and(
  type({
    'insert_before?': type('string').describe(
      'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
    ),
    'insert_after?': type('string').describe(
      'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
    ),
  }),
)

export type EnumOptionRequest = typeof EnumOptionRequestSchema.infer

export const ErrorSchema = type({
  'message?': type('string').describe(
    'Message providing more detail about the error that occurred, if available.',
  ),
  'help?': type('string').describe(
    'Additional information directing developers to resources on how to address and fix the problem, if available.',
  ),
  'phrase?': type('string').describe(
    "*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana's logs.",
  ),
})

export type Error = typeof ErrorSchema.infer

export const ErrorResponseSchema = type({ 'errors?': type(ErrorSchema).array() }).describe(
  'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
)

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const EventResponseSchema = type({
  'user?': type(UserCompactSchema).and(
    type('unknown').describe('The user who triggered the event.'),
  ),
  'resource?': type(AsanaNamedResourceSchema).and(
    type('unknown').describe(
      'The resource which has triggered the event by being modified in some way.',
    ),
  ),
  'type?': type('string').describe(
    '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
  ),
  'action?': type('string').describe(
    'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
  ),
  'parent?': type(AsanaNamedResourceSchema).and(
    type('unknown').describe(
      'For added/removed events, the parent object that resource was added to or removed from. The parent will be `null` for other event types.',
    ),
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the event occurred.'),
  'change?': type({
    'field?': type('string').describe('The name of the field that has changed in the resource.'),
    'action?': type('string').describe(
      'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
    ),
    'new_value?': type('unknown').describe(
      "*Conditional.* This property is only present when the value of the event's `change.action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
    ),
    'added_value?': type('unknown').describe(
      "*Conditional.* This property is only present when the value of the event's `change.action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
    ),
    'removed_value?': type('unknown').describe(
      "*Conditional.* This property is only present when the value of the event's `change.action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
    ),
  }).describe(
    'Information about the type of change that has occurred. This field is only present when the value of the property `action`, describing the action taken on the **resource**, is `changed`.',
  ),
}).describe(
  "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event's user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
)

export type EventResponse = typeof EventResponseSchema.infer

export const GoalAddSubgoalRequestSchema = type({
  subgoal: type('string').describe('The goal gid to add as subgoal to a parent goal'),
  'insert_before?': type('string').describe(
    'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  'insert_after?': type('string').describe(
    'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
})

export type GoalAddSubgoalRequest = typeof GoalAddSubgoalRequestSchema.infer

export const GoalAddSupportingWorkRequestSchema = type({
  supporting_work: type('string').describe(
    'The project/task/portfolio gid to add as supporting work for a goal',
  ),
})

export type GoalAddSupportingWorkRequest = typeof GoalAddSupportingWorkRequestSchema.infer

export const GoalBaseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the goal.'),
  'html_notes?': type('string').describe(
    'The notes of the goal with formatting as HTML. See [rich text](/docs/rich-text).',
  ),
  'notes?': type('string').describe(
    'Free-form textual information associated with the goal (i.e. its description).',
  ),
  'due_on?': type('string | null').describe(
    'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
  ),
  'start_on?': type('string | null').describe(
    'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
  ),
  'is_workspace_level?': type('boolean').describe(
    '*Conditional*. This property is only present when the `workspace` provided is an organization. Whether the goal belongs to the `workspace` (and is listed as part of the workspace’s goals) or not. If it isn’t a workspace-level goal, it is a team-level goal, and is associated with the goal’s team.',
  ),
  'liked?': type('boolean').describe(
    'True if the goal is liked by the authorized user, false if not.',
  ),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type GoalBase = typeof GoalBaseSchema.infer

export const GoalCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the goal.'),
  'owner?': type(UserCompactSchema).and(type(type({})).or('null')),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type GoalCompact = typeof GoalCompactSchema.infer

export const GoalMetricBaseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type("'number'").describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
  ),
  'precision?': type('number.integer').describe(
    '*Conditional*. Only relevant for goal metrics of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
  ),
  'unit?': type("'none' | 'currency' | 'percentage'").describe(
    'A supported unit of measure for the goal metric, or none.',
  ),
  'currency_code?': type('string | null').describe(
    'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
  ),
  'initial_number_value?': type('number').describe(
    'This number is the start value of a goal metric of type number.',
  ),
  'target_number_value?': type('number').describe(
    'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
  ),
  'current_number_value?': type('number').describe(
    'This number is the current value of a goal metric of type number.',
  ),
  'current_display_value?': type('string').describe(
    'This string is the current value of a goal metric of type string.',
  ),
  'progress_source?': type(
    "'manual' | 'subgoal_progress' | 'project_task_completion' | 'project_milestone_completion' | 'task_completion' | 'external'",
  ).describe(
    "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals, projects, or tasks, or managed by an integration with an external data source, such as Salesforce.",
  ),
  'is_custom_weight?': type('boolean').describe(
    "*Conditional*. Only relevant if `metric.progress_source` is one of `subgoal_progress`, `project_task_completion`, `project_milestone_completion`, or `task_completion`. If true, we use the supporting object's custom weight to calculate the goal's progress. If false, we treat all supporting objects as equally weighted",
  ),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type GoalMetricBase = typeof GoalMetricBaseSchema.infer

export const GoalRemoveSupportingRelationshipRequestSchema = type({
  supporting_resource: type('string').describe(
    'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, task, or portfolio.',
  ),
})

export type GoalRemoveSupportingRelationshipRequest =
  typeof GoalRemoveSupportingRelationshipRequestSchema.infer

export const GoalAddSupportingRelationshipRequestSchema = type({
  supporting_resource: type('string').describe(
    'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, task, or portfolio.',
  ),
  'insert_before?': type('string').describe(
    'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
  ),
  'insert_after?': type('string').describe(
    'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
  ),
  'contribution_weight?': type('number').describe(
    'Defines how much the supporting goal’s progress contributes to the parent goal’s overall progress. When used with automatically calculated [Goal Metrics](/reference/creategoalmetric) (such as `progress_source = subgoal_progress`), this value must be greater than 0 for the subgoal to count toward the parent goal’s progress.\nAccepts a number between 0 and 1 (inclusive). Defaults to `0`.',
  ),
})

export type GoalAddSupportingRelationshipRequest =
  typeof GoalAddSupportingRelationshipRequestSchema.infer

export const GoalMetricCurrentValueRequestSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'current_number_value?': type('number').describe(
    '*Conditional*. This number is the current value of a goal metric of type number.',
  ),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type GoalMetricCurrentValueRequest = typeof GoalMetricCurrentValueRequestSchema.infer

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = typeof GoalMetricRequestSchema.infer

export const GoalRemoveSubgoalRequestSchema = type({
  subgoal: type('string').describe('The goal gid to remove as subgoal from the parent goal'),
})

export type GoalRemoveSubgoalRequest = typeof GoalRemoveSubgoalRequestSchema.infer

export const GoalRequestBaseSchema = type(GoalBaseSchema).and(
  type({
    'team?': type('string | null').describe(
      '*Conditional*. This property is only present when the `workspace` provided is an organization.',
    ),
    'workspace?': type('string').describe('The `gid` of a workspace.'),
    'time_period?': type('string | null').describe('The `gid` of a time period.'),
    'owner?': type('string | null').describe('The `gid` of a user.'),
  }),
)

export type GoalRequestBase = typeof GoalRequestBaseSchema.infer

export const GoalRequestSchema = type(GoalRequestBaseSchema).and(
  type({ 'followers?': type(type('string').describe('The `gid` of a user.')).array() }),
)

export type GoalRequest = typeof GoalRequestSchema.infer

export const GoalUpdateRequestSchema = type(GoalRequestBaseSchema).and(
  type({
    'status?': type('string | null').describe(
      'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
    ),
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      ),
    }).describe(
      'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
    ),
    'html_custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
      ),
    }).describe(
      'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
    ),
  }),
)

export type GoalUpdateRequest = typeof GoalUpdateRequestSchema.infer

export const LikeSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the object, as a string.'),
  'user?': UserCompactSchema,
}).describe("An object to represent a user's like.")

export type Like = typeof LikeSchema.infer

export const TeamCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the team.'),
}).describe(
  '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>teams:read</code></p>\n\nA *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
)

export type TeamCompact = typeof TeamCompactSchema.infer

export const TimePeriodCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'end_on?': type('string').describe(
    'The localized end date of the time period in `YYYY-MM-DD` format.',
  ),
  'start_on?': type('string').describe(
    'The localized start date of the time period in `YYYY-MM-DD` format.',
  ),
  'period?': type("'FY' | 'H1' | 'H2' | 'Q1' | 'Q2' | 'Q3' | 'Q4'").describe(
    'The cadence and index of the time period.',
  ),
  'display_name?': type('string').describe(
    'A string representing the cadence code and the fiscal year.',
  ),
}).describe(
  '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_periods:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
)

export type TimePeriodCompact = typeof TimePeriodCompactSchema.infer

export const StatusUpdateCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'title?': type('string').describe('The title of the status update.'),
  'resource_subtype?': type(
    "'project_status_update' | 'portfolio_status_update' | 'goal_status_update'",
  ).describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
  ),
}).describe(
  "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the object.",
)

export type StatusUpdateCompact = typeof StatusUpdateCompactSchema.infer

export const GoalResponseSchema = type(GoalBaseSchema).and(
  type({
    'likes?': type(LikeSchema)
      .array()
      .describe('Array of likes for users who have liked this goal.'),
    'num_likes?': type('number.integer').describe('The number of users who have liked this goal.'),
    'team?': type(TeamCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        ),
    ),
    'workspace?': type(WorkspaceCompactSchema).and(type({})),
    'followers?': type(UserCompactSchema)
      .array()
      .describe('Array of users who are members of this goal.'),
    'time_period?': type(TimePeriodCompactSchema).and(type(type({})).or('null')),
    'metric?': type(GoalMetricBaseSchema).and(
      type(
        type({
          'can_manage?': type('boolean').describe(
            '*Conditional*. Only relevant for `progress_source` of type `external`. This boolean indicates whether the requester has the ability to update the current value of this metric. This returns `true` if the external metric was created by the requester, `false` otherwise.',
          ),
        }),
      ).or('null'),
    ),
    'owner?': type(UserCompactSchema).and(type(type({})).or('null')),
    'current_status_update?': type(StatusUpdateCompactSchema).and(
      type('unknown | null').describe('The latest `status_update` posted to this goal.'),
    ),
    'status?': type('string | null').describe(
      'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
    ),
    'privacy_setting?': type("'public_to_workspace' | 'members_only'").describe(
      'The privacy setting of the goal.',
    ),
    'default_access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
      'The default access level when inviting new members to the goal',
    ),
    'custom_fields?': type(CustomFieldCompactSchema)
      .array()
      .describe(
        'Array of custom field values applied directly to the goal itself. These represent the values set on the goal, not the fields available for items in the goal.',
      ),
    'custom_field_settings?': type(CustomFieldSettingResponseSchema)
      .array()
      .describe(
        'Array of custom field definitions that are enabled for the goal. These represent which custom fields are available to be used on items within the goal, but do not include any values.',
      ),
  }),
)

export type GoalResponse = typeof GoalResponseSchema.infer

export const GoalRelationshipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type("'subgoal' | 'supporting_work'").describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
  ),
  'supporting_resource?': type(ProjectCompactSchema).and(
    type({}).describe(
      'The supporting resource that supports the goal. This can be either a project, task, portfolio, or goal.',
    ),
  ),
  'contribution_weight?': type('number').describe(
    "The weight that the supporting resource's progress contributes to the supported goal's progress. This can be 0, 1, or any value in between.",
  ),
}).describe(
  'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, a task, or a portfolio.',
)

export type GoalRelationshipCompact = typeof GoalRelationshipCompactSchema.infer

export const GoalRelationshipBaseSchema = type(GoalRelationshipCompactSchema).and(
  type({
    'supported_goal?': type(GoalCompactSchema).and(
      type({}).describe('The goal that the supporting resource supports.'),
    ),
  }),
)

export type GoalRelationshipBase = typeof GoalRelationshipBaseSchema.infer

export const GoalRelationshipRequestSchema = type(GoalRelationshipBaseSchema).and(type({}))

export type GoalRelationshipRequest = typeof GoalRelationshipRequestSchema.infer

export const GoalRelationshipResponseSchema = type(GoalRelationshipBaseSchema).and(type({}))

export type GoalRelationshipResponse = typeof GoalRelationshipResponseSchema.infer

export const PortfolioCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the portfolio.'),
  'resource_subtype?': type("'default_portfolio' | 'custom'").describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
  ),
}).describe(
  'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/reference/project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 1500 items and, like projects, a max of 20 custom fields.',
)

export type PortfolioCompact = typeof PortfolioCompactSchema.infer

export const ProjectTemplateCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('Name of the project template.'),
}).describe(
  'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
)

export type ProjectTemplateCompact = typeof ProjectTemplateCompactSchema.infer

export const GraphExportCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which this resource was created.'),
  'download_url?': type('string.url | null').describe(
    'Download this URL to retrieve the full export\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which this resource was completed.'),
}).describe(
  'A *graph_export* object represents a request to export the data starting from a parent object',
)

export type GraphExportCompact = typeof GraphExportCompactSchema.infer

export const ResourceExportCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the resource export object was created.'),
  'download_url?': type('string.url | null').describe(
    'Download this URL to retrieve the full export\nin [JSON Lines](https://jsonlines.org/) format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or failed.*',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which this resource was completed. This will be null if the export is still in progress.',
  ),
}).describe(
  'A *resource_export* object represents a request to bulk export objects for one or more resources.',
)

export type ResourceExportCompact = typeof ResourceExportCompactSchema.infer

export const JobCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type('string').describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
  ),
  'status?': type("'not_started' | 'in_progress' | 'succeeded' | 'failed'").describe(
    'The current status of this job.',
  ),
  'dates_rollup_progress?': type({
    'updated_tasks?': type('number.integer >= 0').describe(
      'The number of tasks whose dates have been reconciled so far.',
    ),
    'total_tasks?': type('number.integer >= 0').describe(
      'The total number of tasks discovered for reconciliation so far. This value may increase while the job is running and is final when the job completes.',
    ),
  }).describe(
    'Progress of a subtask date rollup job. Only present on project rollup jobs; the object is empty until the job discovers tasks to reconcile.',
  ),
  'new_portfolio?': PortfolioCompactSchema,
  'new_project?': ProjectCompactSchema,
  'new_task?': type(TaskCompactSchema).and(type(type({})).or('null')),
  'new_project_template?': ProjectTemplateCompactSchema,
  'new_graph_export?': GraphExportCompactSchema,
  'new_resource_export?': ResourceExportCompactSchema,
}).describe('A *job* is an object representing a process that handles asynchronous work.')

export type JobCompact = typeof JobCompactSchema.infer

export const JobBaseSchema = JobCompactSchema

export type JobBase = typeof JobBaseSchema.infer

export const JobResponseSchema = JobCompactSchema

export type JobResponse = typeof JobResponseSchema.infer

export const MarkNotificationsRequestSchema = type({
  workspace: type('string').describe('GID of the workspace used to route the request.'),
  notification_gids: type(type(type('string').describe('The `gid` of a notification.')).array())
    .and(type('1 <= unknown[] <= 50'))
    .describe(
      'The notifications to update. Between 1 and 50 GIDs may be supplied, and duplicate GIDs are ignored.',
    ),
})

export type MarkNotificationsRequest = typeof MarkNotificationsRequestSchema.infer

export const MarkNotificationsResponseSchema = type({
  'failed_gids?': type(
    type('string').describe('The `gid` of a notification that failed to update.'),
  )
    .array()
    .describe(
      'The GIDs from notification_gids that could not be updated, for example because the notification does not exist, does not belong to the caller, or has been deleted. GIDs not listed here were updated successfully. Empty when every GID succeeded.',
    ),
})

export type MarkNotificationsResponse = typeof MarkNotificationsResponseSchema.infer

export const MemberCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The type of the member (team or user)'),
  'name?': type('string').describe('The name of the member'),
}).describe('A *member* object represents either a team or user.')

export type MemberCompact = typeof MemberCompactSchema.infer

export const GoalMembershipBaseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type('string').describe('The type of membership.'),
  'member?': MemberCompactSchema,
  'parent?': type(GoalCompactSchema).and(type({})),
  'role?': type("'commenter' | 'editor'").describe(
    '*Deprecated: Describes if the member is a commenter or editor in goal.*',
  ),
  'access_level?': type("'viewer' | 'commenter' | 'editor' | 'admin'").describe(
    '"Describes the membership access level for the goal. This is preferred over role."',
  ),
  'goal?': type(GoalCompactSchema).and(
    type({}).describe(
      '*Deprecated: new integrations should prefer the `parent` field.* A *Goal* is an object in the goal-tracking system that helps your organization drive measurable results.',
    ),
  ),
}).describe("This object represents a user's connection to a goal.")

export type GoalMembershipBase = typeof GoalMembershipBaseSchema.infer

export const GoalMembershipCompactSchema = type(GoalMembershipBaseSchema).and(
  type({
    'is_commenter?': type('boolean').describe(
      '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is comment only in goal. This field is deprecated and will always be null.',
    ),
    'is_editor?': type('boolean').describe(
      '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is editor in goal. This field is deprecated and will always be null.',
    ),
  }),
)

export type GoalMembershipCompact = typeof GoalMembershipCompactSchema.infer

export const ProjectMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'parent?': ProjectCompactSchema.describe(
    '[Opt In](/docs/inputoutput-options). The project the user is a member of.',
  ),
  'member?': MemberCompactSchema.describe('Member can be a user or a team.'),
  'access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
    'Whether the member has admin, editor, commenter, or viewer access to the project.',
  ),
}).describe(
  "This object describes a team or a user's membership to a project including their level of access (Admin, Editor, Commenter, or Viewer).",
)

export type ProjectMembershipCompact = typeof ProjectMembershipCompactSchema.infer

export const ProjectMembershipCompactResponseSchema = type(ProjectMembershipCompactSchema).and(
  type({
    'resource_type?': type('string').describe('The base type of this resource.'),
    'resource_subtype?': type('string').describe('Type of the membership.'),
  }),
)

export type ProjectMembershipCompactResponse = typeof ProjectMembershipCompactResponseSchema.infer

export const PortfolioMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'parent?': PortfolioCompactSchema.describe('The portfolio the user is a member of.'),
  'member?': MemberCompactSchema.describe('Member can be a user or a team.'),
  'access_level?': type("'admin' | 'editor' | 'viewer'").describe(
    'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
  ),
}).describe('This object determines if a user is a member of a portfolio.')

export type PortfolioMembershipCompact = typeof PortfolioMembershipCompactSchema.infer

export const PortfolioMembershipCompactResponseSchema = type(PortfolioMembershipCompactSchema).and(
  type({
    'resource_type?': type('string').describe('The base type of this resource.'),
    'resource_subtype?': type('string').describe('Type of the membership.'),
  }),
)

export type PortfolioMembershipCompactResponse =
  typeof PortfolioMembershipCompactResponseSchema.infer

export const CustomFieldMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type('string').describe('Type of the membership.'),
  'parent?': CustomFieldCompactSchema.describe('The custom field the user or team is a member of.'),
  'member?': MemberCompactSchema.describe('Member can be a user or a team.'),
  'access_level?': type("'admin' | 'editor' | 'user'").describe(
    'Whether the member has admin, editor, or user access to the custom field.',
  ),
}).describe(
  "This object describes a user or team's membership to a custom field including their level of access (Admin, Editor, or User).",
)

export type CustomFieldMembershipCompact = typeof CustomFieldMembershipCompactSchema.infer

export const CustomTypeMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type('string').describe('Type of the membership.'),
  'parent?': CustomTypeCompactSchema.describe('The custom type the user or team is a member of.'),
  'member?': MemberCompactSchema.describe('Member can be a user or a team.'),
  'access_level?': type("'admin' | 'editor' | 'user' | 'viewer'").describe(
    'Whether the member has admin, editor, user, or viewer access to the custom type.',
  ),
}).describe(
  "This object describes a user or team's membership to a custom type including their level of access (Admin, Editor, User, or Viewer).",
)

export type CustomTypeMembershipCompact = typeof CustomTypeMembershipCompactSchema.infer

export const TableCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the table.'),
}).describe(
  'A *table* is a container for structured records (rows), with columns defined by custom field settings.',
)

export type TableCompact = typeof TableCompactSchema.infer

export const TableMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type('string').describe('Type of the membership.'),
  'parent?': TableCompactSchema.describe('The table the user or team is a member of.'),
  'member?': MemberCompactSchema.describe('Member can be a user or a team.'),
  'access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
    "The member's access level in the table.",
  ),
}).describe("A user or team's membership in a table.")

export type TableMembershipCompact = typeof TableMembershipCompactSchema.infer

export const RecordItemCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the record.'),
}).describe(
  "A *record* is a single row in a table. Fields on a record are backed by the table's custom field settings.",
)

export type RecordItemCompact = typeof RecordItemCompactSchema.infer

export const RecordMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type('string').describe('Type of the membership.'),
  'parent?': RecordItemCompactSchema.describe('The record the user or team is a member of.'),
  'member?': MemberCompactSchema.describe('Member can be a user or a team.'),
  'access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
    "The member's access level in the record.",
  ),
}).describe("A user or team's membership in a record.")

export type RecordMembershipCompact = typeof RecordMembershipCompactSchema.infer

export const MembershipCompactSchema = type(
  type(
    type(
      type(
        type(type(GoalMembershipCompactSchema).or(ProjectMembershipCompactResponseSchema)).or(
          PortfolioMembershipCompactResponseSchema,
        ),
      ).or(CustomFieldMembershipCompactSchema),
    ).or(CustomTypeMembershipCompactSchema),
  ).or(TableMembershipCompactSchema),
).or(RecordMembershipCompactSchema)

export type MembershipCompact = typeof MembershipCompactSchema.infer

export const ModifyDependenciesRequestSchema = type({
  'dependencies?': type('string[]').describe('An array of task gids that a task depends on.'),
})

export type ModifyDependenciesRequest = typeof ModifyDependenciesRequestSchema.infer

export const ModifyDependentsRequestSchema = type({
  'dependents?': type('string[]').describe(
    'An array of task gids that are dependents of the given task.',
  ),
}).describe('A set of dependent tasks.')

export type ModifyDependentsRequest = typeof ModifyDependentsRequestSchema.infer

export const NextPageSchema = type(
  type({
    'offset?': type('string').describe('Pagination offset for the request.'),
    'path?': type('string').describe(
      'A relative path containing the query parameters to fetch for next_page',
    ),
    'uri?': type('string.url').describe(
      'A full uri containing the query parameters to fetch for next_page',
    ),
  }),
)
  .or('null')
  .describe(
    '*Conditional*. This property is only present when a limit query parameter is provided in the request. When making a paginated request, the API will return a number of results as specified by the limit parameter. If more results exist, then the response will contain a next_page attribute, which will include an offset, a relative path attribute, and a full uri attribute. If there are no more pages available, next_page will be null and no offset will be provided. Note that an offset token will expire after some time, as data may have changed.',
  )

export type NextPage = typeof NextPageSchema.infer

export const NotificationCompactSchema = type({
  gid: type('string').describe('Globally unique identifier of the resource, as a string.'),
  resource_type: type('string').describe('The base type of this resource.'),
}).describe(
  'A *notification* is a recipient-specific record generated for the authenticated user when a story they should be notified about occurs in Asana. Multiple notifications can refer to the same underlying story, one per eligible recipient.',
)

export type NotificationCompact = typeof NotificationCompactSchema.infer

export const NotificationBaseSchema = NotificationCompactSchema

export type NotificationBase = typeof NotificationBaseSchema.infer

export const StoryCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'comment_gid?': type('string | null').describe(
    "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
  ),
  'anchor_gid?': type('string | null').describe(
    "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which this resource was created.'),
  'created_by?': UserCompactSchema,
  'resource_subtype?': type('string').describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
  ),
  'text?': type('string').describe(
    '*Create-only*. Human-readable text for the story or comment.\nThis will not include the name of the creator.\n*Note: This is not guaranteed to be stable for a given type of story. For example, text for a reassignment may not always say “assigned to …” as the text for a story can both be edited and change based on the language settings of the user making the request.*\nUse the `resource_subtype` property to discover the action that created the story.',
  ),
}).describe('A story represents an activity associated with an object in the Asana system.')

export type StoryCompact = typeof StoryCompactSchema.infer

export const NotificationResponseSchema = type(NotificationBaseSchema).and(
  type({
    priority_classification: type("'unclassified'").describe(
      "The notification's Priority classification.",
    ),
    story_resource_subtype: type('string').describe(
      'The stable public subtype of the Story that produced the notification.',
    ),
    work_objects: type(AsanaNamedResourceSchema)
      .array()
      .describe(
        'Work referenced by the notification. Each entry is a compact representation of the underlying Asana resource.',
      ),
    story: type(StoryCompactSchema)
      .or('null')
      .describe(
        'The Story that produced the notification. This is `null` when the activity is not exposed through the Stories API.',
      ),
    created_by: type(AsanaNamedResourceSchema).and(
      type(type({}))
        .or('null')
        .describe(
          'The computed actor responsible for the underlying activity, or `null` when no actor is available.',
        ),
    ),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the notification was created.'),
    is_read: type('boolean').describe(
      "Whether the notification is effectively read in the user's Inbox.",
    ),
  }),
)

export type NotificationResponse = typeof NotificationResponseSchema.infer

export const OooEntryBaseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The day on which the OOO entry starts.'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The day on which the OOO entry ends.'),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type OooEntryBase = typeof OooEntryBaseSchema.infer

export const OooEntryResponseSchema = type(OooEntryBaseSchema).and(
  type({
    'user?': UserCompactSchema.describe('The user who is out of office.'),
    'created_by?': UserCompactSchema.describe('The user who created the OOO entry.'),
  }),
)

export type OooEntryResponse = typeof OooEntryResponseSchema.infer

export const OooEntryCreateRequestSchema = type(OooEntryBaseSchema).and(
  type({
    'user?': type('string').describe(
      'Globally unique identifier for the user who is out of office.',
    ),
    'workspace?': type('string').describe('Globally unique identifier for the workspace.'),
  }),
)

export type OooEntryCreateRequest = typeof OooEntryCreateRequestSchema.infer

export const OooEntryUpdateRequestSchema = OooEntryBaseSchema

export type OooEntryUpdateRequest = typeof OooEntryUpdateRequestSchema.infer

export const OrganizationExportCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which this resource was created.'),
  'download_url?': type('string.url | null').describe(
    'Download this URL to retrieve the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
  ),
  'state?': type("'pending' | 'started' | 'finished' | 'error'").describe(
    'The current state of the export.',
  ),
  'organization?': WorkspaceCompactSchema,
}).describe(
  'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
)

export type OrganizationExportCompact = typeof OrganizationExportCompactSchema.infer

export const OrganizationExportBaseSchema = OrganizationExportCompactSchema

export type OrganizationExportBase = typeof OrganizationExportBaseSchema.infer

export const OrganizationExportRequestSchema = type({
  'organization?': type('string').describe(
    'Globally unique identifier for the workspace or organization.',
  ),
}).describe(
  'An *organization_export* request starts a job to export the complete data of the given Organization.',
)

export type OrganizationExportRequest = typeof OrganizationExportRequestSchema.infer

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export type OrganizationExportResponse = typeof OrganizationExportResponseSchema.infer

export const PortfolioAddItemRequestSchema = type({
  item: type('string').describe('The item to add to the portfolio.'),
  'insert_before?': type('string').describe(
    'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  'insert_after?': type('string').describe(
    'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
})

export type PortfolioAddItemRequest = typeof PortfolioAddItemRequestSchema.infer

export const PortfolioBaseSchema = type(PortfolioCompactSchema).and(
  type({
    'archived?': type('boolean').describe(
      '[Opt In](/docs/inputoutput-options). True if the portfolio is archived, false if not. Archived portfolios do not show in the UI by default and may be treated differently for queries.',
    ),
    'color?': type
      .enumerated(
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
      )
      .describe('Color of the portfolio.'),
    'start_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'The day on which work for this portfolio begins, or null if the portfolio has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
      ),
    'due_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'The day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
      ),
    'default_access_level?': type("'admin' | 'editor' | 'viewer'").describe(
      'The default access level when inviting new members to the portfolio',
    ),
    'public?': type('boolean').describe(
      "Defines whether the portfolio is public to its workspace members. `true` if the portfolio is public to workspace members, `false` if it's visible only to members of the portfolio. New portfolios are private by default.",
    ),
  }),
)

export type PortfolioBase = typeof PortfolioBaseSchema.infer

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = typeof PortfolioMembershipBaseSchema.infer

export const DeprecatedPortfolioMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'portfolio?': PortfolioCompactSchema.describe(
    '[Opt In](/docs/inputoutput-options). The portfolio the user is a member of.',
  ),
  'user?': UserCompactSchema,
  'access_level?': type("'admin' | 'editor' | 'viewer'").describe(
    'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
  ),
}).describe('This object determines if a user is a member of a portfolio.')

export type DeprecatedPortfolioMembershipCompact =
  typeof DeprecatedPortfolioMembershipCompactSchema.infer

export const DeprecatedPortfolioMembershipBaseSchema = DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipBase = typeof DeprecatedPortfolioMembershipBaseSchema.infer

export const DeprecatedPortfolioMembershipResponseSchema =
  DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipResponse =
  typeof DeprecatedPortfolioMembershipResponseSchema.infer

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = typeof PortfolioMembershipResponseSchema.infer

export const PortfolioRemoveItemRequestSchema = type({
  item: type('string').describe('The item to remove from the portfolio.'),
})

export type PortfolioRemoveItemRequest = typeof PortfolioRemoveItemRequestSchema.infer

export const PortfolioRequestSchema = type(PortfolioBaseSchema).and(
  type({
    'workspace?': type('string').describe(
      '*Create-only*. The workspace or organization that the portfolio belongs to.',
    ),
    'custom_type?': type('string | null').describe(
      "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
    ),
  }),
)

export type PortfolioRequest = typeof PortfolioRequestSchema.infer

export const PortfolioUpdateRequestSchema = type(PortfolioBaseSchema).and(
  type({
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      ),
    }).describe(
      'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
    ),
    'html_custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
      ),
    }).describe(
      'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
    ),
    'custom_type?': type('string | null').describe(
      "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
    ),
  }),
)

export type PortfolioUpdateRequest = typeof PortfolioUpdateRequestSchema.infer

export const PortfolioResponseSchema = type(PortfolioBaseSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'created_by?': UserCompactSchema,
    'custom_field_settings?': type(CustomFieldSettingResponseSchema)
      .array()
      .describe(
        'Array of custom field definitions that are enabled for the portfolio. These represent which custom fields are available to be used on items within the portfolio, but do not include any values.',
      ),
    'current_status_update?': type(StatusUpdateCompactSchema).and(
      type('unknown | null').describe('The latest `status_update` posted to this portfolio.'),
    ),
    'custom_fields?': type(CustomFieldCompactSchema)
      .array()
      .describe(
        'Array of custom field values applied directly to the portfolio itself. These represent the values set on the portfolio, not the fields available for items in the portfolio.',
      ),
    'members?': type(UserCompactSchema).array(),
    'owner?': UserCompactSchema,
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        '*Create-only*. The workspace or organization that the portfolio belongs to.',
      ),
    ),
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'privacy_setting?': type("'public_to_domain' | 'members_only'").describe(
      'The privacy setting of the portfolio. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
    ),
    'project_templates?': type(ProjectTemplateCompactSchema)
      .array()
      .describe('Array of project templates that are in the portfolio'),
    'custom_type?': type(CustomTypeCompactSchema).or('null'),
  }),
)

export type PortfolioResponse = typeof PortfolioResponseSchema.infer

export const PortfolioItemCompactSchema = type(ProjectCompactSchema).or(PortfolioCompactSchema)

export type PortfolioItemCompact = typeof PortfolioItemCompactSchema.infer

export const PreviewSchema = type({
  'fallback?': type('string').describe(
    'Some fallback text to display if unable to display the full preview.',
  ),
  'footer?': type('string').describe('Text to display in the footer.'),
  'header?': type('string').describe('Text to display in the header.'),
  'header_link?': type('string').describe('Where the header will link to.'),
  'html_text?': type('string').describe(
    'HTML formatted text for the body of the preview. See [rich text](/docs/rich-text#reading-rich-text).',
  ),
  'text?': type('string').describe('Text for the body of the preview.'),
  'title?': type('string').describe('Text to display as the title.'),
  'title_link?': type('string').describe('Where to title will link to.'),
}).describe(
  'A collection of rich text that will be displayed as a preview to another app.\n\nThis is read-only except for a small group of whitelisted apps.',
)

export type Preview = typeof PreviewSchema.infer

export const ProjectStatusCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'title?': type('string').describe('The title of the project status update.'),
}).describe(
  '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
)

export type ProjectStatusCompact = typeof ProjectStatusCompactSchema.infer

export const ProjectStatusBaseSchema = type(ProjectStatusCompactSchema).and(
  type({
    'text?': type('string').describe('The text content of the status update.'),
    'html_text?': type('string').describe(
      '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
    ),
    'color?': type("'green' | 'yellow' | 'red' | 'blue' | 'complete'").describe(
      'The color associated with the status update.',
    ),
  }),
)

export type ProjectStatusBase = typeof ProjectStatusBaseSchema.infer

export const ProjectStatusResponseSchema = type(ProjectStatusBaseSchema).and(
  type({
    'author?': UserCompactSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'created_by?': UserCompactSchema,
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the project status.*',
    ),
  }),
)

export type ProjectStatusResponse = typeof ProjectStatusResponseSchema.infer

export const ProjectBaseSchema = type(ProjectCompactSchema).and(
  type({
    'archived?': type('boolean').describe(
      'True if the project is archived, false if not. Archived projects do not show in the UI by default and may be treated differently for queries.',
    ),
    'color?': type(
      type.enumerated(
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
      ),
    )
      .or('null')
      .describe('Color of the project.'),
    'icon?': type(
      type.enumerated(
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
      ),
    )
      .or('null')
      .describe('The icon for a project.'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'current_status?': type(ProjectStatusResponseSchema).and(
      type(type({}))
        .or('null')
        .describe(
          '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
        ),
    ),
    'current_status_update?': type(StatusUpdateCompactSchema).and(
      type(type({})).or('null').describe('The latest `status_update` posted to this project.'),
    ),
    'custom_field_settings?': type(CustomFieldSettingResponseSchema)
      .array()
      .describe(
        'Array of custom field definitions that are enabled for the project. These represent which custom fields are available to be used on tasks within the project, but do not include any values.',
      ),
    'default_view?': type("'list' | 'board' | 'calendar' | 'timeline'").describe(
      'The default view (list, board, calendar, or timeline) of a project.',
    ),
    'due_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('*Deprecated: new integrations should prefer the `due_on` field.*'),
    'due_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('The day on which this project is due. This takes a date with format YYYY-MM-DD.'),
    'html_notes?': type('string').describe(
      '[Opt In](/docs/inputoutput-options). The notes of the project with formatting as HTML. See [rich text](/docs/rich-text).',
    ),
    'members?': type(UserCompactSchema)
      .array()
      .describe('Array of users who are members of this project.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The time at which this project was last modified.\n*Note: This does not currently reflect any changes in associations such as tasks or comments that may have been added or removed from the project.*',
    ),
    'notes?': type('string').describe(
      'Free-form textual information associated with the project (ie., its description).',
    ),
    'public?': type('boolean').describe(
      '*Deprecated:* new integrations use `privacy_setting` instead.',
    ),
    'privacy_setting?': type("'public_to_workspace' | 'private_to_team' | 'private'").describe(
      'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
    ),
    'start_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'The day on which work for this project begins, or null if the project has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
      ),
    'default_access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
      'The default access for users or teams who join or are added as members to the project.',
    ),
    'minimum_access_level_for_customization?': type("'admin' | 'editor'").describe(
      "The minimum access level needed for project members to modify this project's workflow and appearance.",
    ),
    'minimum_access_level_for_sharing?': type("'admin' | 'editor'").describe(
      'The minimum access level needed for project members to share the project and manage project memberships.',
    ),
  }),
)

export type ProjectBase = typeof ProjectBaseSchema.infer

export const ProjectBriefCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
}).describe('A *Project Brief* allows you to explain the what and why of the project to your team.')

export type ProjectBriefCompact = typeof ProjectBriefCompactSchema.infer

export const ProjectBriefBaseSchema = type(ProjectBriefCompactSchema).and(
  type({
    'title?': type('string').describe('The title of the project brief.'),
    'html_text?': type('string').describe(
      'HTML formatted text for the project brief. See [rich text](/docs/rich-text).',
    ),
  }),
)

export type ProjectBriefBase = typeof ProjectBriefBaseSchema.infer

export const ProjectBriefRequestSchema = type(ProjectBriefBaseSchema).and(
  type({
    'text?': type('string').describe(
      'The plain text of the project brief. When writing to a project brief, you can specify either `html_text` (preferred) or `text`, but not both.',
    ),
  }),
)

export type ProjectBriefRequest = typeof ProjectBriefRequestSchema.infer

export const ProjectBriefResponseSchema = type(ProjectBriefBaseSchema).and(
  type({
    'text?': type('string').describe(
      '[Opt In](/docs/inputoutput-options). The plain text of the project brief.',
    ),
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'project?': type(ProjectCompactSchema).and(
      type({}).describe('The project with which this project brief is associated.'),
    ),
  }),
)

export type ProjectBriefResponse = typeof ProjectBriefResponseSchema.infer

export const ProjectDuplicateRequestSchema = type({
  name: type('string').describe('The name of the new project.'),
  'include?': type('string')
    .and(
      /([allocations|forms|members|notes|permissions|task_assignee|task_attachments|task_dates|task_dependencies|task_followers|task_notes|task_projects|task_subtasks|task_tags|task_templates|task_type_default])(,\1)*/,
    )
    .describe(
      'A comma-separated list of elements to include when duplicating a project.\nSome elements are automatically included and cannot be excluded,\nwhile others are **optional** and must be explicitly specified in this field.\n\n**Auto-included fields (non-configurable)**\n- Tasks\n- [Project Views](https://asana.com/features/project-management/project-views)\n(i.e., tabs in a project such as List, Board, Dashboard, etc.)\n- [Rules](https://help.asana.com/s/article/rules)\n\n*Note: The Owner of the Rules copied to the new project is the user who performs the API call.\nIf the duplication is performed using a [Service Account](/docs/authentication#/service-account),\nnote that Service Accounts cannot access the UI to modify or pause Rules.\nTo prevent unwanted automation behavior, consider pausing Rules in the source project before duplication —\ntheir active/paused state is preserved in the new project.*\n\n**Optional fields (configurable)**\n- allocations\n- forms\n- members\n- notes\n- permissions\n- task_assignee\n- task_attachments\n- task_dates\n- task_dependencies\n- task_followers\n- task_notes\n- task_projects\n- task_subtasks\n- task_tags\n- task_templates\n- task_type_default',
    ),
  'schedule_dates?': type({
    'should_skip_weekends?': type('boolean').describe(
      '**Required**: Determines if the auto-shifted dates should skip weekends.',
    ),
    'due_on?': type('string').describe(
      'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
    ),
    'start_on?': type('string').describe(
      'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
    ),
  }).describe(
    'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires `should_skip_weekends` and either `start_on` or `due_on`, but not both.',
  ),
})

export type ProjectDuplicateRequest = typeof ProjectDuplicateRequestSchema.infer

export const PortfolioDuplicateRequestSchema = type({
  name: type('string').describe('The name of the new portfolio.'),
  'include?': type('string').describe(
    'A comma-separated list of elements to include when duplicating a portfolio.\n\n**Auto-included fields (non-configurable)**\n- Custom field settings\n- Views (tabs)\n\n**Optional fields (configurable)**\n- description\n- members\n- permissions\n- templates\n- rules\n- child_projects\n- child_portfolios',
  ),
})

export type PortfolioDuplicateRequest = typeof PortfolioDuplicateRequestSchema.infer

export const CustomFieldMembershipBaseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipBase = typeof CustomFieldMembershipBaseSchema.infer

export const CustomFieldMembershipResponseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipResponse = typeof CustomFieldMembershipResponseSchema.infer

export const CustomTypeMembershipBaseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipBase = typeof CustomTypeMembershipBaseSchema.infer

export const CustomTypeMembershipResponseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipResponse = typeof CustomTypeMembershipResponseSchema.infer

export const TableMembershipResponseSchema = TableMembershipCompactSchema

export type TableMembershipResponse = typeof TableMembershipResponseSchema.infer

export const RecordMembershipResponseSchema = RecordMembershipCompactSchema

export type RecordMembershipResponse = typeof RecordMembershipResponseSchema.infer

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = typeof ProjectMembershipBaseSchema.infer

export const ProjectMembershipNormalResponseSchema = type(ProjectMembershipCompactSchema).and(
  type({
    'user?': UserCompactSchema,
    'project?': ProjectCompactSchema.describe(
      '[Opt In](/docs/inputoutput-options). The project the user is a member of.',
    ),
    'resource_type?': type('string').describe('The base type of this resource.'),
    'write_access?': type("'full_write' | 'comment_only'").describe(
      'Whether the member has full access or comment-only access to the project.',
    ),
  }),
)

export type ProjectMembershipNormalResponse = typeof ProjectMembershipNormalResponseSchema.infer

export const ProjectPortfolioSettingCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'project?': type(ProjectCompactSchema)
    .and(type({}))
    .describe('The project associated with this setting.'),
  'portfolio?': type(PortfolioCompactSchema)
    .and(type({}))
    .describe('The portfolio associated with this setting.'),
  'is_access_control_inherited?': type('boolean').describe(
    'When true, the portfolio members gain access to the project.',
  ),
}).describe(
  'A project portfolio setting represents the relationship between a project and a portfolio, including configuration such as access control inheritance.',
)

export type ProjectPortfolioSettingCompact = typeof ProjectPortfolioSettingCompactSchema.infer

export const ProjectPortfolioSettingResponseSchema = type(ProjectPortfolioSettingCompactSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this project portfolio setting was created.'),
  }),
)

export type ProjectPortfolioSettingResponse = typeof ProjectPortfolioSettingResponseSchema.infer

export const ProjectPortfolioSettingUpdateRequestSchema = type({
  'is_access_control_inherited?': type('boolean').describe(
    'When true, the portfolio members gain access to the project.',
  ),
})

export type ProjectPortfolioSettingUpdateRequest =
  typeof ProjectPortfolioSettingUpdateRequestSchema.infer

export const ProjectRequestSchema = type(ProjectBaseSchema).and(
  type({
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      ),
    }).describe(
      'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
    ),
    'html_custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
      ),
    }).describe(
      'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
    ),
    'followers?': type('string').describe(
      '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
    ),
    'owner?': type('string | null').describe('The current owner of the project, may be null.'),
    'team?': type('string').describe(
      '*Deprecated:* The team to share this project with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` to share a project with a team after creation.',
    ),
    'workspace?': type('string').describe('The `gid` of a workspace.'),
    'custom_type?': type('string | null').describe(
      "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
    ),
  }),
)

export type ProjectRequest = typeof ProjectRequestSchema.infer

export const ProjectUpdateRequestSchema = type(ProjectBaseSchema).and(
  type({
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      ),
    }).describe(
      'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
    ),
    'html_custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
      ),
    }).describe(
      'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
    ),
    'followers?': type('string').describe(
      '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
    ),
    'owner?': type('string | null').describe('The current owner of the project, may be null.'),
    'team?': type('string').describe(
      '*Deprecated:* Updating the team a project is shared with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` instead to manage team sharing.',
    ),
    'custom_type?': type('string | null').describe(
      "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
    ),
  }),
)

export type ProjectUpdateRequest = typeof ProjectUpdateRequestSchema.infer

export const ProjectResponseSchema = type(ProjectBaseSchema).and(
  type({
    'custom_fields?': type(CustomFieldCompactSchema)
      .array()
      .describe(
        'Array of custom field values applied directly to the project itself. These represent the values set on the project, not the fields available for tasks in the project.',
      ),
    'completed?': type('boolean').describe(
      'True if the project is currently marked complete, false if not.',
    ),
    'completed_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The time at which this project was completed, or null if the project is not completed.',
      ),
    'completed_by?': type(UserCompactSchema).and(
      type('unknown | null').describe(
        'The user that marked this project complete, or null if the project is not completed.',
      ),
    ),
    'followers?': type(UserCompactSchema)
      .array()
      .describe(
        'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
      ),
    'owner?': type(UserCompactSchema)
      .and(type(type({})).or('null'))
      .describe('The current owner of the project, may be null.'),
    'team?': type(TeamCompactSchema).and(
      type({}).describe('The team that this project is shared with.'),
    ),
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'project_brief?': type(ProjectBriefCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          '[Opt In](/docs/inputoutput-options). The project brief associated with this project.',
        ),
    ),
    'created_from_template?': type(ProjectTemplateCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          '[Opt In](/docs/inputoutput-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
        ),
    ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time. If the workspace for your project is an organization, you must also supply a `team` in the request body.',
      ),
    ),
    'custom_type?': type(CustomTypeCompactSchema).or('null'),
  }),
)

export type ProjectResponse = typeof ProjectResponseSchema.infer

export const ProjectSectionInsertRequestSchema = type({
  section: type('string').describe('The section to reorder.'),
  'before_section?': type('string').describe(
    'Insert the given section immediately before the section specified by this parameter.',
  ),
  'after_section?': type('string').describe(
    'Insert the given section immediately after the section specified by this parameter.',
  ),
})

export type ProjectSectionInsertRequest = typeof ProjectSectionInsertRequestSchema.infer

export const ProjectStatusRequestSchema = type(ProjectStatusBaseSchema).and(
  type({ color: 'unknown' }),
)

export type ProjectStatusRequest = typeof ProjectStatusRequestSchema.infer

export const DateVariableCompactSchema = type({
  'gid?': type('string').describe(
    'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
  ),
  'name?': type('string').describe('The name of the date variable.'),
  'description?': type('string').describe(
    'The description of what the date variable is used for when instantiating a project.',
  ),
})

export type DateVariableCompact = typeof DateVariableCompactSchema.infer

export const TemplateRoleSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('Name of the template role.'),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type TemplateRole = typeof TemplateRoleSchema.infer

export const ProjectTemplateBaseSchema = type(ProjectTemplateCompactSchema).and(
  type({
    'description?': type('string').describe(
      'Free-form textual information associated with the project template',
    ),
    'html_description?': type('string').describe(
      'The description of the project template with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).',
    ),
    'public?': type('boolean').describe('True if the project template is public to its team.'),
    'owner?': type(UserCompactSchema)
      .and(type(type({})).or('null'))
      .describe('The current owner of the project template, may be null.'),
    'team?': TeamCompactSchema,
    'requested_dates?': type(DateVariableCompactSchema)
      .array()
      .describe(
        'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
      ),
    'color?': type(
      type.enumerated(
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
      ),
    )
      .or('null')
      .describe('Color of the project template.'),
    'requested_roles?': type(TemplateRoleSchema)
      .array()
      .describe(
        'Array of template roles in this project template. User Ids can be provided for these variables when instantiating a project to assign template tasks to the user.',
      ),
  }),
)

export type ProjectTemplateBase = typeof ProjectTemplateBaseSchema.infer

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = typeof ProjectTemplateResponseSchema.infer

export const DateVariableRequestSchema = type({
  'gid?': type('string').describe(
    'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
  ),
  'value?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date with which the date variable should be replaced when instantiating a project. This takes a date with `YYYY-MM-DD` format.',
    ),
})

export type DateVariableRequest = typeof DateVariableRequestSchema.infer

export const RequestedRoleRequestSchema = type({
  'gid?': type('string').describe(
    'Globally unique identifier of the template role in the project template.',
  ),
  'value?': type('string').describe(
    'A string identifying a user that should be assigned to the template role. This can either be the string "me", an email, or the gid of a user.',
  ),
})

export type RequestedRoleRequest = typeof RequestedRoleRequestSchema.infer

export const ProjectTemplateInstantiateProjectRequestSchema = type({
  name: type('string').describe('The name of the new project.'),
  'team?': type('string').describe(
    '*Optional*. Sets the team of the new project. If the project template exists in an _organization_, you may specify a value for `team`. If no value is provided then it defaults to the same team as the project template.',
  ),
  'public?': type('boolean').describe(
    '*Deprecated:* new integrations use `privacy_setting` instead.',
  ),
  'privacy_setting?': type("'public_to_workspace' | 'private_to_team' | 'private'").describe(
    'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
  ),
  'is_strict?': type('boolean').describe(
    '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
  ),
  'requested_dates?': type(DateVariableRequestSchema)
    .array()
    .describe(
      '*Conditional*. Array of mappings of date variables to calendar dates. This property is required in the instantiation request if the project template includes dates (e.g., a start date on a task).',
    ),
  'requested_roles?': type(RequestedRoleRequestSchema)
    .array()
    .describe('Array of mappings of template roles to users.'),
})

export type ProjectTemplateInstantiateProjectRequest =
  typeof ProjectTemplateInstantiateProjectRequestSchema.infer

export const ProjectSaveAsTemplateRequestSchema = type({
  name: type('string').describe('The name of the new project template.'),
  'team?': type('string').describe(
    'Sets the team of the new project template. If the project exists in an organization, specify team and not workspace.',
  ),
  'workspace?': type('string').describe(
    'Sets the workspace of the new project template. Only specify workspace if the project exists in a workspace.',
  ),
  public: type('boolean').describe('Sets the project template to public to its team.'),
})

export type ProjectSaveAsTemplateRequest = typeof ProjectSaveAsTemplateRequestSchema.infer

export const RuleTriggerRequestSchema = type({
  resource: type('string').describe(
    'The ID of the resource. For the duration of the beta, this resource is always a task, and this task must exist in the project in which the rule is created.',
  ),
  action_data: type('unknown').describe(
    'The dynamic keys and values of the request. These fields are intended to be used in the action for the rule associated with this trigger.',
  ),
})

export type RuleTriggerRequest = typeof RuleTriggerRequestSchema.infer

export const RuleTriggerResponseSchema = type({
  'message?': type('string').describe('Message providing more detail about the result'),
})

export type RuleTriggerResponse = typeof RuleTriggerResponseSchema.infer

export const RemoveCustomFieldSettingRequestSchema = type({
  custom_field: type('string').describe('The custom field to remove from this portfolio.'),
})

export type RemoveCustomFieldSettingRequest = typeof RemoveCustomFieldSettingRequestSchema.infer

export const RemoveFollowersRequestSchema = type({
  followers: type('string').describe(
    'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  ),
})

export type RemoveFollowersRequest = typeof RemoveFollowersRequestSchema.infer

export const RemoveMembersRequestSchema = type({
  members: type('string').describe(
    'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  ),
})

export type RemoveMembersRequest = typeof RemoveMembersRequestSchema.infer

export const ResourceExportFiltersSchema = type({
  'assigned_by.any?': type('string[]').describe(
    'Filter by the users who assigned the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
  ),
  'assignee.any?': type('string[]').describe(
    'Filter by the users who are assigned to the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
  ),
  'commented_on_by.any?': type('string[]').describe(
    'Filter by the users who commented on the resource. This array accepts a list of user GIDs.',
  ),
  'created_at.after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Filter results to resources created after a specified date and time.'),
  'created_at.before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Filter results to resources created before a specified date and time.'),
  'created_by.any?': type('string[]').describe(
    'Filter by the users who created the resource. This array accepts a list of user GIDs.',
  ),
  'followers.any?': type('string[]').describe(
    'Filter by the users who are following the resource. This array accepts a list of user GIDs.',
  ),
  'liked_by.any?': type('string[]').describe(
    'Filter by the users who liked the resource. This array accepts a list of user GIDs.',
  ),
  'modified_at.after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Filter results to resources modified after a specified date and time.'),
  'modified_at.before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Filter results to resources modified before a specified date and time.'),
}).describe(
  'Filters to apply to a resource that will be exported. These filters can be used to narrow down the resources that are included in the export.',
)

export type ResourceExportFilters = typeof ResourceExportFiltersSchema.infer

export const ResourceExportRequestParameterSchema = type({
  'resource_type?': type('string').describe(
    'The type of the resource to be exported. This can be a task, team, or message.',
  ),
  'filters?': ResourceExportFiltersSchema,
  'fields?': type('string[]').describe(
    'An array of fields to include for the resource type. If not provided, all non-optional fields for the resource type will be included. This conforms to the fields optional parameter available for all Asana endpoints which is documented [here](https://developers.asana.com/docs/inputoutput-options)',
  ),
})

export type ResourceExportRequestParameter = typeof ResourceExportRequestParameterSchema.infer

export const ResourceExportRequestSchema = type({
  'workspace?': type('string').describe('Gid of a workspace.'),
  'export_request_parameters?': type(ResourceExportRequestParameterSchema)
    .array()
    .describe(
      'An object containing the parameters for the export request. The keys of this object are the GIDs of the resources to be exported. The values are objects with additional parameters for each resource.',
    ),
}).describe(
  'A *resource_export* request starts a job to bulk export objects for one or more resources.',
)

export type ResourceExportRequest = typeof ResourceExportRequestSchema.infer

export const ResourceExportResponseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type('string').describe(
    'A *resource_export* object represents a request to bulk export objects for one or more resources.',
  ),
  'status?': type("'not_started' | 'in_progress' | 'succeeded' | 'failed'").describe(
    'The current status of this job.',
  ),
  'new_resource_export?': ResourceExportCompactSchema,
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type ResourceExportResponse = typeof ResourceExportResponseSchema.infer

export const GraphExportRequestSchema = type({
  'parent?': type('string').describe(
    'Globally unique ID of the parent object: goal, project, portfolio, or team.',
  ),
}).describe('A *graph_export* request starts a job to export data starting from a parent object.')

export type GraphExportRequest = typeof GraphExportRequestSchema.infer

export const GraphExportResponseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'resource_subtype?': type('string').describe(
    'A *graph_export* object represents a request to export the data starting from a parent object',
  ),
  'status?': type("'not_started' | 'in_progress' | 'succeeded' | 'failed'").describe(
    'The current status of this job.',
  ),
  'new_graph_export?': GraphExportCompactSchema,
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type GraphExportResponse = typeof GraphExportResponseSchema.infer

export const RateCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'parent?': ProjectCompactSchema,
  'resource?': UserCompactSchema,
  'rate?': type('number').describe('The monetary value of the rate.'),
  'currency_code?': type('string').describe(
    'The currency code of the rate, set at the domain level.',
  ),
  'created_by?': UserCompactSchema,
}).describe(
  'A *rate* is a monetary value assigned to a resource - `user` or `placeholder` - for a given `parent` object.',
)

export type RateCompact = typeof RateCompactSchema.infer

export const RateBaseSchema = RateCompactSchema

export type RateBase = typeof RateBaseSchema.infer

export const RateRequestSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  parent: type('string').describe('Globally unique ID of the parent object: project.'),
  resource: type('string').describe(
    'Globally unique ID of the resource object: user or placeholder.',
  ),
  rate: type('number').describe('The monetary value of the rate.'),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type RateRequest = typeof RateRequestSchema.infer

export const RateUpdateRequestSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'rate?': type('number').describe('The monetary value of the rate.'),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type RateUpdateRequest = typeof RateUpdateRequestSchema.infer

export const RateResponseSchema = type(RateCompactSchema).and(type({}))

export type RateResponse = typeof RateResponseSchema.infer

export const PlaceholderCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe("The placeholder's name."),
}).describe(
  'A *placeholder* object represents a placeholder in Asana that can be used to represent a placeholder user.',
)

export type PlaceholderCompact = typeof PlaceholderCompactSchema.infer

export const PlaceholderRateCompactSchema = type(RateCompactSchema).and(
  type({ 'resource?': PlaceholderCompactSchema }),
)

export type PlaceholderRateCompact = typeof PlaceholderRateCompactSchema.infer

export const RateOrPlaceholderCompactSchema = type(RateCompactSchema).or(
  PlaceholderRateCompactSchema,
)

export type RateOrPlaceholderCompact = typeof RateOrPlaceholderCompactSchema.infer

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = typeof SectionBaseSchema.infer

export const SectionRequestSchema = type({
  name: type('string').describe(
    'The text to be displayed as the section name. This cannot be an empty string.',
  ),
  'insert_before?': type('string').describe(
    'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
  ),
  'insert_after?': type('string').describe(
    'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
  ),
})

export type SectionRequest = typeof SectionRequestSchema.infer

export const SectionResponseSchema = type(SectionCompactSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'project?': ProjectCompactSchema,
    'projects?': type(ProjectCompactSchema)
      .array()
      .describe('*Deprecated - please use project instead*'),
  }),
)

export type SectionResponse = typeof SectionResponseSchema.infer

export const SectionTaskInsertRequestSchema = type({
  task: type('string').describe('The task to add to this section.'),
  'insert_before?': type('string').describe(
    'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
  ),
  'insert_after?': type('string').describe(
    'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
  ),
})

export type SectionTaskInsertRequest = typeof SectionTaskInsertRequestSchema.infer

export const StatusUpdateBaseSchema = type(StatusUpdateCompactSchema).and(
  type({
    text: type('string').describe('The text content of the status update.'),
    'html_text?': type('string').describe(
      '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
    ),
    status_type: type(
      "'on_track' | 'at_risk' | 'off_track' | 'on_hold' | 'complete' | 'achieved' | 'partial' | 'missed' | 'dropped'",
    ).describe(
      'The type associated with the status update. This represents the current state of the object this object is on.\n\nThe valid values for `status_type` depend on the parent of the status update:\n- Projects: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Portfolios: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Goals: `on_track`, `at_risk`, `off_track`, `achieved`, `partial`, `missed`, `dropped`.',
    ),
  }),
)

export type StatusUpdateBase = typeof StatusUpdateBaseSchema.infer

export const StatusUpdateRequestSchema = type(StatusUpdateBaseSchema).and(
  type({
    parent: type('string').describe(
      'The id of parent to send this status update to. This can be a project, goal or portfolio.',
    ),
  }),
)

export type StatusUpdateRequest = typeof StatusUpdateRequestSchema.infer

export const ReactionSummaryItemCompactSchema = type({
  'emoji_base?': type('string').describe('The emoji base character used in the reaction.'),
  'variant?': type('string').describe('The full emoji string used in the reaction.'),
  'count?': type('number').describe(
    'The number of reactions with the emoji variant on the object.',
  ),
  'reacted?': type('boolean').describe(
    'Whether the current user has reacted with the emoji variant on the object.',
  ),
}).describe('A summary of an emoji reaction on an object.')

export type ReactionSummaryItemCompact = typeof ReactionSummaryItemCompactSchema.infer

export const StatusUpdateResponseSchema = type(StatusUpdateBaseSchema).and(
  type({
    'author?': UserCompactSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'created_by?': UserCompactSchema,
    'hearted?': type('boolean').describe(
      '*Deprecated - please use liked instead* True if the status is hearted by the authorized user, false if not.',
    ),
    'hearts?': type(LikeSchema)
      .array()
      .describe(
        '*Deprecated - please use likes instead* Array of likes for users who have hearted this status.',
      ),
    'liked?': type('boolean').describe(
      'True if the status is liked by the authorized user, false if not.',
    ),
    'likes?': type(LikeSchema)
      .array()
      .describe('Array of likes for users who have liked this status.'),
    'reaction_summary?': type(ReactionSummaryItemCompactSchema)
      .array()
      .describe('Summary of emoji reactions on this status.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the status.*',
    ),
    'num_hearts?': type('number.integer').describe(
      '*Deprecated - please use likes instead* The number of users who have hearted this status.',
    ),
    'num_likes?': type('number.integer').describe(
      'The number of users who have liked this status.',
    ),
    'parent?': type(ProjectCompactSchema).and(
      type({}).describe(
        'The parent of the status update. This can be a project, goal or portfolio, and indicates that this status was sent on that object.',
      ),
    ),
  }),
)

export type StatusUpdateResponse = typeof StatusUpdateResponseSchema.infer

export const StoryBaseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which this resource was created.'),
  'resource_subtype?': type('string').describe(
    'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
  ),
  'text?': type('string').describe(
    'The plain text of the comment to add. Cannot be used with html_text.',
  ),
  'html_text?': type('string').describe(
    '[Opt In](/docs/inputoutput-options). HTML formatted text for a comment. This will not include the name of the creator. See [rich text](/docs/rich-text).',
  ),
  'is_pinned?': type('boolean').describe(
    '*Conditional*. Whether the story should be pinned on the resource.',
  ),
  'sticker_name?': type(
    "'green_checkmark' | 'people_dancing' | 'dancing_unicorn' | 'heart' | 'party_popper' | 'people_waving_flags' | 'splashing_narwhal' | 'trophy' | 'yeti_riding_unicorn' | 'celebrating_people' | 'determined_climbers' | 'phoenix_spreading_love'",
  ).describe('The name of the sticker in this story. `null` if there is no sticker.'),
}).describe('A story represents an activity associated with an object in the Asana system.')

export type StoryBase = typeof StoryBaseSchema.infer

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = typeof StoryRequestSchema.infer

export const TaskStoryCreateRequestSchema = type(StoryBaseSchema).and(
  type({
    'parent_comment?': type('string').describe(
      'The GID of the top-level comment envelope to reply to, exposed as `comment_gid` on story reads. This is not the story `gid`. Retrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid`. The parent must belong to the task in the request URL and must not itself be a reply. Works with either `text` or `html_text`. Omit this input to create a top-level comment.',
    ),
  }),
)

export type TaskStoryCreateRequest = typeof TaskStoryCreateRequestSchema.infer

export const StoryResponseDatesSchema = type({
  'start_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
    ),
  'due_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
    ),
  'due_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
  ),
}).describe('*Conditional*')

export type StoryResponseDates = typeof StoryResponseDatesSchema.infer

export const TagCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe(
    'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
  ),
}).describe(
  'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
)

export type TagCompact = typeof TagCompactSchema.infer

export const StoryResponseSchema = type(StoryBaseSchema).and(
  type({
    'comment_gid?': type('string | null').describe(
      "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
    ),
    'anchor_gid?': type('string | null').describe(
      "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
    ),
    'created_by?': UserCompactSchema,
    'type?': "'comment' | 'system'",
    'is_editable?': type('boolean').describe(
      '*Conditional*. Whether the text of the story can be edited after creation.',
    ),
    'is_edited?': type('boolean').describe(
      '*Conditional*. Whether the text of the story has been edited after creation.',
    ),
    'hearted?': type('boolean').describe(
      '*Deprecated - please use likes instead*\n*Conditional*. True if the story is hearted by the authorized user, false if not.',
    ),
    'hearts?': type(LikeSchema)
      .array()
      .describe(
        '*Deprecated - please use likes instead*\n\n*Conditional*. Array of likes for users who have hearted this story.',
      ),
    'num_hearts?': type('number.integer').describe(
      '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
    ),
    'liked?': type('boolean').describe(
      '*Conditional*. True if the story is liked by the authorized user, false if not.',
    ),
    'likes?': type(LikeSchema)
      .array()
      .describe('*Conditional*. Array of likes for users who have liked this story.'),
    'num_likes?': type('number.integer').describe(
      '*Conditional*. The number of users who have liked this story.',
    ),
    'reaction_summary?': type(ReactionSummaryItemCompactSchema)
      .array()
      .describe('Summary of emoji reactions on this story.'),
    'previews?': type(PreviewSchema)
      .array()
      .describe(
        '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>attachments:read</code></p>\n\n*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
      ),
    'old_name?': type('string').describe(
      '*Conditional* The previous name of the task before a name change.',
    ),
    'new_name?': type('string | null').describe(
      '*Conditional* The updated name of the task after a name change.',
    ),
    'old_dates?': StoryResponseDatesSchema,
    'new_dates?': StoryResponseDatesSchema,
    'old_resource_subtype?': type('string').describe('*Conditional*'),
    'new_resource_subtype?': type('string').describe('*Conditional*'),
    'story?': StoryCompactSchema.describe('*Conditional*'),
    'assignee?': UserCompactSchema.describe('*Conditional*'),
    'follower?': UserCompactSchema.describe('*Conditional*'),
    'old_section?': SectionCompactSchema.describe('*Conditional*'),
    'new_section?': SectionCompactSchema.describe('*Conditional*'),
    'task?': TaskCompactSchema.describe('*Conditional*'),
    'project?': ProjectCompactSchema.describe('*Conditional*'),
    'tag?': TagCompactSchema.describe('*Conditional*'),
    'custom_field?': CustomFieldCompactSchema.describe('*Conditional*'),
    'old_text_value?': type('string').describe(
      '*Conditional* The previous value of a text-type field before it was updated.',
    ),
    'new_text_value?': type('string').describe(
      '*Conditional* The new value of a text-type field after it was updated.',
    ),
    'old_number_value?': type('number.integer | null').describe(
      '*Conditional* The previous value of a number-type custom field before the update.',
    ),
    'new_number_value?': type('number.integer').describe(
      '*Conditional* The new value of a number-type custom field after the update.',
    ),
    'old_enum_value?': EnumOptionSchema.describe('*Conditional*'),
    'new_enum_value?': EnumOptionSchema.describe('*Conditional*'),
    'old_date_value?': type(StoryResponseDatesSchema).and(
      type('unknown').describe('*Conditional*. The old value of a date custom field story.'),
    ),
    'new_date_value?': type(StoryResponseDatesSchema).and(
      type('unknown').describe('*Conditional* The new value of a date custom field story.'),
    ),
    'old_people_value?': type(UserCompactSchema)
      .array()
      .describe('*Conditional*. The old value of a people custom field story.'),
    'new_people_value?': type(UserCompactSchema)
      .array()
      .describe('*Conditional*. The new value of a people custom field story.'),
    'old_multi_enum_values?': type(EnumOptionSchema)
      .array()
      .describe('*Conditional*. The old value of a multi-enum custom field story.'),
    'new_multi_enum_values?': type(EnumOptionSchema)
      .array()
      .describe('*Conditional*. The new value of a multi-enum custom field story.'),
    'new_approval_status?': type('string').describe(
      '*Conditional*. The new value of approval status.',
    ),
    'old_approval_status?': type('string').describe(
      '*Conditional*. The old value of approval status.',
    ),
    'duplicate_of?': TaskCompactSchema.describe('*Conditional*'),
    'duplicated_from?': TaskCompactSchema.describe('*Conditional*'),
    'dependency?': TaskCompactSchema.describe('*Conditional*'),
    'source?': type("'web' | 'email' | 'mobile' | 'api' | 'unknown'").describe(
      'The component of the Asana product the user used to trigger the story.',
    ),
    'target?': type(TaskCompactSchema).and(
      type({}).describe('The object this story is associated with. Currently may only be a task.'),
    ),
  }),
)

export type StoryResponse = typeof StoryResponseSchema.infer

export const RecordItemBaseSchema = RecordItemCompactSchema

export type RecordItemBase = typeof RecordItemBaseSchema.infer

export const RecordItemRequestSchema = type(RecordItemCompactSchema).and(
  type({
    table: type('string').describe('The table in which this record will be created.'),
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      ),
    }).describe(
      "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
    ),
    'unique_fingerprint?': type('string').describe(
      'An optional client-provided identifier used to deduplicate record creation within a table. If a record already exists in the table with the same `unique_fingerprint`, the request fails with a `409 Conflict` error rather than creating a duplicate.',
    ),
    'default_access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
      "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
    ),
    name: 'unknown',
  }),
)

export type RecordItemRequest = typeof RecordItemRequestSchema.infer

export const RecordItemUpdateRequestSchema = type({
  'name?': type('string').describe('The name of the record.'),
  'default_access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
    "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
  ),
  'custom_fields?': type({
    '[string]': type('string').describe(
      '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
    ),
  }).describe(
    "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
  ),
})

export type RecordItemUpdateRequest = typeof RecordItemUpdateRequestSchema.infer

export const RecordItemResponseSchema = type(RecordItemCompactSchema).and(
  type({
    'table?': type(TableCompactSchema).and(
      type('unknown | null').describe(
        "The table that this record belongs to. Omitted if you don't have access to the table, or null if the record has no associated table.",
      ),
    ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe('The workspace this record belongs to.'),
    ),
    'custom_fields?': type(CustomFieldResponseSchema)
      .array()
      .describe('Array of custom field values applied to the record.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this record was last modified.'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'deleted_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The time at which this resource was deleted, or null if it has not been deleted.'),
    'created_by?': UserCompactSchema,
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'comment_count?': type('number.integer').describe('The number of comments on the record.'),
    'is_in_archived_table?': type('boolean').describe(
      "True if the record's table is archived, false if not.",
    ),
    'default_access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
      "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
    ),
  }),
)

export type RecordItemResponse = typeof RecordItemResponseSchema.infer

export const TableBaseSchema = TableCompactSchema

export type TableBase = typeof TableBaseSchema.infer

export const TableRequestSchema = type(TableCompactSchema).and(
  type({
    workspace: type('string').describe(
      '*Create-only*. The workspace or organization in which this table will be created. Once created, tables cannot be moved to a different workspace.',
    ),
    name: 'unknown',
  }),
)

export type TableRequest = typeof TableRequestSchema.infer

export const TableUpdateRequestSchema = type({
  'name?': type('string').describe('The name of the table.'),
  'default_access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
    'The default access level for users who join or are added as members of the table.',
  ),
})

export type TableUpdateRequest = typeof TableUpdateRequestSchema.infer

export const CustomFieldTableSettingCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
}).describe(
  'A *custom field table setting* represents the many-to-many join of a custom field and a table, storing information relevant to that particular pairing.',
)

export type CustomFieldTableSettingCompact = typeof CustomFieldTableSettingCompactSchema.infer

export const CustomFieldTableSettingBaseSchema = CustomFieldTableSettingCompactSchema

export type CustomFieldTableSettingBase = typeof CustomFieldTableSettingBaseSchema.infer

export const CustomFieldTableSettingResponseSchema = type(CustomFieldTableSettingCompactSchema).and(
  type({
    'custom_field?': type(CustomFieldCompactSchema).and(
      type({}).describe('The custom field that is applied to the table.'),
    ),
    'is_important?': type('boolean').describe(
      '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a table.',
    ),
  }),
)

export type CustomFieldTableSettingResponse = typeof CustomFieldTableSettingResponseSchema.infer

export const TableResponseSchema = type(TableCompactSchema).and(
  type({
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this table was last modified.'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        '*Create-only*. The workspace or organization this table is associated with. Once created, tables cannot be moved to a different workspace. This attribute can only be specified at creation time.',
      ),
    ),
    'custom_field_settings?': type(CustomFieldTableSettingResponseSchema)
      .array()
      .describe(
        'Array of custom field definitions that are enabled for the table. These represent which custom fields are available to records in the table, but do not include any values.',
      ),
    'default_access_level?': type("'admin' | 'editor' | 'commenter' | 'viewer'").describe(
      'The default access level for users who join or are added as members of the table.',
    ),
  }),
)

export type TableResponse = typeof TableResponseSchema.infer

export const TagBaseSchema = type(TagCompactSchema).and(
  type({
    'color?': type(
      type.enumerated(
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
      ),
    )
      .or('null')
      .describe('Color of the tag.'),
    'notes?': type('string').describe(
      'Free-form textual information associated with the tag (i.e. its description).',
    ),
  }),
)

export type TagBase = typeof TagBaseSchema.infer

export const TagCreateTagForWorkspaceRequestSchema = type(TagBaseSchema).and(
  type({
    'followers?': type('string[]').describe(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
  }),
)

export type TagCreateTagForWorkspaceRequest = typeof TagCreateTagForWorkspaceRequestSchema.infer

export const TagBaseRequestSchema = TagBaseSchema

export type TagBaseRequest = typeof TagBaseRequestSchema.infer

export const TagCreateRequestSchema = type(TagBaseSchema).and(
  type({
    'followers?': type('string[]').describe(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
    'workspace?': type('string').describe('Gid of an object.'),
  }),
)

export type TagCreateRequest = typeof TagCreateRequestSchema.infer

export const TagUpdateRequestSchema = TagBaseSchema

export type TagUpdateRequest = typeof TagUpdateRequestSchema.infer

export const TagResponseSchema = type(TagBaseSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'followers?': type(UserCompactSchema).array().describe('Array of users following this tag.'),
    'workspace?': WorkspaceCompactSchema,
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
  }),
)

export type TagResponse = typeof TagResponseSchema.infer

export const TaskAddFollowersRequestSchema = type({
  followers: type('string[]').describe(
    'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  ),
})

export type TaskAddFollowersRequest = typeof TaskAddFollowersRequestSchema.infer

export const TaskAddProjectRequestSchema = type({
  project: type('string').describe('The project to add the task to.'),
  'insert_after?': type('string | null').describe(
    'A task in the project to insert the task after, or `null` to insert at the beginning of the list. When used with `section`, `null` will insert at the beginning of the specified section, otherwise the task must be in the specified section.',
  ),
  'insert_before?': type('string | null').describe(
    'A task in the project to insert the task before, or `null` to insert at the end of the list. When used with `section`, `null` will insert at the end of the specified section, otherwise the task must be in the specified section.',
  ),
  'section?': type('string | null').describe(
    'A section in the project to insert the task into. The task will be inserted at the bottom of the section unless combined with `insert_before: null` (end of section) or `insert_after: null` (beginning of section). Can also be combined with non-null `insert_before` or `insert_after` to position relative to a task within the section.',
  ),
})

export type TaskAddProjectRequest = typeof TaskAddProjectRequestSchema.infer

export const TaskAddTagRequestSchema = type({
  tag: type('string').describe("The tag's gid to add to the task."),
})

export type TaskAddTagRequest = typeof TaskAddTagRequestSchema.infer

export const TaskBaseSchema = type(TaskCompactSchema).and(
  type({
    'approval_status?': type("'pending' | 'approved' | 'rejected' | 'changes_requested'").describe(
      '*Conditional* Reflects the approval status of this task. This field is kept in sync with `completed`, meaning `pending` translates to false while `approved`, `rejected`, and `changes_requested` translate to true. If you set completed to true, this field will be set to `approved`.',
    ),
    'assignee_status?': type("'today' | 'upcoming' | 'later' | 'new' | 'inbox'").describe(
      '*Deprecated* Scheduling status of this task for the user it is assigned to. This field can only be set if the assignee is non-null. Setting this field to "inbox" or "upcoming" inserts it at the top of the section, while the other options will insert at the bottom.',
    ),
    'assigned_by?': type(UserCompactSchema).and(
      type('unknown | null').describe(
        'The user who assigned the task. This field is only returned when requesting it via opt_fields, and will be null if the task has no specific assigner (e.g., tasks created without an explicit assigner).',
      ),
    ),
    'completed?': type('boolean').describe(
      'True if the task is currently marked complete, false if not.',
    ),
    'completed_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The time at which this task was completed, or null if the task is incomplete.'),
    'completed_by?': type(UserCompactSchema).and('unknown | null'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'dependencies?': type(AsanaResourceSchema)
      .array()
      .describe(
        '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
      ),
    'dependents?': type(AsanaResourceSchema)
      .array()
      .describe(
        '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
      ),
    'due_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
      ),
    'due_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'The localized date on which this task is due, or null if the task has no due date. This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`.',
      ),
    'external?': type({ 'gid?': 'string', 'data?': 'string' }).describe(
      '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In](/docs/inputoutput-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
    ),
    'html_notes?': type('string').describe(
      '[Opt In](/docs/inputoutput-options). The notes of the text with formatting as HTML. See [rich text](/docs/rich-text).',
    ),
    'hearted?': type('boolean').describe(
      '*Deprecated - please use liked instead* True if the task is hearted by the authorized user, false if not.',
    ),
    'hearts?': type(LikeSchema)
      .array()
      .describe(
        '*Deprecated - please use likes instead* Array of likes for users who have hearted this task.',
      ),
    'has_subtasks_date_mismatch?': type('boolean').describe(
      "[Opt In](/docs/inputoutput-options). True when one or more descendant subtasks have dates outside the task's own date range. This field reflects the latest computed rollup state and returns false when no rollup has been computed.",
    ),
    'is_rendered_as_separator?': type('boolean').describe(
      '[Opt In](/docs/inputoutput-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/reference/sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`. This parameter only applies to regular tasks with `resource_subtype` of `default_task`. Tasks with `resource_subtype` of `milestone`, `approval`, or custom task types will not have this property and cannot be rendered as separators.',
    ),
    'liked?': type('boolean').describe(
      'True if the task is liked by the authorized user, false if not.',
    ),
    'likes?': type(LikeSchema)
      .array()
      .describe('Array of likes for users who have liked this task.'),
    'memberships?': type(TaskMembershipSchema)
      .array()
      .describe(
        '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\n*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
      ),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The time at which this task was last modified.\n\nThe following conditions will change `modified_at`:\n\n- story is created on a task\n- story is trashed on a task\n- attachment is trashed on a task\n- task is assigned or unassigned\n- custom field value is changed\n- the task itself is trashed\n- Or if any of the following fields are updated:\n  - completed\n  - name\n  - due_date\n  - description\n  - attachments\n  - items\n  - schedule_status\n\nThe following conditions will _not_ change `modified_at`:\n\n- moving to a new container (project, portfolio, etc)\n- comments being added to the task (but the stories they generate\n  _will_ affect `modified_at`)',
    ),
    'name?': type('string').describe(
      'Name of the task. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
    ),
    'notes?': type('string').describe(
      'Free-form textual information associated with the task (i.e. its description).',
    ),
    'num_hearts?': type('number.integer').describe(
      '*Deprecated - please use likes instead* The number of users who have hearted this task.',
    ),
    'num_likes?': type('number.integer').describe('The number of users who have liked this task.'),
    'num_subtasks?': type('number.integer').describe(
      '[Opt In](/docs/inputoutput-options). The number of subtasks on this task.\n',
    ),
    'start_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'Date and time on which work begins for the task, or null if the task has no start time. This takes an ISO 8601 date string in UTC and should not be used together with `start_on`.\n*Note: `due_at` must be present in the request when setting or unsetting the `start_at` parameter.*',
      ),
    'start_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'The day on which work begins for the task , or null if the task has no start date. This takes a date with `YYYY-MM-DD` format and should not be used together with `start_at`.\n*Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter.*',
      ),
    'actual_time_minutes?': type('number | null').describe(
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_entries:read</code></p>\n\nThis value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
    ),
  }),
)

export type TaskBase = typeof TaskBaseSchema.infer

export const TaskTemplateCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('Name of the task template.'),
}).describe(
  'A *task template* is an object that allows new tasks to be created with a predefined setup.',
)

export type TaskTemplateCompact = typeof TaskTemplateCompactSchema.infer

export const TaskTemplateBaseSchema = TaskTemplateCompactSchema

export type TaskTemplateBase = typeof TaskTemplateBaseSchema.infer

export const TaskTemplateRecipeCompactSchema = type({
  'name?': type('string').describe('Name of the task that will be created from this template.'),
  'task_resource_subtype?': type("'default_task' | 'milestone_task' | 'approval_task'").describe(
    'The subtype of the task that will be created from this template.',
  ),
})

export type TaskTemplateRecipeCompact = typeof TaskTemplateRecipeCompactSchema.infer

export const TaskTemplateRecipeSchema = type(TaskTemplateRecipeCompactSchema).and(
  type({
    'description?': type('string').describe(
      'Description of the task that will be created from this template.',
    ),
    'html_description?': type('string').describe(
      'HTML description of the task that will be created from this template. See [rich text](/docs/rich-text#reading-rich-text).',
    ),
    'memberships?': type(ProjectCompactSchema)
      .array()
      .describe('Array of projects that the task created from this template will be added to'),
    'relative_start_on?': type('number.integer | null').describe(
      'The number of days after the task has been instantiated on which that the task will start',
    ),
    'relative_due_on?': type('number.integer | null').describe(
      'The number of days after the task has been instantiated on which that the task will be due',
    ),
    'due_time?': type('string | null').describe('The time of day that the task will be due'),
    'dependencies?': type(TaskTemplateRecipeCompactSchema)
      .array()
      .describe('Array of task templates that the task created from this template will depend on'),
    'dependents?': type(TaskTemplateRecipeCompactSchema)
      .array()
      .describe('Array of task templates that will depend on the task created from this template'),
    'followers?': type(UserCompactSchema)
      .array()
      .describe(
        'Array of users that will be added as followers to the task created from this template',
      ),
    'attachments?': type(AttachmentCompactSchema)
      .array()
      .describe('Array of attachments that will be added to the task created from this template'),
    'subtasks?': type(TaskTemplateRecipeCompactSchema)
      .array()
      .describe('Array of subtasks that will be added to the task created from this template'),
    'custom_fields?': type(CustomFieldCompactSchema)
      .array()
      .describe('Array of custom fields that will be added to the task created from this template'),
  }),
)

export type TaskTemplateRecipe = typeof TaskTemplateRecipeSchema.infer

export const TaskTemplateResponseSchema = type(TaskTemplateBaseSchema).and(
  type({
    'name?': type('string').describe('Name of the task template.'),
    'project?': type(ProjectCompactSchema)
      .or('null')
      .describe('The project that this task template belongs to.'),
    'template?': TaskTemplateRecipeSchema.describe(
      'The configuration for the task that will be created from this template.',
    ),
    'created_by?': UserCompactSchema.describe('The user who created this task template.'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this task template was created.'),
  }),
)

export type TaskTemplateResponse = typeof TaskTemplateResponseSchema.infer

export const TaskCountResponseSchema = type({
  'num_tasks?': type('number.integer').describe('The number of tasks in a project.'),
  'num_incomplete_tasks?': type('number.integer').describe(
    'The number of incomplete tasks in a project.',
  ),
  'num_completed_tasks?': type('number.integer').describe(
    'The number of completed tasks in a project.',
  ),
  'num_milestones?': type('number.integer').describe('The number of milestones in a project.'),
  'num_incomplete_milestones?': type('number.integer').describe(
    'The number of incomplete milestones in a project.',
  ),
  'num_completed_milestones?': type('number.integer').describe(
    'The number of completed milestones in a project.',
  ),
}).describe('A response object returned from the task count endpoint.')

export type TaskCountResponse = typeof TaskCountResponseSchema.infer

export const TaskDuplicateRequestSchema = type({
  'name?': type('string').describe('The name of the new task.'),
  'include?': type('string')
    .and(
      /([notes|assignee|subtasks|attachments|tags|followers|projects|dates|dependencies|parent])(,\1)*/,
    )
    .describe(
      'A comma-separated list of fields that will be duplicated to the new task.\n##### Fields\n- assignee\n- attachments\n- dates\n- dependencies\n- followers\n- notes\n- parent\n- projects\n- subtasks\n- tags',
    ),
})

export type TaskDuplicateRequest = typeof TaskDuplicateRequestSchema.infer

export const TaskRemoveFollowersRequestSchema = type({
  followers: type('string[]').describe(
    'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
  ),
})

export type TaskRemoveFollowersRequest = typeof TaskRemoveFollowersRequestSchema.infer

export const TaskRemoveProjectRequestSchema = type({
  project: type('string').describe('The project to remove the task from.'),
})

export type TaskRemoveProjectRequest = typeof TaskRemoveProjectRequestSchema.infer

export const TaskRemoveTagRequestSchema = type({
  tag: type('string').describe("The tag's gid to remove from the task."),
})

export type TaskRemoveTagRequest = typeof TaskRemoveTagRequestSchema.infer

export const TaskTemplateInstantiateTaskRequestSchema = type({
  'name?': type('string').describe(
    'The name of the new task. If not provided, the name of the task template will be used.',
  ),
})

export type TaskTemplateInstantiateTaskRequest =
  typeof TaskTemplateInstantiateTaskRequestSchema.infer

export const TaskRequestBaseSchema = type(TaskBaseSchema).and(
  type({
    'assignee?': type('string | null').describe(
      'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
    ),
    'assignee_section?': type('string | null').describe(
      'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
    ),
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      ),
    }).describe(
      'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, object, or array (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
    ),
    'custom_type?': type('string | null').describe(
      "*Conditional:* You can only set custom_type if task `resource_subtype` is `custom`. GID or globally-unique identifier of a task's custom type. The type must be valid for tasks, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
    ),
    'custom_type_status_option?': type('string | null').describe(
      "*Conditional:* You can only set custom_type_status_option if task `resource_subtype` is `custom` GID or globally-unique identifier of a custom type's status option.",
    ),
    'html_custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
      ),
    }).describe(
      'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
    ),
    'parent?': type('string | null').describe('Gid of a task.'),
  }),
)

export type TaskRequestBase = typeof TaskRequestBaseSchema.infer

export const TaskCreateRequestSchema = type(TaskRequestBaseSchema).and(
  type({
    'followers?': type(
      type('string').describe(
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      ),
    )
      .array()
      .describe(
        '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
      ),
    'projects?': type(type('string').describe('Gid of a project.'))
      .array()
      .describe(
        '*Create-Only* Array of project gids. In order to change projects on an existing task use `addProject` and `removeProject`.',
      ),
    'tags?': type(type('string').describe('Gid of a tag.'))
      .array()
      .describe(
        '*Create-Only* Array of tag gids. In order to change tags on an existing task use `addTag` and `removeTag`.',
      ),
    'workspace?': type('string').describe('Gid of a workspace.'),
  }),
)

export type TaskCreateRequest = typeof TaskCreateRequestSchema.infer

export const TaskUpdateRequestSchema = TaskRequestBaseSchema

export type TaskUpdateRequest = typeof TaskUpdateRequestSchema.infer

export const TaskResponseSchema = type(TaskBaseSchema).and(
  type({
    'assignee?': type(UserCompactSchema).or('null'),
    'assignee_section?': type(SectionCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
        ),
    ),
    'custom_fields?': type(CustomFieldResponseSchema)
      .array()
      .describe(
        'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field_gid` endpoint. The array includes custom fields from projects the task belongs to directly and from projects inherited from its full ancestor chain.',
      ),
    'custom_type?': type(CustomTypeCompactSchema).or('null'),
    'custom_type_status_option?': type(CustomTypeStatusOptionCompactSchema).or('null'),
    'followers?': type(UserCompactSchema).array().describe('Array of users following this task.'),
    'parent?': type(TaskCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          'The parent of this task, or `null` if this is not a subtask. This property cannot be modified using a PUT request but you can change it with the `setParent` endpoint. You can create subtasks by using the subtasks endpoint.',
        ),
    ),
    'projects?': type(ProjectCompactSchema)
      .array()
      .describe(
        '*Create-only.* Array of projects this task is directly associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
      ),
    'effective_memberships?': type(EffectiveTaskMembershipSchema)
      .array()
      .describe(
        '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\nOpt-in, read-only. The union of direct and inherited memberships for this task. If the task is both directly associated with and inherits the same project, the direct membership takes precedence.',
      ),
    'tags?': type(TagCompactSchema)
      .array()
      .describe(
        'Array of tags associated with this task. In order to change tags on an existing task use `addTag` and `removeTag`.',
      ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        '*Create-only*. The workspace this task is associated with. Once created, task cannot be moved to a different workspace. This attribute can only be specified at creation time.',
      ),
    ),
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
  }),
)

export type TaskResponse = typeof TaskResponseSchema.infer

export const TaskSetParentRequestSchema = type({
  parent: type('string').describe('The new parent of the task, or `null` for no parent.'),
  'insert_after?': type('string').describe(
    'A subtask of the parent to insert the task after, or `null` to insert at the beginning of the list.',
  ),
  'insert_before?': type('string').describe(
    'A subtask of the parent to insert the task before, or `null` to insert at the end of the list.',
  ),
})

export type TaskSetParentRequest = typeof TaskSetParentRequestSchema.infer

export const TeamAddUserRequestSchema = type({
  'user?': type('string').describe(
    'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
  ),
}).describe('A user identification object for specification with the addUser/removeUser endpoints.')

export type TeamAddUserRequest = typeof TeamAddUserRequestSchema.infer

export const TeamBaseSchema = TeamCompactSchema

export type TeamBase = typeof TeamBaseSchema.infer

export const TeamMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'user?': UserCompactSchema,
  'team?': TeamCompactSchema,
  'is_guest?': type('boolean').describe('Describes if the user is a guest in the team.'),
  'is_limited_access?': type('boolean').describe(
    'Describes if the user has limited access to the team.',
  ),
  'is_admin?': type('boolean').describe('Describes if the user is a team admin.'),
}).describe("This object represents a user's connection to a team.")

export type TeamMembershipCompact = typeof TeamMembershipCompactSchema.infer

export const TeamMembershipBaseSchema = TeamMembershipCompactSchema

export type TeamMembershipBase = typeof TeamMembershipBaseSchema.infer

export const TeamMembershipResponseSchema = TeamMembershipCompactSchema

export type TeamMembershipResponse = typeof TeamMembershipResponseSchema.infer

export const TeamRemoveUserRequestSchema = type({
  'user?': type('string').describe(
    'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
  ),
}).describe('A user identification object for specification with the addUser/removeUser endpoints.')

export type TeamRemoveUserRequest = typeof TeamRemoveUserRequestSchema.infer

export const TeamRequestSchema = type(TeamCompactSchema).and(
  type({
    'description?': type('string').describe('The description of the team.\n'),
    'html_description?': type('string').describe(
      'The description of the team with formatting as HTML. See [rich text](/docs/rich-text).\n',
    ),
    'organization?': type('string').describe(
      'The organization/workspace the team belongs to. This must be the same organization you are in and cannot be changed once set.\n',
    ),
    'visibility?': type("'secret' | 'request_to_join' | 'public'").describe(
      'The visibility of the team to users in the same organization\n',
    ),
    'edit_team_name_or_description_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe('Controls who can edit team name and description\n'),
    'edit_team_visibility_or_trash_team_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe('Controls who can edit team visibility and trash teams\n'),
    'member_invite_management_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe('Controls who can accept or deny member invites for a given team\n'),
    'guest_invite_management_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe('Controls who can accept or deny guest invites for a given team\n'),
    'join_request_management_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe(
      "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
    ),
    'team_member_removal_access_level?': type("'all_team_members' | 'only_team_admins'").describe(
      'Controls who can remove team members\n',
    ),
    'team_content_management_access_level?': type("'no_restriction' | 'only_team_admins'").describe(
      'Controls who can create and share content with the team\n',
    ),
    'endorsed?': type('boolean').describe('Whether the team has been endorsed\n'),
  }),
)

export type TeamRequest = typeof TeamRequestSchema.infer

export const TeamResponseSchema = type(TeamCompactSchema).and(
  type({
    'description?': type('string').describe(
      '[Opt In](/docs/inputoutput-options). The description of the team.\n',
    ),
    'html_description?': type('string').describe(
      '[Opt In](/docs/inputoutput-options). The description of the team with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).\n',
    ),
    'organization?': type(WorkspaceCompactSchema).and(
      type({}).describe('The organization/workspace the team belongs to.\n'),
    ),
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'visibility?': type("'secret' | 'request_to_join' | 'public'").describe(
      'The visibility of the team to users in the same organization\n',
    ),
    'edit_team_name_or_description_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe('Controls who can edit team name and description\n'),
    'edit_team_visibility_or_trash_team_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe('Controls who can edit team visibility and trash teams\n'),
    'member_invite_management_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe('Controls who can accept or deny member invites for a given team\n'),
    'guest_invite_management_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe('Controls who can accept or deny guest invites for a given team\n'),
    'join_request_management_access_level?': type(
      "'all_team_members' | 'only_team_admins'",
    ).describe(
      "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
    ),
    'team_member_removal_access_level?': type("'all_team_members' | 'only_team_admins'").describe(
      'Controls who can remove team members\n',
    ),
    'team_content_management_access_level?': type("'no_restriction' | 'only_team_admins'").describe(
      'Controls who can create and share content with the team\n',
    ),
    'endorsed?': type('boolean').describe('Whether the team has been endorsed\n'),
    'custom_field_settings?': type(CustomFieldSettingResponseSchema)
      .array()
      .describe('Array of Custom Field Settings applied to the team.'),
  }),
)

export type TeamResponse = typeof TeamResponseSchema.infer

export const TimePeriodBaseSchema = type(TimePeriodCompactSchema).and(
  type({ 'parent?': type(TimePeriodCompactSchema).or('null') }),
)

export type TimePeriodBase = typeof TimePeriodBaseSchema.infer

export const TimePeriodResponseSchema = TimePeriodBaseSchema

export type TimePeriodResponse = typeof TimePeriodResponseSchema.infer

export const UserBaseSchema = UserCompactSchema

export type UserBase = typeof UserBaseSchema.infer

export const UserRequestSchema = UserCompactSchema

export type UserRequest = typeof UserRequestSchema.infer

export const UserUpdateRequestSchema = type(UserCompactSchema).and(
  type({
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      ),
    }).describe(
      'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
    ),
    'html_custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
      ),
    }).describe(
      'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
    ),
  }),
)

export type UserUpdateRequest = typeof UserUpdateRequestSchema.infer

export const UserBaseResponseSchema = type(UserCompactSchema).and(
  type({
    'email?': type('string.email').describe("The user's email address."),
    'photo?': type(
      type({
        'image_21x21?': type('string.url').describe('PNG image of the user at 21x21 pixels.'),
        'image_27x27?': type('string.url').describe('PNG image of the user at 27x27 pixels.'),
        'image_36x36?': type('string.url').describe('PNG image of the user at 36x36 pixels.'),
        'image_60x60?': type('string.url').describe('PNG image of the user at 60x60 pixels.'),
        'image_128x128?': type('string.url').describe('PNG image of the user at 128x128 pixels.'),
        'image_1024x1024?': type('string.url').describe(
          'JPEG image of the user at 1024x1024 pixels.',
        ),
      }),
    )
      .or('null')
      .describe(
        "A map of the user's profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).",
      ),
  }),
)

export type UserBaseResponse = typeof UserBaseResponseSchema.infer

export const UserResponseSchema = type(UserBaseResponseSchema).and(
  type({
    'workspaces?': type(WorkspaceCompactSchema)
      .array()
      .describe(
        'Workspaces and organizations this user may access.\nNote\\: The API will only return workspaces and organizations that also contain the authenticated user.',
      ),
    'custom_fields?': type(CustomFieldCompactSchema).array().describe('Array of Custom Fields.'),
  }),
)

export type UserResponse = typeof UserResponseSchema.infer

export const UserTaskListCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the user task list.'),
  'owner?': UserCompactSchema.describe(
    'The owner of the user task list, i.e. the person whose My Tasks is represented by this resource.',
  ),
  'workspace?': WorkspaceCompactSchema.describe(
    'The workspace in which the user task list is located.',
  ),
}).describe(
  'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
)

export type UserTaskListCompact = typeof UserTaskListCompactSchema.infer

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = typeof UserTaskListBaseSchema.infer

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = typeof UserTaskListRequestSchema.infer

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = typeof UserTaskListResponseSchema.infer

export const WebhookCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'active?': type('boolean').describe(
    'If true, the webhook will send events - if false it is considered inactive and will not generate events.',
  ),
  'resource?': AsanaNamedResourceSchema,
  'target?': type('string.url').describe('The URL to receive the HTTP POST.'),
}).describe(
  'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [event](/reference/events) schema.',
)

export type WebhookCompact = typeof WebhookCompactSchema.infer

export const WebhookFilterSchema = type({
  'resource_type?': type('string').describe(
    'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
  ),
  'resource_subtype?': type('string').describe(
    'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
  ),
  'action?': type('string').describe(
    'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [event](/reference/events) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
  ),
  'fields?': type('string[]').describe(
    '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`\n*Note: Subscriptions created on higher-level resources such as a Workspace, Team, or Portfolio do not support fields.*',
  ),
}).describe(
  'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [event](/reference/events)',
)

export type WebhookFilter = typeof WebhookFilterSchema.infer

export const WebhookRequestSchema = type({
  resource: type('string').describe(
    'A resource ID to subscribe to. Many Asana resources are valid to create webhooks on, but higher-level resources require filters.',
  ),
  target: type('string.url').describe(
    'The URL to receive the HTTP POST. The full URL will be used to deliver events from this webhook (including parameters) which allows encoding of application-specific state when the webhook is created.',
  ),
  'filters?': type(
    type(
      type(WebhookFilterSchema).and(
        type('unknown').describe(
          'A set of filters to specify a whitelist for what types of events will be delivered.',
        ),
      ),
    ).and(type({})),
  )
    .array()
    .describe(
      'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    ),
})

export type WebhookRequest = typeof WebhookRequestSchema.infer

export const WebhookResponseSchema = type(WebhookCompactSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'last_failure_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The timestamp when the webhook last received an error when sending an event to the target.',
    ),
    'last_failure_content?': type('string').describe(
      'The contents of the last error response sent to the webhook when attempting to deliver events to the target.',
    ),
    'last_success_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The timestamp when the webhook last successfully sent an event to the target.'),
    'delivery_retry_count?': type('number.integer').describe(
      'The number of times the webhook has retried delivery of events to the target (resets after a successful attempt).',
    ),
    'next_attempt_after?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The timestamp after which the webhook will next attempt to deliver an event to the target.',
    ),
    'failure_deletion_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The timestamp when the webhook will be deleted if there is no successful attempt to deliver events to the target',
    ),
    'filters?': type(
      type(
        type(WebhookFilterSchema).and(
          type('unknown').describe(
            'A set of filters to specify a whitelist for what types of events will be delivered.',
          ),
        ),
      ).and(type({})),
    )
      .array()
      .describe(
        'Whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
      ),
  }),
)

export type WebhookResponse = typeof WebhookResponseSchema.infer

export const WebhookUpdateRequestSchema = type({
  'filters?': type(
    type(
      type(WebhookFilterSchema).and(
        type('unknown').describe(
          'A set of filters to specify a whitelist for what types of events will be delivered.',
        ),
      ),
    ).and(type({})),
  )
    .array()
    .describe(
      'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    ),
})

export type WebhookUpdateRequest = typeof WebhookUpdateRequestSchema.infer

export const WorkspaceAddUserRequestSchema = type({
  'user?': type('string').describe(
    'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
  ),
}).describe('A user identification object for specification with the addUser/removeUser endpoints.')

export type WorkspaceAddUserRequest = typeof WorkspaceAddUserRequestSchema.infer

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export type WorkspaceBase = typeof WorkspaceBaseSchema.infer

export const WorkspaceMembershipCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'user?': UserCompactSchema,
  'workspace?': WorkspaceCompactSchema,
}).describe('This object determines if a user is a member of a workspace.')

export type WorkspaceMembershipCompact = typeof WorkspaceMembershipCompactSchema.infer

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = typeof WorkspaceMembershipBaseSchema.infer

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = typeof WorkspaceMembershipRequestSchema.infer

export const WorkspaceMembershipResponseSchema = type(WorkspaceMembershipCompactSchema).and(
  type({
    'user_task_list?': UserTaskListCompactSchema.describe(
      'The user\'s "My tasks" in the workspace.',
    ),
    'is_active?': type('boolean').describe(
      'Indicates whether the user is currently associated with the workspace. Returns `true` for users who have joined the workspace or have been invited but not yet accepted.',
    ),
    'is_admin?': type('boolean').describe('Reflects if this user is an admin of the workspace.'),
    'is_guest?': type('boolean').describe('Reflects if this user is a guest of the workspace.'),
    'is_view_only?': type('boolean').describe(
      'Reflects if this user has view only license in the workspace.',
    ),
    'vacation_dates?': type(
      type({
        'start_on?': type('string').describe(
          "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
        ),
        'end_on?': type('string | null').describe(
          "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
        ),
      }),
    )
      .or('null')
      .describe(
        '*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
      ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
  }),
)

export type WorkspaceMembershipResponse = typeof WorkspaceMembershipResponseSchema.infer

export const WorkspaceRemoveUserRequestSchema = type({
  'user?': type('string').describe(
    'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
  ),
}).describe('A user identification object for specification with the addUser/removeUser endpoints.')

export type WorkspaceRemoveUserRequest = typeof WorkspaceRemoveUserRequestSchema.infer

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export type WorkspaceRequest = typeof WorkspaceRequestSchema.infer

export const WorkspaceResponseSchema = type(WorkspaceCompactSchema).and(
  type({
    'email_domains?': type('string.url[]').describe(
      'The email domains that are associated with this workspace.',
    ),
    'is_organization?': type('boolean').describe('Whether the workspace is an *organization*.'),
  }),
)

export type WorkspaceResponse = typeof WorkspaceResponseSchema.infer

export const GoalMembershipResponseSchema = type(GoalMembershipBaseSchema).and(
  type({
    'user?': type(UserCompactSchema).and(
      type({}).describe(
        '*Deprecated: new integrations should prefer the `member` field.* A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
      ),
    ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        '*Deprecated:* A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
      ),
    ),
  }),
)

export type GoalMembershipResponse = typeof GoalMembershipResponseSchema.infer

export const MembershipUpdateRequestSchema = type({
  'access_level?': type('string').describe(
    'The role given to the member. Goals can have access levels `editor` or `commenter`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`.',
  ),
})

export type MembershipUpdateRequest = typeof MembershipUpdateRequestSchema.infer

export const MembershipRequestSchema = type({
  'access_level?': type('string').describe(
    'Sets the access level for the member. Goals can have access levels `viewer`, `commenter`, `editor` or `admin`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`. Custom Fields can have access levels `admin`, `editor` or `user`. Tables accept `admin`, `editor`, or `viewer` on creation. Records accept `admin`, `editor`, `commenter`, or `viewer`.',
  ),
})

export type MembershipRequest = typeof MembershipRequestSchema.infer

export const CreateMembershipRequestSchema = type(MembershipRequestSchema).and(
  type({
    'member?': type('string').describe('The gid of the user or team.'),
    'parent?': type('string').describe(
      'The gid of the `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` to add the member to.',
    ),
    'role?': type('string').describe(
      '*Deprecated: new integrations should use access_level* The role given to the member. Optional argument, will default to `commenter` for goals and the default project role for projects. Can be `editor` or `commenter` for goals. Can be `admin`,`editor` or `commenter` for projects.',
    ),
  }),
)

export type CreateMembershipRequest = typeof CreateMembershipRequestSchema.infer

export const MembershipResponseSchema = type(
  type(
    type(
      type(
        type(type(GoalMembershipResponseSchema).or(ProjectMembershipCompactResponseSchema)).or(
          PortfolioMembershipCompactSchema,
        ),
      ).or(CustomFieldMembershipCompactSchema),
    ).or(CustomTypeMembershipCompactSchema),
  ).or(TableMembershipCompactSchema),
).or(RecordMembershipCompactSchema)

export type MembershipResponse = typeof MembershipResponseSchema.infer

export const UpdateTimeTrackingEntryRequestSchema = type({
  'duration_minutes?': type('number.integer').describe(
    '*Optional*. Time in minutes tracked by the entry',
  ),
  'entered_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    '*Optional*. The day that this entry is logged on. Defaults to today if no day specified',
  ),
  'attributable_to?': type('string').describe(
    '*Optional*. The gid of the project which the time is attributable to.',
  ),
  'assignee?': type('string').describe(
    '*Optional*. The gid of the user which the time is attributed to.',
  ),
  'billable_status?': type("'billable' | 'nonBillable' | 'notApplicable'").describe(
    '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
  ),
  'description?': type('string').describe(
    '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
  ),
  'categories?': type('string[]').describe(
    '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
  ),
})

export type UpdateTimeTrackingEntryRequest = typeof UpdateTimeTrackingEntryRequestSchema.infer

export const CreateTimeTrackingEntryRequestSchema = type({
  'duration_minutes?': type('number.integer').describe(
    'Time in minutes tracked by the entry. Must be greater than 0',
  ),
  'entered_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    '*Optional*. The day that this entry is logged on. Defaults to today if not specified',
  ),
  'attributable_to?': type('string').describe(
    '*Optional*. The gid of the project which the time is attributable to.',
  ),
  'assignee?': type('string').describe(
    "*Optional*. The gid of the user this entry's logged time is attributed to. Defaults to the current user; can only be set to another user if you're their time reviewer or an admin. Reviewer-submitter relationships require the Timesheets and Budgets add-on.",
  ),
  'billable_status?': type("'billable' | 'nonBillable' | 'notApplicable'").describe(
    '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
  ),
  'description?': type('string').describe(
    '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
  ),
  'categories?': type('string[]').describe(
    '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
  ),
})

export type CreateTimeTrackingEntryRequest = typeof CreateTimeTrackingEntryRequestSchema.infer

export const TimeTrackingCategoryCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the time tracking category.'),
  'color?': type(
    "'none' | 'red' | 'orange' | 'yellow-orange' | 'yellow' | 'yellow-green' | 'green' | 'blue-green' | 'aqua' | 'blue' | 'indigo' | 'purple' | 'magenta' | 'hot-pink' | 'pink' | 'cool-gray'",
  ).describe('The color associated with this category for display purposes.'),
}).describe(
  "A *time tracking category* is a label that can be assigned to time tracking entries. Categories are workspace-scoped and allow users to classify logged time (e.g., 'Development', 'Meetings').",
)

export type TimeTrackingCategoryCompact = typeof TimeTrackingCategoryCompactSchema.infer

export const TimeTrackingEntryCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'duration_minutes?': type('number.integer').describe('Time in minutes tracked by the entry.'),
  'entered_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The day that this entry is logged on.'),
  'attributable_to?': type(ProjectCompactSchema).and(
    type({}).describe(
      "The attributable to project specifies which project's budget a time entry should be counted toward, if the task belongs to more than one project. If it only belongs to one project, it should be that project.",
    ),
  ),
  'assignee?': type(UserCompactSchema).and(
    type({}).describe("The user this entry's logged time is attributed to."),
  ),
  'created_by?': type(UserCompactSchema).and(
    type({}).describe('User that created a time tracking entry.'),
  ),
  'categories?': type(TimeTrackingCategoryCompactSchema)
    .array()
    .describe(
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_categories:read</code></p>\n\nThe categories linked to this time tracking entry.',
    ),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type TimeTrackingEntryCompact = typeof TimeTrackingEntryCompactSchema.infer

export const TimeTrackingEntryBaseSchema = type(TimeTrackingEntryCompactSchema).and(
  type({
    'task?': TaskCompactSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'approval_status?': type("'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED'").describe(
      '*Optional*. The current approval status of the entry.',
    ),
    'billable_status?': type("'billable' | 'nonBillable' | 'notApplicable'").describe(
      '*Optional*. The current billable status of the entry.',
    ),
    'description?': type('string').describe('*Optional*. The description of the entry.'),
  }),
)

export type TimeTrackingEntryBase = typeof TimeTrackingEntryBaseSchema.infer

export const TimeTrackingCategoryResponseSchema = type(TimeTrackingCategoryCompactSchema).and(
  type({
    'is_archived?': type('boolean').describe(
      'Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
    ),
  }),
)

export type TimeTrackingCategoryResponse = typeof TimeTrackingCategoryResponseSchema.infer

export const TimeTrackingCategoryBaseRequestSchema = type({
  'name?': type('string').describe(
    "The name of the time tracking category (e.g., 'Development', 'Meetings').",
  ),
  'color?': type(
    "'none' | 'red' | 'orange' | 'yellow-orange' | 'yellow' | 'yellow-green' | 'green' | 'blue-green' | 'aqua' | 'blue' | 'indigo' | 'purple' | 'magenta' | 'hot-pink' | 'pink' | 'cool-gray'",
  ).describe('The color associated with this category for display purposes.'),
})

export type TimeTrackingCategoryBaseRequest = typeof TimeTrackingCategoryBaseRequestSchema.infer

export const TimeTrackingCategoryCreateRequestSchema = type(
  TimeTrackingCategoryBaseRequestSchema,
).and(
  type({
    workspace: type('string').describe('Globally unique identifier for the workspace.'),
    name: 'unknown',
  }),
)

export type TimeTrackingCategoryCreateRequest = typeof TimeTrackingCategoryCreateRequestSchema.infer

export const TimeTrackingCategoryUpdateRequestSchema = type(
  TimeTrackingCategoryBaseRequestSchema,
).and(
  type({
    'is_archived?': type('boolean').describe(
      '*Optional*. Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
    ),
  }),
)

export type TimeTrackingCategoryUpdateRequest = typeof TimeTrackingCategoryUpdateRequestSchema.infer

export const CreateTimesheetApprovalStatusRequestSchema = type({
  user: type('string').describe('Globally unique identifier for the user whose timesheet this is.'),
  workspace: type('string').describe('Globally unique identifier for the workspace.'),
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date of the timesheet week (must be a Monday or Sunday).'),
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The end date of the timesheet week (must be the following Sunday for Monday starts, or the following Saturday for Sunday starts).',
  ),
}).describe('A request to create a timesheet approval status.')

export type CreateTimesheetApprovalStatusRequest =
  typeof CreateTimesheetApprovalStatusRequestSchema.infer

export const UpdateTimesheetApprovalStatusRequestSchema = type({
  approval_status: type("'submitted' | 'draft' | 'approved' | 'rejected'").describe(
    'The desired approval status to transition to. Valid transitions depend on the current status of the timesheet approval status.',
  ),
  'message?': type('string').describe(
    'Optional message to include with the transition (e.g., reason for approval or rejection).',
  ),
}).describe('A request to update a timesheet approval status.')

export type UpdateTimesheetApprovalStatusRequest =
  typeof UpdateTimesheetApprovalStatusRequestSchema.infer

export const TimesheetApprovalStatusCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which this resource was created.'),
  'user?': UserCompactSchema.describe('The user whose timesheet this approval status is for.'),
  'workspace?': WorkspaceCompactSchema.describe(
    'The workspace in which the timesheet approval status exists.',
  ),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date of the timesheet week.'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date of the timesheet week.'),
  'approval_status?': type("'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED'").describe(
    'The current approval status of the timesheet.',
  ),
}).describe(
  "A *timesheet approval status* object represents the approval status for a user's timesheet for a given week. It tracks whether the timesheet is in draft, submitted, approved, or rejected status.",
)

export type TimesheetApprovalStatusCompact = typeof TimesheetApprovalStatusCompactSchema.infer

export const TimesheetApprovalStatusResponseSchema = type(TimesheetApprovalStatusCompactSchema).and(
  type({}).describe('A full *timesheet approval status* object with all available fields.'),
)

export type TimesheetApprovalStatusResponse = typeof TimesheetApprovalStatusResponseSchema.infer

export const AccessRequestTargetIdCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
}).describe(
  'A *target id* object represents the target resource that the requester wants access to.',
)

export type AccessRequestTargetIdCompact = typeof AccessRequestTargetIdCompactSchema.infer

export const AccessRequestResponseSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'message?': type('string').describe('The message included in the access request, if any.'),
  'approval_status?': type("'pending' | 'approved' | 'denied'").describe(
    'The current approval status of the request.',
  ),
  'requester?': UserCompactSchema.describe('The user who made the access request.'),
  'target?': AccessRequestTargetIdCompactSchema.describe(
    'The target resource that the requester wants access to.',
  ),
}).describe(
  "A *access request* object represents a request to access a shareable resource within Asana. It includes the requester's information, approval status, and target resource details.",
)

export type AccessRequestResponse = typeof AccessRequestResponseSchema.infer

export const AccessRequestCreateRequestSchema = type({
  target: type('string').describe(
    'The access requestable object that the user is requesting access to. This is the gid of the target. Supports projects and portfolios.',
  ),
  'message?': type('string | null').describe(
    'The optional message to include with the access request. This can be used to provide context or additional information about the request.',
  ),
}).describe('A request to create shareable access for a user.')

export type AccessRequestCreateRequest = typeof AccessRequestCreateRequestSchema.infer

export const AccessRequestApproveRequestSchema = type({
  'access_request_gid?': type('string').describe(
    'The ID of the access request that the user is approving.',
  ),
}).describe('A request to approve access for a user.')

export type AccessRequestApproveRequest = typeof AccessRequestApproveRequestSchema.infer

export const AccessRequestRejectRequestSchema = type({
  'access_request_gid?': type('string').describe(
    'The ID of the access request that the user is rejecting.',
  ),
}).describe('A request to reject access for a user.')

export type AccessRequestRejectRequest = typeof AccessRequestRejectRequestSchema.infer

export const ReactionCompactSchema = type({
  'gid?': type('string').describe('The ID of the reaction object.'),
  'emoji?': type('string').describe('The emoji string used in the reaction.'),
  'user?': UserCompactSchema,
}).describe('An emoji reaction on an object.')

export type ReactionCompact = typeof ReactionCompactSchema.infer

export const RbacRoleCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the role.'),
  'description?': type('string').describe('The description of the role.'),
  'is_standard_role?': type('boolean').describe(
    'Whether the role is a standard role or a custom role. Defaults to `false`.',
  ),
}).describe('A *role* represents a group of permissions that can be assigned to a user or team.')

export type RbacRoleCompact = typeof RbacRoleCompactSchema.infer

export const RbacRoleBaseSchema = type(RbacRoleCompactSchema).and(
  type({
    'creation_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this role was created.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this role was last modified.'),
    'base_role_type?': type("'guest' | 'member' | 'admin' | 'super_admin' | 'csm'").describe(
      'The base role type of the role.',
    ),
    'permissions?': type({
      'create_app_authorization?': type('boolean').describe(
        'Controls whether users with this role can create app authorizations',
      ),
      'create_pat_authorization?': type('boolean').describe(
        'Controls whether users with this role can create PAT authorizations',
      ),
      'share_goal_with_domain?': type('boolean').describe(
        'Controls whether users with this role can create company-wide goals',
      ),
      'share_portfolios_with_org?': type('boolean').describe(
        'Controls whether users with this role can create portfolios that are shared with the organization and share existing portfolios to the organization',
      ),
      'assign_roles?': type('boolean').describe(
        'Controls whether users with this role can assign guest, member, and admin roles to other users',
      ),
      'manage_roles?': type('boolean').describe(
        'Controls whether users with this role can create, edit, and delete roles',
      ),
      'export_project_data?': type('boolean').describe(
        'Controls whether users with this role can export project data',
      ),
      'task_deletion_policy?': type("'all' | 'owned' | 'none'").describe(
        'Determines what tasks users with this role are allowed to delete',
      ),
      'download_mobile_attachments?': type('boolean').describe(
        'Controls whether users with this role can download attachments from mobile app',
      ),
      'import_data?': type('boolean').describe(
        'Controls whether users with this role can import data into the domain',
      ),
      'create_global_custom_fields?': type('boolean').describe(
        'Controls whether users with this role can create global custom fields',
      ),
      'upload_attachments?': type('boolean').describe(
        'Controls whether users with this role can upload attachments',
      ),
      'create_team?': type('boolean').describe(
        'Controls whether users with this role can create teams',
      ),
      'allowed_guest_invites?': type("'all' | 'none'").describe(
        'Controls what type of email users with this role are allowed to invite',
      ),
      'create_and_edit_ai_automations?': type('boolean').describe(
        'Controls whether users with this role can create and edit AI automations',
      ),
      'proactive_ai?': type('boolean').describe(
        'Controls whether users with this role can use proactive AI features',
      ),
      'standard_ai?': type('boolean').describe(
        'Controls whether users with this role can use standard AI features',
      ),
      'create_and_edit_ai_teammates?': type('boolean').describe(
        'Controls whether users with this role can create and edit AI teammates',
      ),
      'share_teams_with_org?': type('boolean').describe(
        'Controls whether users with this role can share teams with the organization',
      ),
      'create_goal?': type('boolean').describe(
        'Controls whether users with this role can create goals',
      ),
      'create_project?': type('boolean').describe(
        'Controls whether users with this role can create projects',
      ),
      'create_read_only_link?': type('boolean').describe(
        'Controls whether users with this role can create read-only links',
      ),
      'create_portfolio?': type('boolean').describe(
        'Controls whether users with this role can create portfolios',
      ),
      'view_public_teams?': type('boolean').describe(
        'Controls whether users with this role can view public teams',
      ),
      'view_shared_with_org_projects?': type('boolean').describe(
        'Controls whether users with this role can view projects shared with the organization',
      ),
      'view_shared_with_org_tasks?': type('boolean').describe(
        'Controls whether users with this role can view tasks shared with the organization',
      ),
      'view_shared_with_org_portfolios?': type('boolean').describe(
        'Controls whether users with this role can view portfolios shared with the organization',
      ),
    }).describe('The permissions of the role.'),
  }),
)

export type RbacRoleBase = typeof RbacRoleBaseSchema.infer

export const RbacRoleResponseSchema = type(RbacRoleBaseSchema).and(
  type({
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        '*Create-only*. The workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
      ),
    ),
  }),
)

export type RbacRoleResponse = typeof RbacRoleResponseSchema.infer

export const RbacRoleRequestSchema = type(RbacRoleBaseSchema).and(
  type({
    base_role_type: type("'guest' | 'member' | 'admin'").describe(
      'The base role type of the role.',
    ),
    workspace: type('string').describe(
      '*Create-only*. The GID of the workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
    ),
    name: 'unknown',
    description: 'unknown',
  }),
)

export type RbacRoleRequest = typeof RbacRoleRequestSchema.infer

export const RbacRoleUpdateRequestSchema = RbacRoleBaseSchema

export type RbacRoleUpdateRequest = typeof RbacRoleUpdateRequestSchema.infer

export const AiStudioRunCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
}).describe(
  'A single AI Studio run (rule execution), representing the credits consumed by one execution of an AI Studio rule.',
)

export type AiStudioRunCompact = typeof AiStudioRunCompactSchema.infer

export const AiStudioRunResponseSchema = type(AiStudioRunCompactSchema).and(
  type({
    'rule?': type(type({ 'gid?': 'string', 'resource_type?': 'string', 'name?': 'string' }))
      .or('null')
      .describe(
        'The rule (AutomationStep) that ran, as a compact reference. Non-null for both standalone rules and multi-step automation steps as long as the step still exists. `null` if the step was deleted after the run. The Rules API is not yet public, so this is not dereferenceable today, but the shape is forward-compatible (consumers can key off `rule.gid`).',
      ),
    'automation?': type(type({ 'gid?': 'string', 'resource_type?': 'string', 'name?': 'string' }))
      .or('null')
      .describe(
        'The multi-step automation (AutomationWorkflow) the step belonged to when it ran. `null` for standalone rules. Non-null for workflow steps regardless of whether the step itself was later deleted. Each step of a multi-step automation run is returned as its own row with the same `automation`, so group by `automation.gid` to reconstruct per-automation usage. Not dereferenceable yet (no public Automations API).',
      ),
    'rule_owner?': type(UserCompactSchema).and(
      type({ 'email?': 'string' }).describe('The user who owns the rule.'),
    ),
    'triggered_by?': type(UserCompactSchema).and(
      type({ 'email?': 'string' }).describe(
        'The user the run executed as, and to whom the credits are attributed. Usually the same as `rule_owner`, but can differ for chained or AI-teammate-triggered runs.',
      ),
    ),
    'triggering_container?': type(
      type({ 'gid?': 'string', 'resource_type?': "'project' | 'portfolio'" }),
    )
      .or('null')
      .describe(
        'The object the rule lives in (its container) — a project or portfolio — as a compact reference. `null` if the container is unavailable.',
      ),
    'division?': type(type({ 'gid?': 'string', 'resource_type?': 'string', 'name?': 'string' }))
      .or('null')
      .describe(
        "The division the actor belonged to at the time of the run, as a compact reference. `null` when division metering is not enabled for the domain. Not dereferenceable yet (no public Division API); `name` reflects the division's current state.",
      ),
    'run_started_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('When the run was triggered.'),
    'run_completed_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        "When the run finished. `null` for runs that did not complete (e.g. cancelled). Runs still in progress don't appear in this endpoint (a usage record exists only once a run is metered), so this is non-null for every success/failed run.",
      ),
    'status?': type("'success' | 'failed' | 'cancelled'").describe('The outcome of the run.'),
    'model?': type('string').describe('The LLM model used for the run.'),
    'credits_used?': type('number').describe('The number of credits consumed by the run.'),
    'credit_source?': type("'paid' | 'free'").describe(
      'Whether the credits were drawn from a paid or free balance.',
    ),
  }).describe(
    'A single AI Studio run (rule execution). The `gid` is stable and serves as the de-duplication key for incremental loads.',
  ),
)

export type AiStudioRunResponse = typeof AiStudioRunResponseSchema.infer

export const AiStudioSeatCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
}).describe(
  "A single AI Studio seat allocation, representing one user's access to AI Studio in the workspace.",
)

export type AiStudioSeatCompact = typeof AiStudioSeatCompactSchema.infer

export const AiStudioSeatResponseSchema = type(AiStudioSeatCompactSchema).and(
  type({
    'user?': type(UserCompactSchema).and(
      type({ 'email?': 'string' }).describe('The user who holds the seat.'),
    ),
    'license?': type("'ai_studio_plus' | 'ai_studio_pro' | 'ai_studio_max'").describe(
      "The user's effective AI Studio license tier. `/seats` returns only paid seats, so the free tier is not included.",
    ),
    'state?': type("'active' | 'revoked' | 'expired'").describe('The state of the seat.'),
    'assigned_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the seat was granted/assigned.'),
    'revoked_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('When the seat was revoked or expired. `null` for active seats.'),
    'assigned_by?': type(UserCompactSchema).and(
      type(type({}))
        .or('null')
        .describe('The user who assigned the seat. `null` when assigned by the system.'),
    ),
  }).describe('A single AI Studio seat allocation (current snapshot).'),
)

export type AiStudioSeatResponse = typeof AiStudioSeatResponseSchema.infer

export const CommandCodingAgentSessionCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'status?': type("'launching' | 'active' | 'completed' | 'failed'").describe(
    'The status of the session.',
  ),
}).describe('A *coding agent session* is a run of a coding agent on a Command ticket or to-do.')

export type CommandCodingAgentSessionCompact = typeof CommandCodingAgentSessionCompactSchema.infer

export const CommandCodeChangeSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'provider?': type("'github' | 'gitlab'").describe(
    'The code hosting integration the code change comes from. New integrations add values, so accept unknown ones.',
  ),
  'number?': type('number.integer').describe('The number of the code change in its repository.'),
  'title?': type('string').describe('The title of the code change.'),
  'url?': type('string').describe('A link to the code change on the code hosting site.'),
  'state?': type("'draft' | 'open' | 'queued' | 'merged' | 'closed' | null").describe(
    'The state of the code change.',
  ),
  'repository?': type({
    'name?': type('string').describe('The name of the repository.'),
    'url?': type('string').describe('A link to the repository.'),
  }).describe('The repository the code change belongs to.'),
  'author?': type(
    type({
      'username?': type('string').describe("The author's username on the code hosting site."),
    }),
  )
    .or('null')
    .describe("The account that opened the code change, or `null` when it isn't known."),
  'coding_agent_session?': type(CommandCodingAgentSessionCompactSchema).and(
    type(type({}))
      .or('null')
      .describe(
        'The coding agent session that opened the code change, or `null` when no coding agent session opened it.',
      ),
  ),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which the code change was opened on the code hosting site.'),
  'merged_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("The time at which the code change was merged, or `null` if it isn't merged."),
}).describe(
  'A *code change* is a pull request or merge request linked to a Command ticket by a code hosting integration.',
)

export type CommandCodeChange = typeof CommandCodeChangeSchema.infer

export const CommandCodingAgentCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The display name of the coding agent.'),
}).describe(
  'A *coding agent* is a third-party agent, such as Cursor, that can work on Command tickets and to-dos.',
)

export type CommandCodingAgentCompact = typeof CommandCodingAgentCompactSchema.infer

export const CommandCodingAgentResponseSchema = type(CommandCodingAgentCompactSchema).and(
  type({
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe('The workspace the coding agent is set up in.'),
    ),
  }),
)

export type CommandCodingAgentResponse = typeof CommandCodingAgentResponseSchema.infer

export const CommandTicketCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the ticket.'),
  'short_id?': type('string | null').describe(
    "Human-readable ID made of the teamspace's ticket prefix and a number. `null` when the ticket has no teamspace.",
  ),
}).describe('A *ticket* is a piece of work in a Command teamspace, a release, or both.')

export type CommandTicketCompact = typeof CommandTicketCompactSchema.infer

export const CommandTodoCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the to-do.'),
}).describe('A *to-do* is a checklist item on a Command ticket.')

export type CommandTodoCompact = typeof CommandTodoCompactSchema.infer

export const CommandCodingAgentSessionResponseSchema = type(
  CommandCodingAgentSessionCompactSchema,
).and(
  type({
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe('The workspace the session runs in.'),
    ),
    'coding_agent?': type(CommandCodingAgentCompactSchema).and(
      type({}).describe('The coding agent running the session.'),
    ),
    'target?': type(CommandTicketCompactSchema)
      .or(CommandTodoCompactSchema)
      .describe('The ticket or to-do the session works on.'),
    'fail_reason?': type(
      "'missing_api_key' | 'missing_teamspace' | 'missing_settings' | 'provider_error' | null",
    ).describe('Why the session failed. `null` unless `status` is `failed`.'),
    'external_url?': type('string | null').describe(
      "A link to the session in the coding agent's own app, once the agent has started it.",
    ),
    'created_by?': type(UserCompactSchema).and(
      type(type({})).or('null').describe('The user who started the session.'),
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the session was started.'),
  }),
)

export type CommandCodingAgentSessionResponse = typeof CommandCodingAgentSessionResponseSchema.infer

export const CommandCodingAgentSessionCreateRequestSchema = type({
  target: type('string').describe('The gid of the ticket or to-do to start the session on.'),
  coding_agent: type('string').describe(
    "The gid of the coding agent to run the session. It must be set up in the target's workspace.",
  ),
  'repository_urls?': type('string.url[]').describe(
    "The URLs of the repositories the coding agent works in. Each must be a repository the user's coding agent connection can access. Coding agents that work in a single repository accept at most one URL. Defaults to the repositories set for the target's teamspace and the user.",
  ),
})

export type CommandCodingAgentSessionCreateRequest =
  typeof CommandCodingAgentSessionCreateRequestSchema.infer

export const CommandLabelCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the label.'),
  'color?': type('string').describe('The color of the label. Defaults to `none`.'),
}).describe('A *label* categorizes Command tickets. Each teamspace has its own labels.')

export type CommandLabelCompact = typeof CommandLabelCompactSchema.infer

export const CommandLabelCreateRequestSchema = type({
  teamspace: type('string').describe('The gid of the teamspace to add the label to.'),
  name: type('string').describe('The name of the label. Leading and trailing spaces are removed.'),
  'color?': type(
    "'none' | 'red' | 'orange' | 'yellow-orange' | 'yellow' | 'yellow-green' | 'green' | 'blue-green' | 'aqua' | 'blue' | 'indigo' | 'purple' | 'magenta' | 'hot-pink' | 'pink' | 'cool-gray'",
  ).describe('The color of the label. Defaults to `none`.'),
})

export type CommandLabelCreateRequest = typeof CommandLabelCreateRequestSchema.infer

export const CommandReleaseCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the release.'),
}).describe('A *release* groups Command tickets that ship together.')

export type CommandReleaseCompact = typeof CommandReleaseCompactSchema.infer

export const CommandTeamspaceCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the teamspace.'),
  'is_archived?': type('boolean').describe(
    '*Read-only*. True if the teamspace is archived, false if not.',
  ),
}).describe('A *teamspace* is where a software team plans and tracks its work in Command.')

export type CommandTeamspaceCompact = typeof CommandTeamspaceCompactSchema.infer

export const CommandReleaseResponseSchema = type(CommandReleaseCompactSchema).and(
  type({
    'description?': type('string').describe("The release's description as plain text."),
    'html_description?': type('string').describe(
      "The release's description with formatting as HTML. See [rich text](/docs/rich-text).",
    ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe('The workspace the release belongs to.'),
    ),
    'owner?': type(UserCompactSchema).and(type(type({})).or('null').describe('The release owner.')),
    'start_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('The day work on the release starts.'),
    'due_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('The day the release is due.'),
    'is_completed?': type('boolean').describe('Whether the release is complete.'),
    'completed_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe("The time at which the release was completed, or `null` if it isn't completed."),
    'status?': type(
      "'on_track' | 'at_risk' | 'off_track' | 'on_hold' | 'not_started' | 'complete' | 'dropped' | null",
    ).describe(
      "The release's status, or `null` if it has none. Where release status is set by users, this is the status of the latest status update. Otherwise Command derives it from the forecast.",
    ),
    'forecast?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        "The day Command forecasts work on the release to complete, or `null` if the release is complete or Command can't forecast it yet.",
      ),
    'teamspaces?': type(CommandTeamspaceCompactSchema)
      .array()
      .describe('The teamspaces the release is linked to.'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the release was created.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the release was last changed.'),
    'permalink_url?': type('string').describe(
      'A url that points directly to the release in Command.',
    ),
  }),
)

export type CommandReleaseResponse = typeof CommandReleaseResponseSchema.infer

export const CommandReleaseCreateRequestSchema = type({
  workspace: type('string').describe('The gid of the workspace to create the release in.'),
  name: type('string').describe('The name of the release.'),
  'description?': type('string').describe(
    "The release's description as plain text. Send `description` or `html_description`, not both.",
  ),
  'html_description?': type('string').describe(
    "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
  ),
  'owner?': type('string | null').describe(
    'The release owner. This can either be the string "me", an email, or the gid of a user. Defaults to the user who creates the release. `null` creates the release without an owner.',
  ),
  'start_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day work on the release starts. Needs a `due_on` and can't be after it."),
  'due_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The day the release is due.'),
  'teamspaces?': type('string[]').describe(
    'The gids of the teamspaces to link the release to. The user needs admin access to each one.',
  ),
})

export type CommandReleaseCreateRequest = typeof CommandReleaseCreateRequestSchema.infer

export const CommandReleaseUpdateRequestSchema = type({
  'name?': type('string').describe('The name of the release.'),
  'description?': type('string').describe(
    "The release's description as plain text. Send `description` or `html_description`, not both.",
  ),
  'html_description?': type('string').describe(
    "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
  ),
  'owner?': type('string | null').describe(
    'The release owner. This can either be the string "me", an email, or the gid of a user. `null` clears the owner.',
  ),
  'start_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day work on the release starts. Needs a `due_on` and can't be after it. `null` clears it.",
    ),
  'due_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The day the release is due. `null` clears it.'),
  'is_completed?': type('boolean').describe('`true` completes the release, `false` reopens it.'),
})

export type CommandReleaseUpdateRequest = typeof CommandReleaseUpdateRequestSchema.infer

export const CommandReleaseTicketsRequestSchema = type({
  tickets: type('string[]').describe('The gids of the tickets.'),
})

export type CommandReleaseTicketsRequest = typeof CommandReleaseTicketsRequestSchema.infer

export const CommandReleaseTeamspacesRequestSchema = type({
  teamspaces: type('string[]').describe(
    'The gids of the teamspaces. The user needs edit access to each one.',
  ),
})

export type CommandReleaseTeamspacesRequest = typeof CommandReleaseTeamspacesRequestSchema.infer

export const CommandWorkStageCompactSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
  'name?': type('string').describe('The name of the work stage.'),
  'category?': type(
    "'unplanned' | 'not_started' | 'in_progress' | 'completed' | 'canceled'",
  ).describe('The category of the work stage.'),
}).describe(
  "A *work stage* is a step of a Command teamspace's workflow, such as In progress or In review.",
)

export type CommandWorkStageCompact = typeof CommandWorkStageCompactSchema.infer

export const CommandTeamspaceResponseSchema = type(CommandTeamspaceCompactSchema).and(
  type({
    'description?': type('string').describe("The teamspace's description as plain text."),
    'html_description?': type('string').describe(
      "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text).",
    ),
    'ticket_prefix?': type('string | null').describe(
      'The prefix of the ticket IDs in this teamspace: `CODE` gives `CODE-42`.',
    ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe('The workspace the teamspace belongs to.'),
    ),
    'owner?': type(UserCompactSchema).and(
      type(type({})).or('null').describe('The teamspace owner.'),
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the teamspace was created.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the teamspace was last changed.'),
    'permalink_url?': type('string').describe(
      'A url that points directly to the teamspace in Command.',
    ),
    'cycle_length_weeks?': type('number.integer').describe('The length of each cycle in weeks.'),
    'cycle_start_on?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The start date of one cycle. All other cycles line up with it.'),
    'current_cycle?': type({
      'start_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("The cycle's first day."),
      'end_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("The cycle's last day."),
    }).describe('The cycle that includes today (UTC).'),
    'work_stages?': type(CommandWorkStageCompactSchema)
      .array()
      .describe(
        "[Opt In](/docs/inputoutput-options). The teamspace's work stages. Use their gids to set a ticket's work stage.",
      ),
    'labels?': type(CommandLabelCompactSchema)
      .array()
      .describe(
        "[Opt In](/docs/inputoutput-options). The teamspace's labels that aren't archived. Use their gids to label the teamspace's tickets.",
      ),
  }),
)

export type CommandTeamspaceResponse = typeof CommandTeamspaceResponseSchema.infer

export const CommandTeamspaceCreateRequestSchema = type({
  workspace: type('string').describe('The gid of the workspace to create the teamspace in.'),
  name: type('string').describe('The name of the teamspace, 1 to 200 characters.'),
  'description?': type('string').describe(
    "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
  ),
  'html_description?': type('string').describe(
    "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
  ),
  'ticket_prefix?': type('string').describe(
    "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Defaults to a prefix derived from `name`.",
  ),
  'cycle_length_weeks?': type('number.integer').describe(
    'The length of each cycle in weeks, 1 to 12. Defaults to 1.',
  ),
  'cycle_start_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The start date of one cycle; all other cycles line up with it. Defaults to the Monday of the current week (UTC). No earlier than today minus (7 x `cycle_length_weeks` - 1) days.',
  ),
})

export type CommandTeamspaceCreateRequest = typeof CommandTeamspaceCreateRequestSchema.infer

export const CommandTeamspaceUpdateRequestSchema = type({
  'name?': type('string').describe('The name of the teamspace, 1 to 200 characters.'),
  'description?': type('string').describe(
    "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
  ),
  'html_description?': type('string').describe(
    "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
  ),
  'ticket_prefix?': type('string').describe(
    "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Changing it changes the prefix of every existing ticket ID in the teamspace; the numbers stay the same.",
  ),
  'cycle_length_weeks?': type('number.integer').describe(
    'The length of each cycle in weeks, 1 to 12. When only `cycle_length_weeks` changes, the current start date is kept and, if the cycle it starts no longer includes today, moved forward by whole cycles.',
  ),
  'cycle_start_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The start date of one cycle; all other cycles line up with it. No earlier than today minus (7 x `cycle_length_weeks` - 1) days, so the cycle it starts includes today or begins later.',
  ),
})

export type CommandTeamspaceUpdateRequest = typeof CommandTeamspaceUpdateRequestSchema.infer

export const CommandTicketResponseSchema = type(CommandTicketCompactSchema).and(
  type({
    'description?': type('string').describe("The ticket's description as plain text."),
    'html_description?': type('string').describe(
      "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text).",
    ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        'The workspace the ticket belongs to, which is the workspace of its teamspace and releases.',
      ),
    ),
    'teamspace?': type(CommandTeamspaceCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          'The teamspace the ticket belongs to. `null` when the ticket is only in releases.',
        ),
    ),
    'type?': type("'feature' | 'bug' | 'chore' | null").describe("The ticket's type."),
    'size?': type("'s' | 'm' | 'l' | 'xl' | null").describe(
      "[Opt In](/docs/inputoutput-options). The ticket's size, or `null` when the ticket has no size.",
    ),
    'work_stage?': type(CommandWorkStageCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          "The ticket's work stage, one of its teamspace's work stages. `null` when the ticket has no teamspace.",
        ),
    ),
    'is_completed?': type('boolean').describe(
      "`true` when the ticket's work stage is in the completed or canceled category.",
    ),
    'completed_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe("The time at which the ticket was completed, or `null` if it isn't completed."),
    'assignee?': type(UserCompactSchema).and(
      type(type({})).or('null').describe('The user the ticket is assigned to.'),
    ),
    'labels?': type(CommandLabelCompactSchema)
      .array()
      .describe(
        "[Opt In](/docs/inputoutput-options). The ticket's labels, from its teamspace's labels. Empty for a ticket without a teamspace. Set them on create with `labels` in the request body, and change them later with `/labels/add` and `/labels/remove`.",
      ),
    'releases?': type(CommandReleaseCompactSchema)
      .array()
      .describe('The releases the ticket belongs to.'),
    'dependencies?': type(
      type(type(CommandTicketCompactSchema).or(CommandTodoCompactSchema)).or(TaskCompactSchema),
    )
      .array()
      .describe(
        '[Opt In](/docs/inputoutput-options). What this ticket waits on: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependencies` and `/tasks/{task_gid}/removeDependencies`.',
      ),
    'dependents?': type(
      type(type(CommandTicketCompactSchema).or(CommandTodoCompactSchema)).or(TaskCompactSchema),
    )
      .array()
      .describe(
        '[Opt In](/docs/inputoutput-options). What waits on this ticket: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependents` and `/tasks/{task_gid}/removeDependents`.',
      ),
    'todos?': type(CommandTodoCompactSchema)
      .array()
      .describe("The ticket's to-dos, in the order the ticket shows them."),
    'delegated_coding_agents?': type(CommandCodingAgentCompactSchema)
      .array()
      .describe(
        "[Opt In](/docs/inputoutput-options). Coding agents the ticket or one of its to-dos was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
      ),
    'coding_agent_sessions?': type(CommandCodingAgentSessionCompactSchema)
      .array()
      .describe(
        "[Opt In](/docs/inputoutput-options). Coding agent sessions started on the ticket or one of its to-dos that aren't archived, newest first.",
      ),
    'code_changes?': type(CommandCodeChangeSchema)
      .array()
      .describe(
        '[Opt In](/docs/inputoutput-options). Pull requests and merge requests linked to the ticket by a code hosting integration. A pull request linked to several tickets appears on each of them.',
      ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the ticket was created.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the ticket was last changed.'),
    'permalink_url?': type('string | null').describe(
      'A url that points directly to the ticket in Command. `null` when the ticket has no teamspace.',
    ),
    'predicted_start_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        "[Opt In](/docs/inputoutput-options). The day Command's forecast expects work on the ticket to start, or `null` when there's no forecast.",
      ),
    'predicted_completion_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        "[Opt In](/docs/inputoutput-options). The day Command's forecast expects the ticket to be completed, or `null` when there's no forecast.",
      ),
  }),
)

export type CommandTicketResponse = typeof CommandTicketResponseSchema.infer

export const CommandTicketCreateRequestSchema = type({
  'silent?': type('boolean').describe(
    'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
  ),
  name: type('string').describe('The name of the ticket.'),
  'teamspace?': type('string').describe(
    'The gid of the teamspace to create the ticket in. Send `teamspace`, `releases` or both.',
  ),
  'releases?': type('string[]').describe(
    "The gids of the releases to add the ticket to. Required when `teamspace` isn't sent. A release that isn't linked to the ticket's teamspace yet gets linked.",
  ),
  'description?': type('string').describe(
    "The ticket's description as plain text. Send `description` or `html_description`, not both.",
  ),
  'html_description?': type('string').describe(
    "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
  ),
  'type?': type("'feature' | 'bug' | 'chore'").describe(
    "The ticket's type. Defaults to `feature`.",
  ),
  'size?': type("'s' | 'm' | 'l' | 'xl'").describe(
    "The ticket's size. Needs the workspace's Size field.",
  ),
  'work_stage?': type('string').describe(
    "The gid of one of the teamspace's work stages. If omitted, defaults to the teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise.",
  ),
  'assignee?': type('string').describe(
    'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user.',
  ),
  'labels?': type('string[]').describe(
    "Gids of the teamspace's labels to put on the ticket. Needs a teamspace.",
  ),
})

export type CommandTicketCreateRequest = typeof CommandTicketCreateRequestSchema.infer

export const CommandTicketLabelsRequestSchema = type({
  labels: type('string[]').describe('The gids of the labels.'),
})

export type CommandTicketLabelsRequest = typeof CommandTicketLabelsRequestSchema.infer

export const CommandTicketUpdateRequestSchema = type({
  'silent?': type('boolean').describe(
    'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
  ),
  'name?': type('string').describe('The name of the ticket.'),
  'description?': type('string').describe(
    "The ticket's description as plain text. Send `description` or `html_description`, not both.",
  ),
  'html_description?': type('string').describe(
    "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
  ),
  'type?': type("'feature' | 'bug' | 'chore'").describe("The ticket's type."),
  'size?': type("'s' | 'm' | 'l' | 'xl' | null").describe(
    "The ticket's size. `null` clears it. Needs the workspace's Size field.",
  ),
  'work_stage?': type('string').describe("The gid of one of the ticket's teamspace work stages."),
  'assignee?': type('string | null').describe(
    'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the ticket.',
  ),
  'teamspace?': type('string | null').describe(
    "The gid of the teamspace to put the ticket in, or `null` to take the ticket out of its teamspace. Moving a ticket to another teamspace sets its work stage to the new teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise. An explicit `work_stage` in the same request takes precedence. `null` needs the ticket to be in at least one release.",
  ),
})

export type CommandTicketUpdateRequest = typeof CommandTicketUpdateRequestSchema.infer

export const CommandTodoCreateRequestSchema = type({
  name: type('string').describe('The name of the to-do.'),
  'assignee?': type('string').describe(
    'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user.',
  ),
  'insert_before?': type('string').describe(
    "A to-do of the ticket to insert the new to-do before. Send `insert_before` or `insert_after`, not both. Without either, the to-do goes at the end of the ticket's to-dos.",
  ),
  'insert_after?': type('string').describe(
    'A to-do of the ticket to insert the new to-do after. Send `insert_before` or `insert_after`, not both.',
  ),
})

export type CommandTodoCreateRequest = typeof CommandTodoCreateRequestSchema.infer

export const CommandTodoUpdateRequestSchema = type({
  'name?': type('string').describe('The name of the to-do.'),
  'assignee?': type('string | null').describe(
    'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the to-do.',
  ),
  'is_completed?': type('boolean').describe('`true` completes the to-do, `false` reopens it.'),
})

export type CommandTodoUpdateRequest = typeof CommandTodoUpdateRequestSchema.infer

export const CommandTodoResponseSchema = type(CommandTodoCompactSchema).and(
  type({
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe("The workspace the to-do belongs to, which is its ticket's workspace."),
    ),
    'ticket?': type(CommandTicketCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          'The ticket the to-do belongs to. `null` when the to-do has no ticket you can see, for example because the ticket is in the trash.',
        ),
    ),
    'assignee?': type(UserCompactSchema).and(
      type(type({})).or('null').describe('The user the to-do is assigned to.'),
    ),
    'is_completed?': type('boolean').describe('Whether the to-do is done.'),
    'completed_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe("The time at which the to-do was completed, or `null` if it isn't completed."),
    'delegated_coding_agents?': type(CommandCodingAgentCompactSchema)
      .array()
      .describe(
        "[Opt In](/docs/inputoutput-options). Coding agents the to-do was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
      ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the to-do was created.'),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the to-do was last changed.'),
  }),
)

export type CommandTodoResponse = typeof CommandTodoResponseSchema.infer

export const FieldsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const PrettyParamsSchema = type('unknown').pipe(
  (data) => (data === '' ? undefined : data),
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 100')
export const SearchLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 100')
export const OffsetParamsSchema = type('string')
export const ArchivedQueryParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const AccessRequestGidParamsSchema = type('string')
export const AgentPathGidParamsSchema = type('string')
export const AttachmentPathGidParamsSchema = type('string')
export const BudgetPathGidParamsSchema = type('string')
export const CustomFieldPathGidParamsSchema = type('string')
export const CustomIdParamsSchema = type('string')
export const CustomTypeGidParamsSchema = type('string')
export const CustomTypeQueryParamParamsSchema = type('string')
export const GoalPathGidParamsSchema = type('string')
export const GoalRelationshipPathGidParamsSchema = type('string')
export const JobPathGidParamsSchema = type('string')
export const MembershipPathGidParamsSchema = type('string')
export const OrganizationExportPathGidParamsSchema = type('string')
export const ProjectBriefPathGidParamsSchema = type('string')
export const ProjectPathGidParamsSchema = type('string')
export const ProjectQueryParamParamsSchema = type('string')
export const ProjectTemplatePathGidParamsSchema = type('string')
export const ProjectMembershipPathGidParamsSchema = type('string')
export const ProjectPortfolioSettingPathGidParamsSchema = type('string')
export const ProjectStatusPathGidParamsSchema = type('string')
export const RatePathGidParamsSchema = type('string')
export const StatusUpdatePathGidParamsSchema = type('string')
export const PortfolioPathGidParamsSchema = type('string')
export const PortfolioMembershipPathGidParamsSchema = type('string')
export const PortfolioQueryParamParamsSchema = type('string')
export const RuleTriggerPathGidParamsSchema = type('string')
export const SectionPathGidParamsSchema = type('string')
export const StoryPathGidParamsSchema = type('string')
export const TargetQueryParamParamsSchema = type('string')
export const TagPathGidParamsSchema = type('string')
export const TaskPathGidParamsSchema = type('string')
export const TaskTemplatePathGidParamsSchema = type('string')
export const TeamPathGidParamsSchema = type('string')
export const TeamQueryParamParamsSchema = type('string')
export const TeamMembershipPathGidParamsSchema = type('string')
export const ReleasePathGidParamsSchema = type('string')
export const TeamspacePathGidParamsSchema = type('string')
export const CodingAgentSessionPathGidParamsSchema = type('string')
export const LabelPathGidParamsSchema = type('string')
export const TicketPathGidParamsSchema = type('string')
export const TimePeriodPathGidParamsSchema = type('string')
export const TimeTrackingCategoryPathGidParamsSchema = type('string')
export const TimeTrackingEntryPathGidParamsSchema = type('string')
export const TimesheetApprovalStatusPathGidParamsSchema = type('string')
export const TodoPathGidParamsSchema = type('string')
export const UserQueryParamParamsSchema = type('string')
export const UserPathGidParamsSchema = type('string')
export const UserTaskListPathGidParamsSchema = type('string')
export const WebhookPathGidParamsSchema = type('string')
export const WorkspacePathGidParamsSchema = type('string')
export const WorkspaceQueryParamParamsSchema = type('string')
export const WorkspaceMembershipPathGidParamsSchema = type('string')
export const AuditLogStartAtParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const AuditLogEndAtParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const AuditLogEventTypeParamsSchema = type('string')
export const AuditLogActorTypeParamsSchema = type(
  "'user' | 'asana' | 'asana_support' | 'anonymous' | 'external_administrator'",
)
export const AuditLogActorGidParamsSchema = type('string')
export const AuditLogResourceGidParamsSchema = type('string')
export const CompletedSinceParamsSchema = type('string')
export const StoryResourceSubtypeParamsSchema = type("'comment_added'")
export const StorySortAscendingParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const StoryCreatedAfterParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const MemberParamsSchema = type('string')
export const MessagePathGidParamsSchema = type('string')
export const OooEntryPathGidParamsSchema = type('string')
export const AllocationPathGidParamsSchema = type('string')
export const RolePathGidParamsSchema = type('string')
export const TablePathGidParamsSchema = type('string')
export const RecordPathGidParamsSchema = type('string')
export const AiStudioStartAtParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const AiStudioEndAtParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const AiStudioSeatStateParamsSchema = type("'active' | 'revoked'")
export const AiStudioDivisionGidParamsSchema = type('string')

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
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const BadRequestResponse = {
  description:
    'This usually occurs because of a missing or malformed parameter. Check the documentation and the syntax of your request and try again.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const UnauthorizedResponse = {
  description:
    'A valid authentication token was not provided with the request, so the API could not associate a user with the request.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const PaymentRequiredResponse = {
  description:
    'The request was valid, but the queried object or object mutation specified in the request is above your current premium level.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenResponse = {
  description:
    'The authentication and request syntax was valid but the server is refusing to complete the request. This can happen if you try to read or write to objects or properties that the user does not have access to.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const NotFoundResponse = {
  description:
    'Either the request method and path supplied do not specify a known action in the API, or the object specified by the request does not exist.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ConflictResponse = {
  description:
    'The request could not be completed because it conflicts with the current state of the target resource.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const TooManyRequestsResponse = {
  description:
    'You have exceeded one of the enforced rate limits in the API. See the [documentation on rate limiting](https://developers.asana.com/docs/#rate-limits) for more information.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const InternalServerErrorResponse = {
  description:
    'There was a problem on Asana’s end. In the event of a server error the response body should contain an error phrase. These phrases can be used by Asana support to quickly look up the incident that caused the server error. Some errors are due to server load, and will not supply an error phrase.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const BadGatewayResponse = {
  description: "There is an issue between the load balancers and Asana's API.",
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ServiceUnavailableResponse = {
  description:
    'Either the upstream service is unavailable to the API, or the API has been intentionally shut off.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const GatewayTimeoutResponse = {
  description: 'This request took too long to complete.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}

export const getAccessRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      target: 'string',
      'user?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'approval_status' | 'message' | 'requester' | 'requester.name' | 'target'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(AccessRequestResponseSchema).array() })['~standard'],
  },
})

export const postAccessRequestsHandler = defineHandler({
  json: { '~standard': type({ 'data?': AccessRequestCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': AccessRequestResponseSchema })['~standard'] },
})

export const postAccessRequestsAccessRequestGidApproveHandler = defineHandler({
  param: { '~standard': type({ access_request_gid: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postAccessRequestsAccessRequestGidRejectHandler = defineHandler({
  param: { '~standard': type({ access_request_gid: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getWorkspacesWorkspaceGidAgentsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'behavior_guidance' | 'description' | 'name' | 'offset' | 'path' | 'photo' | 'photo.image_1024x1024' | 'photo.image_128x128' | 'photo.image_21x21' | 'photo.image_27x27' | 'photo.image_36x36' | 'photo.image_60x60' | 'resource_subtype' | 'uri' | 'workspace'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(AgentCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getWorkspacesWorkspaceGidAiStudioRunsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'division_gid?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AiStudioRunResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getWorkspacesWorkspaceGidAiStudioSeatsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'state?': "'active' | 'revoked'",
      'division_gid?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AiStudioSeatResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getWorkspacesWorkspaceGidAuditLogEventsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'event_type?': 'string',
      'actor_type?': "'user' | 'asana' | 'asana_support' | 'anonymous' | 'external_administrator'",
      'actor_gid?': 'string',
      'resource_gid?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(AuditLogEventSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getWorkspacesWorkspaceGidCustomFieldsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'asana_created_field',
            'created_by',
            'created_by.name',
            'currency_code',
            'custom_label',
            'custom_label_position',
            'date_value',
            'date_value.date',
            'date_value.date_time',
            'default_access_level',
            'description',
            'display_value',
            'enabled',
            'enum_options',
            'enum_options.color',
            'enum_options.enabled',
            'enum_options.name',
            'enum_value',
            'enum_value.color',
            'enum_value.enabled',
            'enum_value.name',
            'format',
            'has_notifications_enabled',
            'html_text_value',
            'id_prefix',
            'input_restrictions',
            'is_formula_field',
            'is_global_to_workspace',
            'is_lookup_field',
            'is_value_read_only',
            'multi_enum_values',
            'multi_enum_values.color',
            'multi_enum_values.enabled',
            'multi_enum_values.name',
            'name',
            'number_value',
            'offset',
            'path',
            'people_value',
            'people_value.name',
            'precision',
            'privacy_setting',
            'reference_value',
            'reference_value.name',
            'representation_type',
            'resource_subtype',
            'text_value',
            'type',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomFieldResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'offset',
            'owner',
            'path',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const getWorkspacesWorkspaceGidProjectsSearchHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'text?': 'string',
      'sort_by?': "'due_date' | 'created_at' | 'completed_at' | 'modified_at' | 'relevance'",
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teams.any?': 'string',
      'owner.any?': 'string',
      'members.any?': 'string',
      'members.not?': 'string',
      'portfolios.any?': 'string',
      'completed_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'completed_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completed_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'created_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'due_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'due_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'due_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'due_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'due_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'start_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(ProjectCompactSchema).array() })['~standard'] },
})

export const getWorkspacesWorkspaceGidRecordsSearchHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'text?': 'string',
      'teams.any?': 'string',
      'followers.any?': 'string',
      'followers.not?': 'string',
      'tables.any?': 'string',
      'tables.not?': 'string',
      'tables.all?': 'string',
      'created_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sort_by?': "'created_at' | 'modified_at'",
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'comment_count',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'deleted_at',
            'is_in_archived_table',
            'modified_at',
            'name',
            'permalink_url',
            'table',
            'table.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(RecordItemCompactSchema).array() })['~standard'] },
})

export const getWorkspacesWorkspaceGidTablesHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'default_access_level',
            'modified_at',
            'name',
            'offset',
            'path',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TableCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'created_at' | 'followers' | 'followers.name' | 'name' | 'notes' | 'offset' | 'path' | 'permalink_url' | 'uri' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TagCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'created_at' | 'followers' | 'followers.name' | 'name' | 'notes' | 'permalink_url' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TagCreateTagForWorkspaceRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TagResponseSchema })['~standard'] },
})

export const getWorkspacesWorkspaceGidTasksCustomIdCustomIdHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string', custom_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const getWorkspacesWorkspaceGidTasksSearchHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'text?': 'string',
      'resource_subtype?': "'default_task' | 'milestone' | 'approval' | 'custom'",
      'assignee.any?': 'string',
      'assignee.not?': 'string',
      'portfolios.any?': 'string',
      'projects.any?': 'string',
      'projects.not?': 'string',
      'projects.all?': 'string',
      'sections.any?': 'string',
      'sections.not?': 'string',
      'sections.all?': 'string',
      'tags.any?': 'string',
      'tags.not?': 'string',
      'tags.all?': 'string',
      'teams.any?': 'string',
      'followers.any?': 'string',
      'followers.not?': 'string',
      'created_by.any?': 'string',
      'created_by.not?': 'string',
      'assigned_by.any?': 'string',
      'assigned_by.not?': 'string',
      'liked_by.not?': 'string',
      'commented_on_by.not?': 'string',
      'due_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'due_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'due_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'due_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'due_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'created_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completed_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'completed_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completed_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'modified_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'modified_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'modified_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'modified_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'modified_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'is_blocking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_blocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'has_attachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_subtask?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?':
        "'due_date' | 'created_at' | 'completed_at' | 'likes' | 'modified_at' | 'relevance'",
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const getWorkspacesWorkspaceGidTeamsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'description',
            'edit_team_name_or_description_access_level',
            'edit_team_visibility_or_trash_team_access_level',
            'endorsed',
            'guest_invite_management_access_level',
            'html_description',
            'join_request_management_access_level',
            'member_invite_management_access_level',
            'name',
            'offset',
            'organization',
            'organization.name',
            'path',
            'permalink_url',
            'team_content_management_access_level',
            'team_member_removal_access_level',
            'uri',
            'visibility',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TeamCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getWorkspacesWorkspaceGidTypeaheadHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      resource_type:
        "'actor' | 'agent' | 'custom_field' | 'goal' | 'project' | 'project_template' | 'portfolio' | 'tag' | 'task' | 'team' | 'user'",
      'type?': "'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'",
      'query?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'name'[]"),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(AsanaNamedResourceSchema).array() }).describe(
      'A generic list of objects, such as those returned by the typeahead search endpoint.',
    )['~standard'],
  },
})

export const getWorkspacesWorkspaceGidUsersHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'email',
            'name',
            'photo',
            'photo.image_1024x1024',
            'photo.image_128x128',
            'photo.image_21x21',
            'photo.image_27x27',
            'photo.image_36x36',
            'photo.image_60x60',
            'workspaces',
            'workspaces.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(UserCompactSchema).array() })['~standard'] },
})

export const getWorkspacesWorkspaceGidUsersUserGidHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string', user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'email',
            'name',
            'photo',
            'photo.image_1024x1024',
            'photo.image_128x128',
            'photo.image_21x21',
            'photo.image_27x27',
            'photo.image_36x36',
            'photo.image_60x60',
            'workspaces',
            'workspaces.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserResponseSchema })['~standard'] },
})

export const putWorkspacesWorkspaceGidUsersUserGidHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string', user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'email',
            'name',
            'photo',
            'photo.image_1024x1024',
            'photo.image_128x128',
            'photo.image_21x21',
            'photo.image_27x27',
            'photo.image_36x36',
            'photo.image_60x60',
            'workspaces',
            'workspaces.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': UserUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': UserResponseSchema })['~standard'] },
})

export const getWorkspacesWorkspaceGidWorkspaceMembershipsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'user?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'is_active',
            'is_admin',
            'is_guest',
            'is_view_only',
            'offset',
            'path',
            'uri',
            'user',
            'user.name',
            'user_task_list',
            'user_task_list.name',
            'user_task_list.owner',
            'user_task_list.workspace',
            'vacation_dates',
            'vacation_dates.end_on',
            'vacation_dates.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(WorkspaceMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getWorkspacesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'email_domains' | 'is_organization' | 'name' | 'offset' | 'path' | 'uri'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(WorkspaceCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getWorkspacesWorkspaceGidHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'email_domains' | 'is_organization' | 'name'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': WorkspaceResponseSchema })['~standard'] },
})

export const putWorkspacesWorkspaceGidHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'email_domains' | 'is_organization' | 'name'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': WorkspaceCompactSchema })['~standard'] },
  response: { '~standard': type({ 'data?': WorkspaceResponseSchema })['~standard'] },
})

export const postWorkspacesWorkspaceGidAddUserHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'email' | 'name' | 'photo' | 'photo.image_1024x1024' | 'photo.image_128x128' | 'photo.image_21x21' | 'photo.image_27x27' | 'photo.image_36x36' | 'photo.image_60x60'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': WorkspaceAddUserRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': UserBaseResponseSchema })['~standard'] },
})

export const postWorkspacesWorkspaceGidRemoveUserHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': WorkspaceRemoveUserRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getWorkspacesWorkspaceGidEventsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sync?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(EventResponseSchema).array(),
      'sync?': type('string').describe(
        'A sync token to be used with the next call to the /events endpoint.',
      ),
      'has_more?': type('boolean').describe('Indicates whether there are more events to pull.'),
    }).describe(
      'The full record for all events that have occurred since the sync token was created.',
    )['~standard'],
  },
})

export const getAgentsAgentGidHandler = defineHandler({
  param: { '~standard': type({ agent_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'behavior_guidance' | 'description' | 'name' | 'photo' | 'photo.image_1024x1024' | 'photo.image_128x128' | 'photo.image_21x21' | 'photo.image_27x27' | 'photo.image_36x36' | 'photo.image_60x60' | 'resource_subtype' | 'workspace'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': AgentResponseSchema })['~standard'] },
})

export const getAllocationsAllocationGidHandler = defineHandler({
  param: { '~standard': type({ allocation_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': AllocationResponseSchema })['~standard'] },
})

export const putAllocationsAllocationGidHandler = defineHandler({
  param: { '~standard': type({ allocation_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AllocationRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': AllocationResponseSchema })['~standard'] },
})

export const deleteAllocationsAllocationGidHandler = defineHandler({
  param: { '~standard': type({ allocation_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getAllocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parent?': 'string',
      'assignee?': 'string',
      'workspace?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'offset' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'path' | 'resource_subtype' | 'start_date' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AllocationResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postAllocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
        ).array(),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'data?': type(AllocationRequestSchema).and(
        type({
          assignee: 'unknown',
          end_date: 'unknown',
          parent: 'unknown',
          start_date: 'unknown',
        }),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': AllocationResponseSchema })['~standard'] },
})

export const getAttachmentsAttachmentGidHandler = defineHandler({
  param: { '~standard': type({ attachment_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'connected_to_app' | 'created_at' | 'download_url' | 'host' | 'name' | 'parent' | 'parent.created_by' | 'parent.name' | 'parent.resource_subtype' | 'permanent_url' | 'resource_subtype' | 'size' | 'view_url'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': AttachmentResponseSchema })['~standard'] },
})

export const deleteAttachmentsAttachmentGidHandler = defineHandler({
  param: { '~standard': type({ attachment_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getAttachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      parent: 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'connected_to_app' | 'created_at' | 'download_url' | 'host' | 'name' | 'offset' | 'parent' | 'parent.created_by' | 'parent.name' | 'parent.resource_subtype' | 'path' | 'permanent_url' | 'resource_subtype' | 'size' | 'uri' | 'view_url'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AttachmentCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postAttachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'connected_to_app' | 'created_at' | 'download_url' | 'host' | 'name' | 'parent' | 'parent.created_by' | 'parent.name' | 'parent.resource_subtype' | 'permanent_url' | 'resource_subtype' | 'size' | 'view_url'",
        ).array(),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'resource_subtype?': type("'asana' | 'external'").describe(
        'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
      ),
      'file?': type('File').describe('Required for `asana` attachments.\n'),
      parent: type('string').describe(
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
      ),
      'url?': type('string').describe(
        'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      ),
      'name?': type('string').describe(
        'The name of the external resource being attached. Required for attachments of type `external`.\n',
      ),
      'connect_to_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
        ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': AttachmentResponseSchema })['~standard'] },
})

export const postBatchHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'body' | 'headers' | 'status_code'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': BatchRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': type(BatchResponseSchema).array() })['~standard'] },
})

export const getBudgetsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      parent: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(BudgetResponseSchema).array() })['~standard'] },
})

export const postBudgetsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': BudgetRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': BudgetResponseSchema })['~standard'] },
})

export const getBudgetsBudgetGidHandler = defineHandler({
  param: { '~standard': type({ budget_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual',
            'actual.billable_status_filter',
            'actual.units',
            'actual.value',
            'budget_type',
            'estimate',
            'estimate.billable_status_filter',
            'estimate.enabled',
            'estimate.source',
            'estimate.units',
            'estimate.value',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'total',
            'total.enabled',
            'total.units',
            'total.value',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': BudgetResponseSchema })['~standard'] },
})

export const putBudgetsBudgetGidHandler = defineHandler({
  param: { '~standard': type({ budget_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual',
            'actual.billable_status_filter',
            'actual.units',
            'actual.value',
            'budget_type',
            'estimate',
            'estimate.billable_status_filter',
            'estimate.enabled',
            'estimate.source',
            'estimate.units',
            'estimate.value',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'total',
            'total.enabled',
            'total.units',
            'total.value',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': BudgetRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': BudgetResponseSchema })['~standard'] },
})

export const deleteBudgetsBudgetGidHandler = defineHandler({
  param: { '~standard': type({ budget_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postCommandCodingAgentSessionsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'coding_agent' | 'coding_agent.name' | 'created_at' | 'created_by' | 'created_by.name' | 'external_url' | 'fail_reason' | 'status' | 'target' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'data?': CommandCodingAgentSessionCreateRequestSchema })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CommandCodingAgentSessionResponseSchema })['~standard'],
  },
})

export const getCommandCodingAgentSessionsSessionGidHandler = defineHandler({
  param: { '~standard': type({ session_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'coding_agent' | 'coding_agent.name' | 'created_at' | 'created_by' | 'created_by.name' | 'external_url' | 'fail_reason' | 'status' | 'target' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': CommandCodingAgentSessionResponseSchema })['~standard'],
  },
})

export const getCommandCodingAgentsHandler = defineHandler({
  query: {
    '~standard': type({
      workspace: 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'name' | 'offset' | 'path' | 'uri' | 'workspace' | 'workspace.name'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CommandCodingAgentCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postCommandLabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'color' | 'name'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandLabelCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandLabelCompactSchema })['~standard'] },
})

export const deleteCommandLabelsLabelGidHandler = defineHandler({
  param: { '~standard': type({ label_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      teamspace: 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getCommandReleasesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      workspace: 'string',
      'teamspace?': 'string',
      'name?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'completed_at',
            'created_at',
            'description',
            'due_on',
            'forecast',
            'html_description',
            'is_completed',
            'modified_at',
            'name',
            'offset',
            'owner',
            'owner.name',
            'path',
            'permalink_url',
            'start_on',
            'status',
            'teamspaces',
            'teamspaces.is_archived',
            'teamspaces.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CommandReleaseCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postCommandReleasesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'completed_at',
            'created_at',
            'description',
            'due_on',
            'forecast',
            'html_description',
            'is_completed',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'start_on',
            'status',
            'teamspaces',
            'teamspaces.is_archived',
            'teamspaces.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandReleaseCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandReleaseResponseSchema })['~standard'] },
})

export const getCommandReleasesReleaseGidHandler = defineHandler({
  param: { '~standard': type({ release_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'completed_at',
            'created_at',
            'description',
            'due_on',
            'forecast',
            'html_description',
            'is_completed',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'start_on',
            'status',
            'teamspaces',
            'teamspaces.is_archived',
            'teamspaces.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CommandReleaseResponseSchema })['~standard'] },
})

export const putCommandReleasesReleaseGidHandler = defineHandler({
  param: { '~standard': type({ release_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'completed_at',
            'created_at',
            'description',
            'due_on',
            'forecast',
            'html_description',
            'is_completed',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'start_on',
            'status',
            'teamspaces',
            'teamspaces.is_archived',
            'teamspaces.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandReleaseUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandReleaseResponseSchema })['~standard'] },
})

export const deleteCommandReleasesReleaseGidHandler = defineHandler({
  param: { '~standard': type({ release_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getCommandReleasesReleaseGidTicketsHandler = defineHandler({
  param: { '~standard': type({ release_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'completed_since?': 'string',
      'modified_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'assignee',
            'assignee.name',
            'code_changes',
            'code_changes.author',
            'code_changes.author.username',
            'code_changes.coding_agent_session',
            'code_changes.coding_agent_session.status',
            'code_changes.created_at',
            'code_changes.merged_at',
            'code_changes.number',
            'code_changes.provider',
            'code_changes.repository',
            'code_changes.repository.name',
            'code_changes.repository.url',
            'code_changes.state',
            'code_changes.title',
            'code_changes.url',
            'coding_agent_sessions',
            'coding_agent_sessions.status',
            'completed_at',
            'created_at',
            'delegated_coding_agents',
            'delegated_coding_agents.name',
            'dependencies',
            'dependents',
            'description',
            'html_description',
            'is_completed',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'offset',
            'path',
            'permalink_url',
            'predicted_completion_on',
            'predicted_start_on',
            'releases',
            'releases.name',
            'short_id',
            'size',
            'teamspace',
            'teamspace.is_archived',
            'teamspace.name',
            'todos',
            'todos.name',
            'type',
            'uri',
            'work_stage',
            'work_stage.category',
            'work_stage.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CommandTicketCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postCommandReleasesReleaseGidTicketsAddHandler = defineHandler({
  param: { '~standard': type({ release_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'completed_at',
            'created_at',
            'description',
            'due_on',
            'forecast',
            'html_description',
            'is_completed',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'start_on',
            'status',
            'teamspaces',
            'teamspaces.is_archived',
            'teamspaces.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandReleaseTicketsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandReleaseResponseSchema })['~standard'] },
})

export const postCommandReleasesReleaseGidTicketsRemoveHandler = defineHandler({
  param: { '~standard': type({ release_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'completed_at',
            'created_at',
            'description',
            'due_on',
            'forecast',
            'html_description',
            'is_completed',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'start_on',
            'status',
            'teamspaces',
            'teamspaces.is_archived',
            'teamspaces.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandReleaseTicketsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandReleaseResponseSchema })['~standard'] },
})

export const postCommandReleasesReleaseGidTeamspacesAddHandler = defineHandler({
  param: { '~standard': type({ release_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'completed_at',
            'created_at',
            'description',
            'due_on',
            'forecast',
            'html_description',
            'is_completed',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'start_on',
            'status',
            'teamspaces',
            'teamspaces.is_archived',
            'teamspaces.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandReleaseTeamspacesRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandReleaseResponseSchema })['~standard'] },
})

export const postCommandReleasesReleaseGidTeamspacesRemoveHandler = defineHandler({
  param: { '~standard': type({ release_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'completed_at',
            'created_at',
            'description',
            'due_on',
            'forecast',
            'html_description',
            'is_completed',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'start_on',
            'status',
            'teamspaces',
            'teamspaces.is_archived',
            'teamspaces.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandReleaseTeamspacesRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandReleaseResponseSchema })['~standard'] },
})

export const getCommandTeamspacesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      workspace: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'current_cycle',
            'current_cycle.end_on',
            'current_cycle.start_on',
            'cycle_length_weeks',
            'cycle_start_on',
            'description',
            'html_description',
            'is_archived',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'offset',
            'owner',
            'owner.name',
            'path',
            'permalink_url',
            'ticket_prefix',
            'uri',
            'work_stages',
            'work_stages.category',
            'work_stages.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CommandTeamspaceCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postCommandTeamspacesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'current_cycle',
            'current_cycle.end_on',
            'current_cycle.start_on',
            'cycle_length_weeks',
            'cycle_start_on',
            'description',
            'html_description',
            'is_archived',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'ticket_prefix',
            'work_stages',
            'work_stages.category',
            'work_stages.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandTeamspaceCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandTeamspaceResponseSchema })['~standard'] },
})

export const getCommandTeamspacesTeamspaceGidHandler = defineHandler({
  param: { '~standard': type({ teamspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'current_cycle',
            'current_cycle.end_on',
            'current_cycle.start_on',
            'cycle_length_weeks',
            'cycle_start_on',
            'description',
            'html_description',
            'is_archived',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'ticket_prefix',
            'work_stages',
            'work_stages.category',
            'work_stages.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CommandTeamspaceResponseSchema })['~standard'] },
})

export const putCommandTeamspacesTeamspaceGidHandler = defineHandler({
  param: { '~standard': type({ teamspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'current_cycle',
            'current_cycle.end_on',
            'current_cycle.start_on',
            'cycle_length_weeks',
            'cycle_start_on',
            'description',
            'html_description',
            'is_archived',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'ticket_prefix',
            'work_stages',
            'work_stages.category',
            'work_stages.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandTeamspaceUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandTeamspaceResponseSchema })['~standard'] },
})

export const deleteCommandTeamspacesTeamspaceGidHandler = defineHandler({
  param: { '~standard': type({ teamspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getCommandTeamspacesTeamspaceGidTicketsHandler = defineHandler({
  param: { '~standard': type({ teamspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'completed_since?': 'string',
      'modified_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'type?': "'feature' | 'bug' | 'chore'",
      'work_stage?': 'string',
      'labels?': 'string',
      'assignee?': 'string',
      'releases?': 'string',
      'is_completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'assignee',
            'assignee.name',
            'code_changes',
            'code_changes.author',
            'code_changes.author.username',
            'code_changes.coding_agent_session',
            'code_changes.coding_agent_session.status',
            'code_changes.created_at',
            'code_changes.merged_at',
            'code_changes.number',
            'code_changes.provider',
            'code_changes.repository',
            'code_changes.repository.name',
            'code_changes.repository.url',
            'code_changes.state',
            'code_changes.title',
            'code_changes.url',
            'coding_agent_sessions',
            'coding_agent_sessions.status',
            'completed_at',
            'created_at',
            'delegated_coding_agents',
            'delegated_coding_agents.name',
            'dependencies',
            'dependents',
            'description',
            'html_description',
            'is_completed',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'offset',
            'path',
            'permalink_url',
            'predicted_completion_on',
            'predicted_start_on',
            'releases',
            'releases.name',
            'short_id',
            'size',
            'teamspace',
            'teamspace.is_archived',
            'teamspace.name',
            'todos',
            'todos.name',
            'type',
            'uri',
            'work_stage',
            'work_stage.category',
            'work_stage.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CommandTicketCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postCommandTicketsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'assignee',
            'assignee.name',
            'code_changes',
            'code_changes.author',
            'code_changes.author.username',
            'code_changes.coding_agent_session',
            'code_changes.coding_agent_session.status',
            'code_changes.created_at',
            'code_changes.merged_at',
            'code_changes.number',
            'code_changes.provider',
            'code_changes.repository',
            'code_changes.repository.name',
            'code_changes.repository.url',
            'code_changes.state',
            'code_changes.title',
            'code_changes.url',
            'coding_agent_sessions',
            'coding_agent_sessions.status',
            'completed_at',
            'created_at',
            'delegated_coding_agents',
            'delegated_coding_agents.name',
            'dependencies',
            'dependents',
            'description',
            'html_description',
            'is_completed',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'permalink_url',
            'predicted_completion_on',
            'predicted_start_on',
            'releases',
            'releases.name',
            'short_id',
            'size',
            'teamspace',
            'teamspace.is_archived',
            'teamspace.name',
            'todos',
            'todos.name',
            'type',
            'work_stage',
            'work_stage.category',
            'work_stage.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandTicketCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandTicketResponseSchema })['~standard'] },
})

export const getCommandTicketsTicketGidHandler = defineHandler({
  param: { '~standard': type({ ticket_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'assignee',
            'assignee.name',
            'code_changes',
            'code_changes.author',
            'code_changes.author.username',
            'code_changes.coding_agent_session',
            'code_changes.coding_agent_session.status',
            'code_changes.created_at',
            'code_changes.merged_at',
            'code_changes.number',
            'code_changes.provider',
            'code_changes.repository',
            'code_changes.repository.name',
            'code_changes.repository.url',
            'code_changes.state',
            'code_changes.title',
            'code_changes.url',
            'coding_agent_sessions',
            'coding_agent_sessions.status',
            'completed_at',
            'created_at',
            'delegated_coding_agents',
            'delegated_coding_agents.name',
            'dependencies',
            'dependents',
            'description',
            'html_description',
            'is_completed',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'permalink_url',
            'predicted_completion_on',
            'predicted_start_on',
            'releases',
            'releases.name',
            'short_id',
            'size',
            'teamspace',
            'teamspace.is_archived',
            'teamspace.name',
            'todos',
            'todos.name',
            'type',
            'work_stage',
            'work_stage.category',
            'work_stage.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CommandTicketResponseSchema })['~standard'] },
})

export const putCommandTicketsTicketGidHandler = defineHandler({
  param: { '~standard': type({ ticket_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'assignee',
            'assignee.name',
            'code_changes',
            'code_changes.author',
            'code_changes.author.username',
            'code_changes.coding_agent_session',
            'code_changes.coding_agent_session.status',
            'code_changes.created_at',
            'code_changes.merged_at',
            'code_changes.number',
            'code_changes.provider',
            'code_changes.repository',
            'code_changes.repository.name',
            'code_changes.repository.url',
            'code_changes.state',
            'code_changes.title',
            'code_changes.url',
            'coding_agent_sessions',
            'coding_agent_sessions.status',
            'completed_at',
            'created_at',
            'delegated_coding_agents',
            'delegated_coding_agents.name',
            'dependencies',
            'dependents',
            'description',
            'html_description',
            'is_completed',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'permalink_url',
            'predicted_completion_on',
            'predicted_start_on',
            'releases',
            'releases.name',
            'short_id',
            'size',
            'teamspace',
            'teamspace.is_archived',
            'teamspace.name',
            'todos',
            'todos.name',
            'type',
            'work_stage',
            'work_stage.category',
            'work_stage.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandTicketUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandTicketResponseSchema })['~standard'] },
})

export const deleteCommandTicketsTicketGidHandler = defineHandler({
  param: { '~standard': type({ ticket_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postCommandTicketsTicketGidLabelsAddHandler = defineHandler({
  param: { '~standard': type({ ticket_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'assignee',
            'assignee.name',
            'code_changes',
            'code_changes.author',
            'code_changes.author.username',
            'code_changes.coding_agent_session',
            'code_changes.coding_agent_session.status',
            'code_changes.created_at',
            'code_changes.merged_at',
            'code_changes.number',
            'code_changes.provider',
            'code_changes.repository',
            'code_changes.repository.name',
            'code_changes.repository.url',
            'code_changes.state',
            'code_changes.title',
            'code_changes.url',
            'coding_agent_sessions',
            'coding_agent_sessions.status',
            'completed_at',
            'created_at',
            'delegated_coding_agents',
            'delegated_coding_agents.name',
            'dependencies',
            'dependents',
            'description',
            'html_description',
            'is_completed',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'permalink_url',
            'predicted_completion_on',
            'predicted_start_on',
            'releases',
            'releases.name',
            'short_id',
            'size',
            'teamspace',
            'teamspace.is_archived',
            'teamspace.name',
            'todos',
            'todos.name',
            'type',
            'work_stage',
            'work_stage.category',
            'work_stage.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandTicketLabelsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandTicketResponseSchema })['~standard'] },
})

export const postCommandTicketsTicketGidLabelsRemoveHandler = defineHandler({
  param: { '~standard': type({ ticket_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'assignee',
            'assignee.name',
            'code_changes',
            'code_changes.author',
            'code_changes.author.username',
            'code_changes.coding_agent_session',
            'code_changes.coding_agent_session.status',
            'code_changes.created_at',
            'code_changes.merged_at',
            'code_changes.number',
            'code_changes.provider',
            'code_changes.repository',
            'code_changes.repository.name',
            'code_changes.repository.url',
            'code_changes.state',
            'code_changes.title',
            'code_changes.url',
            'coding_agent_sessions',
            'coding_agent_sessions.status',
            'completed_at',
            'created_at',
            'delegated_coding_agents',
            'delegated_coding_agents.name',
            'dependencies',
            'dependents',
            'description',
            'html_description',
            'is_completed',
            'labels',
            'labels.color',
            'labels.name',
            'modified_at',
            'name',
            'permalink_url',
            'predicted_completion_on',
            'predicted_start_on',
            'releases',
            'releases.name',
            'short_id',
            'size',
            'teamspace',
            'teamspace.is_archived',
            'teamspace.name',
            'todos',
            'todos.name',
            'type',
            'work_stage',
            'work_stage.category',
            'work_stage.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandTicketLabelsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandTicketResponseSchema })['~standard'] },
})

export const getCommandTodosTodoGidHandler = defineHandler({
  param: { '~standard': type({ todo_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'completed_at' | 'created_at' | 'delegated_coding_agents' | 'delegated_coding_agents.name' | 'is_completed' | 'modified_at' | 'name' | 'ticket' | 'ticket.name' | 'ticket.short_id' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CommandTodoResponseSchema })['~standard'] },
})

export const putCommandTodosTodoGidHandler = defineHandler({
  param: { '~standard': type({ todo_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'completed_at' | 'created_at' | 'delegated_coding_agents' | 'delegated_coding_agents.name' | 'is_completed' | 'modified_at' | 'name' | 'ticket' | 'ticket.name' | 'ticket.short_id' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandTodoUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandTodoResponseSchema })['~standard'] },
})

export const deleteCommandTodosTodoGidHandler = defineHandler({
  param: { '~standard': type({ todo_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postCommandTicketsTicketGidTodosHandler = defineHandler({
  param: { '~standard': type({ ticket_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'completed_at' | 'created_at' | 'delegated_coding_agents' | 'delegated_coding_agents.name' | 'is_completed' | 'modified_at' | 'name' | 'ticket' | 'ticket.name' | 'ticket.short_id' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CommandTodoCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CommandTodoResponseSchema })['~standard'] },
})

export const getProjectsProjectGidCustomFieldSettingsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field',
            'custom_field.asana_created_field',
            'custom_field.created_by',
            'custom_field.created_by.name',
            'custom_field.currency_code',
            'custom_field.custom_label',
            'custom_field.custom_label_position',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.default_access_level',
            'custom_field.description',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.format',
            'custom_field.has_notifications_enabled',
            'custom_field.html_text_value',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_global_to_workspace',
            'custom_field.is_lookup_field',
            'custom_field.is_value_read_only',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.people_value',
            'custom_field.people_value.name',
            'custom_field.precision',
            'custom_field.privacy_setting',
            'custom_field.reference_value',
            'custom_field.reference_value.name',
            'custom_field.representation_type',
            'custom_field.resource_subtype',
            'custom_field.text_value',
            'custom_field.type',
            'is_important',
            'offset',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'project',
            'project.name',
            'project.resource_subtype',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomFieldSettingResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postProjectsProjectGidProjectBriefsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'html_text' | 'permalink_url' | 'project' | 'project.name' | 'project.resource_subtype' | 'text' | 'title'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectBriefRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectBriefResponseSchema })['~standard'] },
})

export const getProjectsProjectGidProjectMembershipsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'user?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'access_level' | 'member' | 'member.name' | 'offset' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'path' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getProjectsProjectGidProjectPortfolioSettingsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'is_access_control_inherited' | 'offset' | 'path' | 'portfolio' | 'project' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectPortfolioSettingCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'author' | 'author.name' | 'color' | 'created_at' | 'created_by' | 'created_by.name' | 'html_text' | 'modified_at' | 'offset' | 'path' | 'text' | 'title' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectStatusCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'author' | 'author.name' | 'color' | 'created_at' | 'created_by' | 'created_by.name' | 'html_text' | 'modified_at' | 'text' | 'title'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectStatusRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectStatusResponseSchema })['~standard'] },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'workspace?': 'string',
      'team?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'custom_type?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'offset',
            'owner',
            'path',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const getProjectsProjectGidHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const putProjectsProjectGidHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const deleteProjectsProjectGidHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postProjectsProjectGidDuplicateHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectDuplicateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const postProjectsProjectGidAddCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field',
            'custom_field.asana_created_field',
            'custom_field.created_by',
            'custom_field.created_by.name',
            'custom_field.currency_code',
            'custom_field.custom_label',
            'custom_field.custom_label_position',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.default_access_level',
            'custom_field.description',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.format',
            'custom_field.has_notifications_enabled',
            'custom_field.html_text_value',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_global_to_workspace',
            'custom_field.is_lookup_field',
            'custom_field.is_value_read_only',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.people_value',
            'custom_field.people_value.name',
            'custom_field.precision',
            'custom_field.privacy_setting',
            'custom_field.reference_value',
            'custom_field.reference_value.name',
            'custom_field.representation_type',
            'custom_field.resource_subtype',
            'custom_field.text_value',
            'custom_field.type',
            'is_important',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'project',
            'project.name',
            'project.resource_subtype',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddCustomFieldSettingRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CustomFieldSettingResponseSchema })['~standard'] },
})

export const postProjectsProjectGidRemoveCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveCustomFieldSettingRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getProjectsProjectGidTaskCountsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'num_completed_milestones' | 'num_completed_tasks' | 'num_incomplete_milestones' | 'num_incomplete_tasks' | 'num_milestones' | 'num_tasks'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskCountResponseSchema })['~standard'] },
})

export const postProjectsProjectGidAddMembersHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddMembersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postProjectsProjectGidRemoveMembersHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveMembersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postProjectsProjectGidAddFollowersHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postProjectsProjectGidRemoveFollowersHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postProjectsProjectGidSaveAsTemplateHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectSaveAsTemplateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const postProjectsProjectGidRollupHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getProjectsProjectGidSectionsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'name' | 'offset' | 'path' | 'project' | 'project.name' | 'project.resource_subtype' | 'projects' | 'projects.name' | 'projects.resource_subtype' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(SectionCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postProjectsProjectGidSectionsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'name' | 'project' | 'project.name' | 'project.resource_subtype' | 'projects' | 'projects.name' | 'projects.resource_subtype'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': SectionRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': SectionResponseSchema })['~standard'] },
})

export const postProjectsProjectGidSectionsInsertHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectSectionInsertRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getProjectsProjectGidTasksHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'completed_since?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getPortfoliosPortfolioGidCustomFieldSettingsHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field',
            'custom_field.asana_created_field',
            'custom_field.created_by',
            'custom_field.created_by.name',
            'custom_field.currency_code',
            'custom_field.custom_label',
            'custom_field.custom_label_position',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.default_access_level',
            'custom_field.description',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.format',
            'custom_field.has_notifications_enabled',
            'custom_field.html_text_value',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_global_to_workspace',
            'custom_field.is_lookup_field',
            'custom_field.is_value_read_only',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.people_value',
            'custom_field.people_value.name',
            'custom_field.precision',
            'custom_field.privacy_setting',
            'custom_field.reference_value',
            'custom_field.reference_value.name',
            'custom_field.representation_type',
            'custom_field.resource_subtype',
            'custom_field.text_value',
            'custom_field.type',
            'is_important',
            'offset',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'project',
            'project.name',
            'project.resource_subtype',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomFieldSettingResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getPortfoliosPortfolioGidPortfolioMembershipsHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'user?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'access_level' | 'offset' | 'path' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'uri' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DeprecatedPortfolioMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getPortfoliosHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      workspace: 'string',
      'owner?': 'string',
      'custom_type?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'created_at',
            'created_by',
            'created_by.name',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'due_on',
            'members',
            'members.name',
            'name',
            'offset',
            'owner',
            'owner.name',
            'path',
            'permalink_url',
            'privacy_setting',
            'project_templates',
            'project_templates.name',
            'public',
            'resource_subtype',
            'start_on',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PortfolioCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postPortfoliosHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'created_at',
            'created_by',
            'created_by.name',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'due_on',
            'members',
            'members.name',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'privacy_setting',
            'project_templates',
            'project_templates.name',
            'public',
            'resource_subtype',
            'start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': PortfolioRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': PortfolioResponseSchema })['~standard'] },
})

export const getPortfoliosPortfolioGidHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'created_at',
            'created_by',
            'created_by.name',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'due_on',
            'members',
            'members.name',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'privacy_setting',
            'project_templates',
            'project_templates.name',
            'public',
            'resource_subtype',
            'start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PortfolioResponseSchema })['~standard'] },
})

export const putPortfoliosPortfolioGidHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'created_at',
            'created_by',
            'created_by.name',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'due_on',
            'members',
            'members.name',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'privacy_setting',
            'project_templates',
            'project_templates.name',
            'public',
            'resource_subtype',
            'start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': PortfolioUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': PortfolioResponseSchema })['~standard'] },
})

export const deletePortfoliosPortfolioGidHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getPortfoliosPortfolioGidItemsHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'offset' | 'path' | 'uri'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(PortfolioItemCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postPortfoliosPortfolioGidAddItemHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': PortfolioAddItemRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postPortfoliosPortfolioGidRemoveItemHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': PortfolioRemoveItemRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postPortfoliosPortfolioGidAddCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddCustomFieldSettingRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CustomFieldSettingResponseSchema })['~standard'] },
})

export const postPortfoliosPortfolioGidRemoveCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveCustomFieldSettingRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postPortfoliosPortfolioGidAddMembersHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'created_at',
            'created_by',
            'created_by.name',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'due_on',
            'members',
            'members.name',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'privacy_setting',
            'project_templates',
            'project_templates.name',
            'public',
            'resource_subtype',
            'start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddMembersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': PortfolioResponseSchema })['~standard'] },
})

export const postPortfoliosPortfolioGidRemoveMembersHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'created_at',
            'created_by',
            'created_by.name',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'due_on',
            'members',
            'members.name',
            'name',
            'owner',
            'owner.name',
            'permalink_url',
            'privacy_setting',
            'project_templates',
            'project_templates.name',
            'public',
            'resource_subtype',
            'start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveMembersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': PortfolioResponseSchema })['~standard'] },
})

export const postPortfoliosPortfolioGidDuplicateHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': PortfolioDuplicateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getPortfoliosPortfolioGidProjectPortfolioSettingsHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'is_access_control_inherited' | 'offset' | 'path' | 'portfolio' | 'project' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectPortfolioSettingCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getGoalsGoalGidCustomFieldSettingsHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field',
            'custom_field.asana_created_field',
            'custom_field.created_by',
            'custom_field.created_by.name',
            'custom_field.currency_code',
            'custom_field.custom_label',
            'custom_field.custom_label_position',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.default_access_level',
            'custom_field.description',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.format',
            'custom_field.has_notifications_enabled',
            'custom_field.html_text_value',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_global_to_workspace',
            'custom_field.is_lookup_field',
            'custom_field.is_value_read_only',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.people_value',
            'custom_field.people_value.name',
            'custom_field.precision',
            'custom_field.privacy_setting',
            'custom_field.reference_value',
            'custom_field.reference_value.name',
            'custom_field.representation_type',
            'custom_field.resource_subtype',
            'custom_field.text_value',
            'custom_field.type',
            'is_important',
            'offset',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'project',
            'project.name',
            'project.resource_subtype',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomFieldSettingResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postGoalsGoalGidAddSupportingRelationshipHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'contribution_weight' | 'resource_subtype' | 'supported_goal' | 'supported_goal.name' | 'supported_goal.owner' | 'supported_goal.owner.name' | 'supporting_resource' | 'supporting_resource.name' | 'supporting_resource.resource_subtype'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalAddSupportingRelationshipRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalRelationshipResponseSchema })['~standard'] },
})

export const postGoalsGoalGidRemoveSupportingRelationshipHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'data?': GoalRemoveSupportingRelationshipRequestSchema })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getGoalsGoalGidHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'owner',
            'owner.name',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const putGoalsGoalGidHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'owner',
            'owner.name',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const deleteGoalsGoalGidHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getGoalsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'portfolio?': 'string',
      'project?': 'string',
      'task?': 'string',
      'is_workspace_level?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'team?': 'string',
      'workspace?': 'string',
      'time_periods?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'offset',
            'owner',
            'owner.name',
            'path',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(GoalCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postGoalsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'owner',
            'owner.name',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const postGoalsGoalGidSetMetricHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'owner',
            'owner.name',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalMetricBaseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const postGoalsGoalGidSetMetricCurrentValueHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'owner',
            'owner.name',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalMetricCurrentValueRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const postGoalsGoalGidAddFollowersHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'owner',
            'owner.name',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const postGoalsGoalGidRemoveFollowersHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'owner',
            'owner.name',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const getGoalsGoalGidParentGoalsHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'is_workspace_level',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'metric',
            'metric.can_manage',
            'metric.currency_code',
            'metric.current_display_value',
            'metric.current_number_value',
            'metric.initial_number_value',
            'metric.is_custom_weight',
            'metric.precision',
            'metric.progress_source',
            'metric.resource_subtype',
            'metric.target_number_value',
            'metric.unit',
            'name',
            'notes',
            'num_likes',
            'owner',
            'owner.name',
            'privacy_setting',
            'start_on',
            'status',
            'team',
            'team.name',
            'time_period',
            'time_period.display_name',
            'time_period.end_on',
            'time_period.period',
            'time_period.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(GoalCompactSchema).array() })['~standard'] },
})

export const postGoalsGoalGidAddCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddCustomFieldSettingRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CustomFieldSettingResponseSchema })['~standard'] },
})

export const postGoalsGoalGidRemoveCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveCustomFieldSettingRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getGoalsGoalGidStoriesHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resource_subtype?': "'comment_added'",
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'anchor_gid',
            'assignee',
            'assignee.name',
            'comment_gid',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'dependency',
            'dependency.created_by',
            'dependency.name',
            'dependency.resource_subtype',
            'duplicate_of',
            'duplicate_of.created_by',
            'duplicate_of.name',
            'duplicate_of.resource_subtype',
            'duplicated_from',
            'duplicated_from.created_by',
            'duplicated_from.name',
            'duplicated_from.resource_subtype',
            'follower',
            'follower.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'is_editable',
            'is_edited',
            'is_pinned',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'new_approval_status',
            'new_date_value',
            'new_dates',
            'new_dates.due_at',
            'new_dates.due_on',
            'new_dates.start_on',
            'new_enum_value',
            'new_enum_value.color',
            'new_enum_value.enabled',
            'new_enum_value.name',
            'new_multi_enum_values',
            'new_multi_enum_values.color',
            'new_multi_enum_values.enabled',
            'new_multi_enum_values.name',
            'new_name',
            'new_number_value',
            'new_people_value',
            'new_people_value.name',
            'new_resource_subtype',
            'new_section',
            'new_section.name',
            'new_text_value',
            'num_hearts',
            'num_likes',
            'offset',
            'old_approval_status',
            'old_date_value',
            'old_dates',
            'old_dates.due_at',
            'old_dates.due_on',
            'old_dates.start_on',
            'old_enum_value',
            'old_enum_value.color',
            'old_enum_value.enabled',
            'old_enum_value.name',
            'old_multi_enum_values',
            'old_multi_enum_values.color',
            'old_multi_enum_values.enabled',
            'old_multi_enum_values.name',
            'old_name',
            'old_number_value',
            'old_people_value',
            'old_people_value.name',
            'old_resource_subtype',
            'old_section',
            'old_section.name',
            'old_text_value',
            'path',
            'previews',
            'previews.fallback',
            'previews.footer',
            'previews.header',
            'previews.header_link',
            'previews.html_text',
            'previews.text',
            'previews.title',
            'previews.title_link',
            'project',
            'project.name',
            'project.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'source',
            'sticker_name',
            'story',
            'story.anchor_gid',
            'story.comment_gid',
            'story.created_at',
            'story.created_by',
            'story.created_by.name',
            'story.resource_subtype',
            'story.text',
            'tag',
            'tag.name',
            'target',
            'target.created_by',
            'target.name',
            'target.resource_subtype',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
            'text',
            'type',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(StoryCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postGoalsGoalGidStoriesHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'anchor_gid',
            'assignee',
            'assignee.name',
            'comment_gid',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'dependency',
            'dependency.created_by',
            'dependency.name',
            'dependency.resource_subtype',
            'duplicate_of',
            'duplicate_of.created_by',
            'duplicate_of.name',
            'duplicate_of.resource_subtype',
            'duplicated_from',
            'duplicated_from.created_by',
            'duplicated_from.name',
            'duplicated_from.resource_subtype',
            'follower',
            'follower.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'is_editable',
            'is_edited',
            'is_pinned',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'new_approval_status',
            'new_date_value',
            'new_dates',
            'new_dates.due_at',
            'new_dates.due_on',
            'new_dates.start_on',
            'new_enum_value',
            'new_enum_value.color',
            'new_enum_value.enabled',
            'new_enum_value.name',
            'new_multi_enum_values',
            'new_multi_enum_values.color',
            'new_multi_enum_values.enabled',
            'new_multi_enum_values.name',
            'new_name',
            'new_number_value',
            'new_people_value',
            'new_people_value.name',
            'new_resource_subtype',
            'new_section',
            'new_section.name',
            'new_text_value',
            'num_hearts',
            'num_likes',
            'old_approval_status',
            'old_date_value',
            'old_dates',
            'old_dates.due_at',
            'old_dates.due_on',
            'old_dates.start_on',
            'old_enum_value',
            'old_enum_value.color',
            'old_enum_value.enabled',
            'old_enum_value.name',
            'old_multi_enum_values',
            'old_multi_enum_values.color',
            'old_multi_enum_values.enabled',
            'old_multi_enum_values.name',
            'old_name',
            'old_number_value',
            'old_people_value',
            'old_people_value.name',
            'old_resource_subtype',
            'old_section',
            'old_section.name',
            'old_text_value',
            'previews',
            'previews.fallback',
            'previews.footer',
            'previews.header',
            'previews.header_link',
            'previews.html_text',
            'previews.text',
            'previews.title',
            'previews.title_link',
            'project',
            'project.name',
            'project.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'source',
            'sticker_name',
            'story',
            'story.anchor_gid',
            'story.comment_gid',
            'story.created_at',
            'story.created_by',
            'story.created_by.name',
            'story.resource_subtype',
            'story.text',
            'tag',
            'tag.name',
            'target',
            'target.created_by',
            'target.name',
            'target.resource_subtype',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
            'text',
            'type',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': StoryBaseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': StoryResponseSchema })['~standard'] },
})

export const getTeamsTeamGidCustomFieldSettingsHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field',
            'custom_field.asana_created_field',
            'custom_field.created_by',
            'custom_field.created_by.name',
            'custom_field.currency_code',
            'custom_field.custom_label',
            'custom_field.custom_label_position',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.default_access_level',
            'custom_field.description',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.format',
            'custom_field.has_notifications_enabled',
            'custom_field.html_text_value',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_global_to_workspace',
            'custom_field.is_lookup_field',
            'custom_field.is_value_read_only',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.people_value',
            'custom_field.people_value.name',
            'custom_field.precision',
            'custom_field.privacy_setting',
            'custom_field.reference_value',
            'custom_field.reference_value.name',
            'custom_field.representation_type',
            'custom_field.resource_subtype',
            'custom_field.text_value',
            'custom_field.type',
            'is_important',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'project',
            'project.name',
            'project.resource_subtype',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CustomFieldSettingResponseSchema).array() })['~standard'],
  },
})

export const getTeamsTeamGidProjectTemplatesHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'description' | 'html_description' | 'name' | 'offset' | 'owner' | 'path' | 'public' | 'requested_dates' | 'requested_dates.description' | 'requested_dates.name' | 'requested_roles' | 'requested_roles.name' | 'team' | 'team.name' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectTemplateCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getTeamsTeamGidProjectsHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'offset',
            'owner',
            'path',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postTeamsTeamGidProjectsHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'owner',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const getTeamsTeamGidTeamMembershipsHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'is_admin' | 'is_guest' | 'is_limited_access' | 'offset' | 'path' | 'team' | 'team.name' | 'uri' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TeamMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postTeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'description',
            'edit_team_name_or_description_access_level',
            'edit_team_visibility_or_trash_team_access_level',
            'endorsed',
            'guest_invite_management_access_level',
            'html_description',
            'join_request_management_access_level',
            'member_invite_management_access_level',
            'name',
            'organization',
            'organization.name',
            'permalink_url',
            'team_content_management_access_level',
            'team_member_removal_access_level',
            'visibility',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TeamRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TeamResponseSchema })['~standard'] },
})

export const getTeamsTeamGidHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'description',
            'edit_team_name_or_description_access_level',
            'edit_team_visibility_or_trash_team_access_level',
            'endorsed',
            'guest_invite_management_access_level',
            'html_description',
            'join_request_management_access_level',
            'member_invite_management_access_level',
            'name',
            'organization',
            'organization.name',
            'permalink_url',
            'team_content_management_access_level',
            'team_member_removal_access_level',
            'visibility',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TeamResponseSchema })['~standard'] },
})

export const putTeamsTeamGidHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'description',
            'edit_team_name_or_description_access_level',
            'edit_team_visibility_or_trash_team_access_level',
            'endorsed',
            'guest_invite_management_access_level',
            'html_description',
            'join_request_management_access_level',
            'member_invite_management_access_level',
            'name',
            'organization',
            'organization.name',
            'permalink_url',
            'team_content_management_access_level',
            'team_member_removal_access_level',
            'visibility',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TeamRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TeamResponseSchema })['~standard'] },
})

export const postTeamsTeamGidAddUserHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'is_admin' | 'is_guest' | 'is_limited_access' | 'team' | 'team.name' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TeamAddUserRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TeamMembershipCompactSchema })['~standard'] },
})

export const postTeamsTeamGidRemoveUserHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TeamRemoveUserRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTeamsTeamGidUsersHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'email',
            'name',
            'photo',
            'photo.image_1024x1024',
            'photo.image_128x128',
            'photo.image_21x21',
            'photo.image_27x27',
            'photo.image_36x36',
            'photo.image_60x60',
            'workspaces',
            'workspaces.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(UserCompactSchema).array() })['~standard'] },
})

export const postCustomFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'asana_created_field',
            'created_by',
            'created_by.name',
            'currency_code',
            'custom_label',
            'custom_label_position',
            'date_value',
            'date_value.date',
            'date_value.date_time',
            'default_access_level',
            'description',
            'display_value',
            'enabled',
            'enum_options',
            'enum_options.color',
            'enum_options.enabled',
            'enum_options.name',
            'enum_value',
            'enum_value.color',
            'enum_value.enabled',
            'enum_value.name',
            'format',
            'has_notifications_enabled',
            'html_text_value',
            'id_prefix',
            'input_restrictions',
            'is_formula_field',
            'is_global_to_workspace',
            'is_lookup_field',
            'is_value_read_only',
            'multi_enum_values',
            'multi_enum_values.color',
            'multi_enum_values.enabled',
            'multi_enum_values.name',
            'name',
            'number_value',
            'people_value',
            'people_value.name',
            'precision',
            'privacy_setting',
            'reference_value',
            'reference_value.name',
            'representation_type',
            'resource_subtype',
            'text_value',
            'type',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CustomFieldCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CustomFieldResponseSchema })['~standard'] },
})

export const getCustomFieldsCustomFieldGidHandler = defineHandler({
  param: { '~standard': type({ custom_field_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'asana_created_field',
            'created_by',
            'created_by.name',
            'currency_code',
            'custom_label',
            'custom_label_position',
            'date_value',
            'date_value.date',
            'date_value.date_time',
            'default_access_level',
            'description',
            'display_value',
            'enabled',
            'enum_options',
            'enum_options.color',
            'enum_options.enabled',
            'enum_options.name',
            'enum_value',
            'enum_value.color',
            'enum_value.enabled',
            'enum_value.name',
            'format',
            'has_notifications_enabled',
            'html_text_value',
            'id_prefix',
            'input_restrictions',
            'is_formula_field',
            'is_global_to_workspace',
            'is_lookup_field',
            'is_value_read_only',
            'multi_enum_values',
            'multi_enum_values.color',
            'multi_enum_values.enabled',
            'multi_enum_values.name',
            'name',
            'number_value',
            'people_value',
            'people_value.name',
            'precision',
            'privacy_setting',
            'reference_value',
            'reference_value.name',
            'representation_type',
            'resource_subtype',
            'text_value',
            'type',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CustomFieldResponseSchema })['~standard'] },
})

export const putCustomFieldsCustomFieldGidHandler = defineHandler({
  param: { '~standard': type({ custom_field_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'asana_created_field',
            'created_by',
            'created_by.name',
            'currency_code',
            'custom_label',
            'custom_label_position',
            'date_value',
            'date_value.date',
            'date_value.date_time',
            'default_access_level',
            'description',
            'display_value',
            'enabled',
            'enum_options',
            'enum_options.color',
            'enum_options.enabled',
            'enum_options.name',
            'enum_value',
            'enum_value.color',
            'enum_value.enabled',
            'enum_value.name',
            'format',
            'has_notifications_enabled',
            'html_text_value',
            'id_prefix',
            'input_restrictions',
            'is_formula_field',
            'is_global_to_workspace',
            'is_lookup_field',
            'is_value_read_only',
            'multi_enum_values',
            'multi_enum_values.color',
            'multi_enum_values.enabled',
            'multi_enum_values.name',
            'name',
            'number_value',
            'people_value',
            'people_value.name',
            'precision',
            'privacy_setting',
            'reference_value',
            'reference_value.name',
            'representation_type',
            'resource_subtype',
            'text_value',
            'type',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CustomFieldRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CustomFieldResponseSchema })['~standard'] },
})

export const deleteCustomFieldsCustomFieldGidHandler = defineHandler({
  param: { '~standard': type({ custom_field_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postCustomFieldsCustomFieldGidEnumOptionsHandler = defineHandler({
  param: { '~standard': type({ custom_field_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'color' | 'enabled' | 'name'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': EnumOptionRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EnumOptionSchema })['~standard'] },
})

export const postCustomFieldsCustomFieldGidEnumOptionsInsertHandler = defineHandler({
  param: { '~standard': type({ custom_field_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'color' | 'enabled' | 'name'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': EnumOptionInsertRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EnumOptionSchema })['~standard'] },
})

export const putEnumOptionsEnumOptionGidHandler = defineHandler({
  param: { '~standard': type({ enum_option_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'color' | 'enabled' | 'name'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': EnumOptionSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EnumOptionSchema })['~standard'] },
})

export const getCustomTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'project?': 'string',
      'workspace?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'asana_created_type_identifier' | 'name' | 'offset' | 'path' | 'status_options' | 'status_options.color' | 'status_options.completion_state' | 'status_options.enabled' | 'status_options.name' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomTypeResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getCustomTypesCustomTypeGidHandler = defineHandler({
  param: { '~standard': type({ custom_type_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'asana_created_type_identifier' | 'name' | 'status_options' | 'status_options.color' | 'status_options.completion_state' | 'status_options.enabled' | 'status_options.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CustomTypeResponseSchema })['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      resource: 'string',
      'sync?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'action' | 'change' | 'change.action' | 'change.added_value' | 'change.field' | 'change.new_value' | 'change.removed_value' | 'created_at' | 'parent' | 'parent.name' | 'resource' | 'resource.name' | 'type' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(EventResponseSchema).array(),
      'sync?': type('string').describe(
        'A sync token to be used with the next call to the /events endpoint.',
      ),
      'has_more?': type('boolean').describe('Indicates whether there are more events to pull.'),
    }).describe(
      'The full record for all events that have occurred since the sync token was created.',
    )['~standard'],
  },
})

export const postExportsGraphHandler = defineHandler({
  json: { '~standard': type({ 'data?': GraphExportRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GraphExportResponseSchema })['~standard'] },
})

export const postExportsResourceHandler = defineHandler({
  json: { '~standard': type({ 'data?': ResourceExportRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ResourceExportResponseSchema })['~standard'] },
})

export const getGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: { '~standard': type({ goal_relationship_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'contribution_weight' | 'resource_subtype' | 'supported_goal' | 'supported_goal.name' | 'supported_goal.owner' | 'supported_goal.owner.name' | 'supporting_resource' | 'supporting_resource.name' | 'supporting_resource.resource_subtype'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': GoalRelationshipResponseSchema })['~standard'] },
})

export const putGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: { '~standard': type({ goal_relationship_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'contribution_weight' | 'resource_subtype' | 'supported_goal' | 'supported_goal.name' | 'supported_goal.owner' | 'supported_goal.owner.name' | 'supporting_resource' | 'supporting_resource.name' | 'supporting_resource.resource_subtype'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalRelationshipRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalRelationshipResponseSchema })['~standard'] },
})

export const getGoalRelationshipsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      supported_goal: 'string',
      'resource_subtype?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'contribution_weight' | 'offset' | 'path' | 'resource_subtype' | 'supported_goal' | 'supported_goal.name' | 'supported_goal.owner' | 'supported_goal.owner.name' | 'supporting_resource' | 'supporting_resource.name' | 'supporting_resource.resource_subtype' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(GoalRelationshipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getJobsJobGidHandler = defineHandler({
  param: { '~standard': type({ job_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parent?': 'string',
      'member?': 'string',
      'resource_subtype?': "'project_membership'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'offset' | 'path' | 'uri'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(MembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CreateMembershipRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': MembershipResponseSchema })['~standard'] },
})

export const getMembershipsMembershipGidHandler = defineHandler({
  param: { '~standard': type({ membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': MembershipResponseSchema })['~standard'] },
})

export const putMembershipsMembershipGidHandler = defineHandler({
  param: { '~standard': type({ membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': MembershipRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': MembershipResponseSchema })['~standard'] },
})

export const deleteMembershipsMembershipGidHandler = defineHandler({
  param: { '~standard': type({ membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getUsersUserGidNotificationsHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      workspace: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'created_by' | 'created_by.name' | 'is_read' | 'offset' | 'path' | 'priority_classification' | 'story' | 'story_resource_subtype' | 'uri' | 'work_objects' | 'work_objects.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(NotificationResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postUsersUserGidNotificationsMarkReadHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'failed_gids'[]"),
    })['~standard'],
  },
  json: { '~standard': type({ data: MarkNotificationsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': MarkNotificationsResponseSchema })['~standard'] },
})

export const postUsersUserGidNotificationsMarkUnreadHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'failed_gids'[]"),
    })['~standard'],
  },
  json: { '~standard': type({ data: MarkNotificationsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': MarkNotificationsResponseSchema })['~standard'] },
})

export const getUsersUserGidTeamMembershipsHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      workspace: 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'is_admin' | 'is_guest' | 'is_limited_access' | 'offset' | 'path' | 'team' | 'team.name' | 'uri' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TeamMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getUsersUserGidTeamsHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      organization: 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'description',
            'edit_team_name_or_description_access_level',
            'edit_team_visibility_or_trash_team_access_level',
            'endorsed',
            'guest_invite_management_access_level',
            'html_description',
            'join_request_management_access_level',
            'member_invite_management_access_level',
            'name',
            'offset',
            'organization',
            'organization.name',
            'path',
            'permalink_url',
            'team_content_management_access_level',
            'team_member_removal_access_level',
            'uri',
            'visibility',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TeamCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getUsersUserGidUserTaskListHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      workspace: 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'name' | 'owner' | 'workspace'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserTaskListCompactSchema })['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'workspace?': 'string',
      'team?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'email',
            'name',
            'offset',
            'path',
            'photo',
            'photo.image_1024x1024',
            'photo.image_128x128',
            'photo.image_21x21',
            'photo.image_27x27',
            'photo.image_36x36',
            'photo.image_60x60',
            'uri',
            'workspaces',
            'workspaces.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(UserCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getUsersUserGidHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'workspace?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'email',
            'name',
            'photo',
            'photo.image_1024x1024',
            'photo.image_128x128',
            'photo.image_21x21',
            'photo.image_27x27',
            'photo.image_36x36',
            'photo.image_60x60',
            'workspaces',
            'workspaces.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserResponseSchema })['~standard'] },
})

export const putUsersUserGidHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'workspace?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'email',
            'name',
            'photo',
            'photo.image_1024x1024',
            'photo.image_128x128',
            'photo.image_21x21',
            'photo.image_27x27',
            'photo.image_36x36',
            'photo.image_60x60',
            'workspaces',
            'workspaces.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': UserUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': UserResponseSchema })['~standard'] },
})

export const getUsersUserGidFavoritesHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      resource_type: "'portfolio' | 'project' | 'tag' | 'task' | 'user' | 'project_template'",
      workspace: 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'name' | 'offset' | 'path' | 'uri'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(AsanaNamedResourceSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getUsersUserGidWorkspaceMembershipsHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'is_active',
            'is_admin',
            'is_guest',
            'is_view_only',
            'offset',
            'path',
            'uri',
            'user',
            'user.name',
            'user_task_list',
            'user_task_list.name',
            'user_task_list.owner',
            'user_task_list.workspace',
            'vacation_dates',
            'vacation_dates.end_on',
            'vacation_dates.start_on',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(WorkspaceMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getOooEntriesOooEntryGidHandler = defineHandler({
  param: { '~standard': type({ ooo_entry_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': OooEntryResponseSchema })['~standard'] },
})

export const putOooEntriesOooEntryGidHandler = defineHandler({
  param: { '~standard': type({ ooo_entry_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': OooEntryBaseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': OooEntryResponseSchema })['~standard'] },
})

export const deleteOooEntriesOooEntryGidHandler = defineHandler({
  param: { '~standard': type({ ooo_entry_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getOooEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      user: 'string',
      workspace: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_by' | 'created_by.name' | 'end_date' | 'offset' | 'path' | 'start_date' | 'uri' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(OooEntryResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postOooEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'data?': type(OooEntryCreateRequestSchema).and(
        type({ user: 'unknown', workspace: 'unknown', start_date: 'unknown', end_date: 'unknown' }),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': OooEntryResponseSchema })['~standard'] },
})

export const postOrganizationExportsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'download_url' | 'organization' | 'organization.name' | 'state'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': OrganizationExportRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': OrganizationExportCompactSchema })['~standard'] },
})

export const getOrganizationExportsOrganizationExportGidHandler = defineHandler({
  param: { '~standard': type({ organization_export_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'download_url' | 'organization' | 'organization.name' | 'state'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': OrganizationExportCompactSchema })['~standard'] },
})

export const getPortfolioMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      'portfolio?': 'string',
      'workspace?': 'string',
      'user?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'access_level' | 'offset' | 'path' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'uri' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(DeprecatedPortfolioMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getPortfolioMembershipsPortfolioMembershipGidHandler = defineHandler({
  param: { '~standard': type({ portfolio_membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'access_level' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': DeprecatedPortfolioMembershipCompactSchema })['~standard'],
  },
})

export const getProjectBriefsProjectBriefGidHandler = defineHandler({
  param: { '~standard': type({ project_brief_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'html_text' | 'permalink_url' | 'project' | 'project.name' | 'project.resource_subtype' | 'text' | 'title'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectBriefResponseSchema })['~standard'] },
})

export const putProjectBriefsProjectBriefGidHandler = defineHandler({
  param: { '~standard': type({ project_brief_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'html_text' | 'permalink_url' | 'project' | 'project.name' | 'project.resource_subtype' | 'text' | 'title'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectBriefRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectBriefResponseSchema })['~standard'] },
})

export const deleteProjectBriefsProjectBriefGidHandler = defineHandler({
  param: { '~standard': type({ project_brief_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getProjectMembershipsProjectMembershipGidHandler = defineHandler({
  param: { '~standard': type({ project_membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'access_level' | 'member' | 'member.name' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'project' | 'project.name' | 'project.resource_subtype' | 'user' | 'user.name' | 'write_access'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectMembershipNormalResponseSchema })['~standard'] },
})

export const getProjectPortfolioSettingsProjectPortfolioSettingGidHandler = defineHandler({
  param: { '~standard': type({ project_portfolio_setting_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created_at' | 'is_access_control_inherited' | 'portfolio' | 'project'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectPortfolioSettingResponseSchema })['~standard'] },
})

export const putProjectPortfolioSettingsProjectPortfolioSettingGidHandler = defineHandler({
  param: { '~standard': type({ project_portfolio_setting_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created_at' | 'is_access_control_inherited' | 'portfolio' | 'project'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectPortfolioSettingUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectPortfolioSettingResponseSchema })['~standard'] },
})

export const getProjectStatusesProjectStatusGidHandler = defineHandler({
  param: { '~standard': type({ project_status_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'author' | 'author.name' | 'color' | 'created_at' | 'created_by' | 'created_by.name' | 'html_text' | 'modified_at' | 'text' | 'title'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectStatusResponseSchema })['~standard'] },
})

export const deleteProjectStatusesProjectStatusGidHandler = defineHandler({
  param: { '~standard': type({ project_status_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getProjectTemplatesProjectTemplateGidHandler = defineHandler({
  param: { '~standard': type({ project_template_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'description' | 'html_description' | 'name' | 'owner' | 'public' | 'requested_dates' | 'requested_dates.description' | 'requested_dates.name' | 'requested_roles' | 'requested_roles.name' | 'team' | 'team.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectTemplateResponseSchema })['~standard'] },
})

export const deleteProjectTemplatesProjectTemplateGidHandler = defineHandler({
  param: { '~standard': type({ project_template_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getProjectTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'workspace?': 'string',
      'team?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'description' | 'html_description' | 'name' | 'offset' | 'owner' | 'path' | 'public' | 'requested_dates' | 'requested_dates.description' | 'requested_dates.name' | 'requested_roles' | 'requested_roles.name' | 'team' | 'team.name' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectTemplateCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postProjectTemplatesProjectTemplateGidInstantiateProjectHandler = defineHandler({
  param: { '~standard': type({ project_template_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'data?': ProjectTemplateInstantiateProjectRequestSchema })['~standard'],
  },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getTasksTaskGidProjectsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'include_inherited_projects?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'archived',
            'color',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_from_template',
            'created_from_template.name',
            'current_status',
            'current_status.author',
            'current_status.author.name',
            'current_status.color',
            'current_status.created_at',
            'current_status.created_by',
            'current_status.created_by.name',
            'current_status.html_text',
            'current_status.modified_at',
            'current_status.text',
            'current_status.title',
            'current_status_update',
            'current_status_update.resource_subtype',
            'current_status_update.title',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.asana_created_field',
            'custom_field_settings.custom_field.created_by',
            'custom_field_settings.custom_field.created_by.name',
            'custom_field_settings.custom_field.currency_code',
            'custom_field_settings.custom_field.custom_label',
            'custom_field_settings.custom_field.custom_label_position',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.default_access_level',
            'custom_field_settings.custom_field.description',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.format',
            'custom_field_settings.custom_field.has_notifications_enabled',
            'custom_field_settings.custom_field.html_text_value',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_global_to_workspace',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.is_value_read_only',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.people_value',
            'custom_field_settings.custom_field.people_value.name',
            'custom_field_settings.custom_field.precision',
            'custom_field_settings.custom_field.privacy_setting',
            'custom_field_settings.custom_field.reference_value',
            'custom_field_settings.custom_field.reference_value.name',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.resource_subtype',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'custom_field_settings.parent',
            'custom_field_settings.parent.name',
            'custom_field_settings.parent.resource_subtype',
            'custom_field_settings.project',
            'custom_field_settings.project.name',
            'custom_field_settings.project.resource_subtype',
            'custom_fields',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_lookup_field',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.representation_type',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'default_access_level',
            'default_view',
            'due_date',
            'due_on',
            'followers',
            'followers.name',
            'html_notes',
            'icon',
            'members',
            'members.name',
            'minimum_access_level_for_customization',
            'minimum_access_level_for_sharing',
            'modified_at',
            'name',
            'notes',
            'offset',
            'owner',
            'path',
            'permalink_url',
            'privacy_setting',
            'project_brief',
            'public',
            'resource_subtype',
            'start_on',
            'team',
            'team.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ProjectCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getTasksTaskGidStoriesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resource_subtype?': "'comment_added'",
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'anchor_gid',
            'assignee',
            'assignee.name',
            'comment_gid',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'dependency',
            'dependency.created_by',
            'dependency.name',
            'dependency.resource_subtype',
            'duplicate_of',
            'duplicate_of.created_by',
            'duplicate_of.name',
            'duplicate_of.resource_subtype',
            'duplicated_from',
            'duplicated_from.created_by',
            'duplicated_from.name',
            'duplicated_from.resource_subtype',
            'follower',
            'follower.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'is_editable',
            'is_edited',
            'is_pinned',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'new_approval_status',
            'new_date_value',
            'new_dates',
            'new_dates.due_at',
            'new_dates.due_on',
            'new_dates.start_on',
            'new_enum_value',
            'new_enum_value.color',
            'new_enum_value.enabled',
            'new_enum_value.name',
            'new_multi_enum_values',
            'new_multi_enum_values.color',
            'new_multi_enum_values.enabled',
            'new_multi_enum_values.name',
            'new_name',
            'new_number_value',
            'new_people_value',
            'new_people_value.name',
            'new_resource_subtype',
            'new_section',
            'new_section.name',
            'new_text_value',
            'num_hearts',
            'num_likes',
            'offset',
            'old_approval_status',
            'old_date_value',
            'old_dates',
            'old_dates.due_at',
            'old_dates.due_on',
            'old_dates.start_on',
            'old_enum_value',
            'old_enum_value.color',
            'old_enum_value.enabled',
            'old_enum_value.name',
            'old_multi_enum_values',
            'old_multi_enum_values.color',
            'old_multi_enum_values.enabled',
            'old_multi_enum_values.name',
            'old_name',
            'old_number_value',
            'old_people_value',
            'old_people_value.name',
            'old_resource_subtype',
            'old_section',
            'old_section.name',
            'old_text_value',
            'path',
            'previews',
            'previews.fallback',
            'previews.footer',
            'previews.header',
            'previews.header_link',
            'previews.html_text',
            'previews.text',
            'previews.title',
            'previews.title_link',
            'project',
            'project.name',
            'project.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'source',
            'sticker_name',
            'story',
            'story.anchor_gid',
            'story.comment_gid',
            'story.created_at',
            'story.created_by',
            'story.created_by.name',
            'story.resource_subtype',
            'story.text',
            'tag',
            'tag.name',
            'target',
            'target.created_by',
            'target.name',
            'target.resource_subtype',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
            'text',
            'type',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(StoryCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postTasksTaskGidStoriesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'anchor_gid',
            'assignee',
            'assignee.name',
            'comment_gid',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'dependency',
            'dependency.created_by',
            'dependency.name',
            'dependency.resource_subtype',
            'duplicate_of',
            'duplicate_of.created_by',
            'duplicate_of.name',
            'duplicate_of.resource_subtype',
            'duplicated_from',
            'duplicated_from.created_by',
            'duplicated_from.name',
            'duplicated_from.resource_subtype',
            'follower',
            'follower.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'is_editable',
            'is_edited',
            'is_pinned',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'new_approval_status',
            'new_date_value',
            'new_dates',
            'new_dates.due_at',
            'new_dates.due_on',
            'new_dates.start_on',
            'new_enum_value',
            'new_enum_value.color',
            'new_enum_value.enabled',
            'new_enum_value.name',
            'new_multi_enum_values',
            'new_multi_enum_values.color',
            'new_multi_enum_values.enabled',
            'new_multi_enum_values.name',
            'new_name',
            'new_number_value',
            'new_people_value',
            'new_people_value.name',
            'new_resource_subtype',
            'new_section',
            'new_section.name',
            'new_text_value',
            'num_hearts',
            'num_likes',
            'old_approval_status',
            'old_date_value',
            'old_dates',
            'old_dates.due_at',
            'old_dates.due_on',
            'old_dates.start_on',
            'old_enum_value',
            'old_enum_value.color',
            'old_enum_value.enabled',
            'old_enum_value.name',
            'old_multi_enum_values',
            'old_multi_enum_values.color',
            'old_multi_enum_values.enabled',
            'old_multi_enum_values.name',
            'old_name',
            'old_number_value',
            'old_people_value',
            'old_people_value.name',
            'old_resource_subtype',
            'old_section',
            'old_section.name',
            'old_text_value',
            'previews',
            'previews.fallback',
            'previews.footer',
            'previews.header',
            'previews.header_link',
            'previews.html_text',
            'previews.text',
            'previews.title',
            'previews.title_link',
            'project',
            'project.name',
            'project.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'source',
            'sticker_name',
            'story',
            'story.anchor_gid',
            'story.comment_gid',
            'story.created_at',
            'story.created_by',
            'story.created_by.name',
            'story.resource_subtype',
            'story.text',
            'tag',
            'tag.name',
            'target',
            'target.created_by',
            'target.name',
            'target.resource_subtype',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
            'text',
            'type',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskStoryCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': StoryResponseSchema })['~standard'] },
})

export const getTasksTaskGidTagsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'created_at' | 'followers' | 'followers.name' | 'name' | 'notes' | 'offset' | 'path' | 'permalink_url' | 'uri' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TagCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'assignee?': 'string',
      'project?': 'string',
      'section?': 'string',
      'workspace?': 'string',
      'completed_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'modified_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'custom_type?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const getTasksTaskGidHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const putTasksTaskGidHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const deleteTasksTaskGidHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidDuplicateHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskDuplicateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getTasksTaskGidSubtasksHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postTasksTaskGidSubtasksHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const postTasksTaskGidSetParentHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskSetParentRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const getTasksTaskGidDependenciesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postTasksTaskGidAddDependenciesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'data?': type(ModifyDependenciesRequestSchema).and(DependencyTypeRequestSchema),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveDependenciesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ModifyDependenciesRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTasksTaskGidDependentsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postTasksTaskGidAddDependentsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'data?': type(ModifyDependentsRequestSchema).and(DependencyTypeRequestSchema),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveDependentsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ModifyDependentsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidAddProjectHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveProjectHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRemoveProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidAddTagHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddTagRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveTagHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRemoveTagRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidAddFollowersHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveFollowersHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRemoveFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const postTasksTaskGidRollupHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getTasksTaskGidTimeTrackingEntriesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'attributable_to' | 'attributable_to.name' | 'attributable_to.resource_subtype' | 'categories' | 'categories.color' | 'categories.name' | 'created_by' | 'created_by.name' | 'duration_minutes' | 'entered_on' | 'offset' | 'path' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TimeTrackingEntryCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postTasksTaskGidTimeTrackingEntriesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'approval_status',
            'assignee',
            'assignee.name',
            'attributable_to',
            'attributable_to.name',
            'attributable_to.resource_subtype',
            'billable_status',
            'categories',
            'categories.color',
            'categories.name',
            'created_at',
            'created_by',
            'created_by.name',
            'description',
            'duration_minutes',
            'entered_on',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CreateTimeTrackingEntryRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TimeTrackingEntryBaseSchema })['~standard'] },
})

export const getRatesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parent?': 'string',
      'resource?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'offset' | 'path' | 'uri'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(RateOrPlaceholderCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postRatesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': RateResponseSchema })['~standard'] },
})

export const getRatesRateGidHandler = defineHandler({
  param: { '~standard': type({ rate_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RateResponseSchema })['~standard'] },
})

export const putRatesRateGidHandler = defineHandler({
  param: { '~standard': type({ rate_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RateUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': RateResponseSchema })['~standard'] },
})

export const deleteRatesRateGidHandler = defineHandler({
  param: { '~standard': type({ rate_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getReactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      target: 'string',
      emoji_base: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(ReactionCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getTablesTableGidRecordsHandler = defineHandler({
  param: { '~standard': type({ table_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'modified_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sort_by?': "'created_at'",
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'comment_count',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'deleted_at',
            'is_in_archived_table',
            'modified_at',
            'name',
            'offset',
            'path',
            'permalink_url',
            'table',
            'table.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(RecordItemCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postTablesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'default_access_level',
            'modified_at',
            'name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TableRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TableResponseSchema })['~standard'] },
})

export const getTablesTableGidHandler = defineHandler({
  param: { '~standard': type({ table_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'default_access_level',
            'modified_at',
            'name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TableResponseSchema })['~standard'] },
})

export const putTablesTableGidHandler = defineHandler({
  param: { '~standard': type({ table_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'created_at',
            'custom_field_settings',
            'custom_field_settings.custom_field',
            'custom_field_settings.custom_field.date_value',
            'custom_field_settings.custom_field.date_value.date',
            'custom_field_settings.custom_field.date_value.date_time',
            'custom_field_settings.custom_field.display_value',
            'custom_field_settings.custom_field.enabled',
            'custom_field_settings.custom_field.enum_options',
            'custom_field_settings.custom_field.enum_options.color',
            'custom_field_settings.custom_field.enum_options.enabled',
            'custom_field_settings.custom_field.enum_options.name',
            'custom_field_settings.custom_field.enum_value',
            'custom_field_settings.custom_field.enum_value.color',
            'custom_field_settings.custom_field.enum_value.enabled',
            'custom_field_settings.custom_field.enum_value.name',
            'custom_field_settings.custom_field.id_prefix',
            'custom_field_settings.custom_field.input_restrictions',
            'custom_field_settings.custom_field.is_formula_field',
            'custom_field_settings.custom_field.is_lookup_field',
            'custom_field_settings.custom_field.multi_enum_values',
            'custom_field_settings.custom_field.multi_enum_values.color',
            'custom_field_settings.custom_field.multi_enum_values.enabled',
            'custom_field_settings.custom_field.multi_enum_values.name',
            'custom_field_settings.custom_field.name',
            'custom_field_settings.custom_field.number_value',
            'custom_field_settings.custom_field.representation_type',
            'custom_field_settings.custom_field.text_value',
            'custom_field_settings.custom_field.type',
            'custom_field_settings.is_important',
            'default_access_level',
            'modified_at',
            'name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TableUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TableResponseSchema })['~standard'] },
})

export const deleteTablesTableGidHandler = defineHandler({
  param: { '~standard': type({ table_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTablesTableGidAddCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ table_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'is_important',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddCustomFieldSettingRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CustomFieldTableSettingResponseSchema })['~standard'] },
})

export const postTablesTableGidRemoveCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ table_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveCustomFieldSettingRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTablesTableGidGetCustomFieldSettingsHandler = defineHandler({
  param: { '~standard': type({ table_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'is_important',
            'offset',
            'path',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomFieldTableSettingResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getTablesTableGidCustomFieldSettingsHandler = defineHandler({
  param: { '~standard': type({ table_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'is_important',
            'offset',
            'path',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(CustomFieldTableSettingResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postRecordsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'comment_count',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'deleted_at',
            'is_in_archived_table',
            'modified_at',
            'name',
            'permalink_url',
            'table',
            'table.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RecordItemRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': RecordItemResponseSchema })['~standard'] },
})

export const getRecordsRecordGidHandler = defineHandler({
  param: { '~standard': type({ record_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'comment_count',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'deleted_at',
            'is_in_archived_table',
            'modified_at',
            'name',
            'permalink_url',
            'table',
            'table.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecordItemResponseSchema })['~standard'] },
})

export const putRecordsRecordGidHandler = defineHandler({
  param: { '~standard': type({ record_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'comment_count',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'default_access_level',
            'deleted_at',
            'is_in_archived_table',
            'modified_at',
            'name',
            'permalink_url',
            'table',
            'table.name',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RecordItemUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': RecordItemResponseSchema })['~standard'] },
})

export const deleteRecordsRecordGidHandler = defineHandler({
  param: { '~standard': type({ record_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getRecordsRecordGidStoriesHandler = defineHandler({
  param: { '~standard': type({ record_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'resource_subtype?': "'comment_added'",
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'anchor_gid',
            'assignee',
            'assignee.name',
            'comment_gid',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'dependency',
            'dependency.created_by',
            'dependency.name',
            'dependency.resource_subtype',
            'duplicate_of',
            'duplicate_of.created_by',
            'duplicate_of.name',
            'duplicate_of.resource_subtype',
            'duplicated_from',
            'duplicated_from.created_by',
            'duplicated_from.name',
            'duplicated_from.resource_subtype',
            'follower',
            'follower.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'is_editable',
            'is_edited',
            'is_pinned',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'new_approval_status',
            'new_date_value',
            'new_dates',
            'new_dates.due_at',
            'new_dates.due_on',
            'new_dates.start_on',
            'new_enum_value',
            'new_enum_value.color',
            'new_enum_value.enabled',
            'new_enum_value.name',
            'new_multi_enum_values',
            'new_multi_enum_values.color',
            'new_multi_enum_values.enabled',
            'new_multi_enum_values.name',
            'new_name',
            'new_number_value',
            'new_people_value',
            'new_people_value.name',
            'new_resource_subtype',
            'new_section',
            'new_section.name',
            'new_text_value',
            'num_hearts',
            'num_likes',
            'offset',
            'old_approval_status',
            'old_date_value',
            'old_dates',
            'old_dates.due_at',
            'old_dates.due_on',
            'old_dates.start_on',
            'old_enum_value',
            'old_enum_value.color',
            'old_enum_value.enabled',
            'old_enum_value.name',
            'old_multi_enum_values',
            'old_multi_enum_values.color',
            'old_multi_enum_values.enabled',
            'old_multi_enum_values.name',
            'old_name',
            'old_number_value',
            'old_people_value',
            'old_people_value.name',
            'old_resource_subtype',
            'old_section',
            'old_section.name',
            'old_text_value',
            'path',
            'previews',
            'previews.fallback',
            'previews.footer',
            'previews.header',
            'previews.header_link',
            'previews.html_text',
            'previews.text',
            'previews.title',
            'previews.title_link',
            'project',
            'project.name',
            'project.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'source',
            'sticker_name',
            'story',
            'story.anchor_gid',
            'story.comment_gid',
            'story.created_at',
            'story.created_by',
            'story.created_by.name',
            'story.resource_subtype',
            'story.text',
            'tag',
            'tag.name',
            'target',
            'target.created_by',
            'target.name',
            'target.resource_subtype',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
            'text',
            'type',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(StoryCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postRecordsRecordGidStoriesHandler = defineHandler({
  param: { '~standard': type({ record_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'anchor_gid',
            'assignee',
            'assignee.name',
            'comment_gid',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'dependency',
            'dependency.created_by',
            'dependency.name',
            'dependency.resource_subtype',
            'duplicate_of',
            'duplicate_of.created_by',
            'duplicate_of.name',
            'duplicate_of.resource_subtype',
            'duplicated_from',
            'duplicated_from.created_by',
            'duplicated_from.name',
            'duplicated_from.resource_subtype',
            'follower',
            'follower.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'is_editable',
            'is_edited',
            'is_pinned',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'new_approval_status',
            'new_date_value',
            'new_dates',
            'new_dates.due_at',
            'new_dates.due_on',
            'new_dates.start_on',
            'new_enum_value',
            'new_enum_value.color',
            'new_enum_value.enabled',
            'new_enum_value.name',
            'new_multi_enum_values',
            'new_multi_enum_values.color',
            'new_multi_enum_values.enabled',
            'new_multi_enum_values.name',
            'new_name',
            'new_number_value',
            'new_people_value',
            'new_people_value.name',
            'new_resource_subtype',
            'new_section',
            'new_section.name',
            'new_text_value',
            'num_hearts',
            'num_likes',
            'old_approval_status',
            'old_date_value',
            'old_dates',
            'old_dates.due_at',
            'old_dates.due_on',
            'old_dates.start_on',
            'old_enum_value',
            'old_enum_value.color',
            'old_enum_value.enabled',
            'old_enum_value.name',
            'old_multi_enum_values',
            'old_multi_enum_values.color',
            'old_multi_enum_values.enabled',
            'old_multi_enum_values.name',
            'old_name',
            'old_number_value',
            'old_people_value',
            'old_people_value.name',
            'old_resource_subtype',
            'old_section',
            'old_section.name',
            'old_text_value',
            'previews',
            'previews.fallback',
            'previews.footer',
            'previews.header',
            'previews.header_link',
            'previews.html_text',
            'previews.text',
            'previews.title',
            'previews.title_link',
            'project',
            'project.name',
            'project.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'source',
            'sticker_name',
            'story',
            'story.anchor_gid',
            'story.comment_gid',
            'story.created_at',
            'story.created_by',
            'story.created_by.name',
            'story.resource_subtype',
            'story.text',
            'tag',
            'tag.name',
            'target',
            'target.created_by',
            'target.name',
            'target.resource_subtype',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
            'text',
            'type',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': StoryBaseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': StoryResponseSchema })['~standard'] },
})

export const getRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      workspace: 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'base_role_type',
            'creation_time',
            'description',
            'is_standard_role',
            'modified_at',
            'name',
            'offset',
            'path',
            'permissions',
            'permissions.allowed_guest_invites',
            'permissions.assign_roles',
            'permissions.create_and_edit_ai_automations',
            'permissions.create_and_edit_ai_teammates',
            'permissions.create_app_authorization',
            'permissions.create_global_custom_fields',
            'permissions.create_goal',
            'permissions.create_pat_authorization',
            'permissions.create_portfolio',
            'permissions.create_project',
            'permissions.create_read_only_link',
            'permissions.create_team',
            'permissions.download_mobile_attachments',
            'permissions.export_project_data',
            'permissions.import_data',
            'permissions.manage_roles',
            'permissions.proactive_ai',
            'permissions.share_goal_with_domain',
            'permissions.share_portfolios_with_org',
            'permissions.share_teams_with_org',
            'permissions.standard_ai',
            'permissions.task_deletion_policy',
            'permissions.upload_attachments',
            'permissions.view_public_teams',
            'permissions.view_shared_with_org_portfolios',
            'permissions.view_shared_with_org_projects',
            'permissions.view_shared_with_org_tasks',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(RbacRoleCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'base_role_type',
            'creation_time',
            'description',
            'is_standard_role',
            'modified_at',
            'name',
            'permissions',
            'permissions.allowed_guest_invites',
            'permissions.assign_roles',
            'permissions.create_and_edit_ai_automations',
            'permissions.create_and_edit_ai_teammates',
            'permissions.create_app_authorization',
            'permissions.create_global_custom_fields',
            'permissions.create_goal',
            'permissions.create_pat_authorization',
            'permissions.create_portfolio',
            'permissions.create_project',
            'permissions.create_read_only_link',
            'permissions.create_team',
            'permissions.download_mobile_attachments',
            'permissions.export_project_data',
            'permissions.import_data',
            'permissions.manage_roles',
            'permissions.proactive_ai',
            'permissions.share_goal_with_domain',
            'permissions.share_portfolios_with_org',
            'permissions.share_teams_with_org',
            'permissions.standard_ai',
            'permissions.task_deletion_policy',
            'permissions.upload_attachments',
            'permissions.view_public_teams',
            'permissions.view_shared_with_org_portfolios',
            'permissions.view_shared_with_org_projects',
            'permissions.view_shared_with_org_tasks',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RbacRoleRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': RbacRoleResponseSchema })['~standard'] },
})

export const getRolesRoleGidHandler = defineHandler({
  param: { '~standard': type({ role_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'base_role_type',
            'creation_time',
            'description',
            'is_standard_role',
            'modified_at',
            'name',
            'permissions',
            'permissions.allowed_guest_invites',
            'permissions.assign_roles',
            'permissions.create_and_edit_ai_automations',
            'permissions.create_and_edit_ai_teammates',
            'permissions.create_app_authorization',
            'permissions.create_global_custom_fields',
            'permissions.create_goal',
            'permissions.create_pat_authorization',
            'permissions.create_portfolio',
            'permissions.create_project',
            'permissions.create_read_only_link',
            'permissions.create_team',
            'permissions.download_mobile_attachments',
            'permissions.export_project_data',
            'permissions.import_data',
            'permissions.manage_roles',
            'permissions.proactive_ai',
            'permissions.share_goal_with_domain',
            'permissions.share_portfolios_with_org',
            'permissions.share_teams_with_org',
            'permissions.standard_ai',
            'permissions.task_deletion_policy',
            'permissions.upload_attachments',
            'permissions.view_public_teams',
            'permissions.view_shared_with_org_portfolios',
            'permissions.view_shared_with_org_projects',
            'permissions.view_shared_with_org_tasks',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RbacRoleResponseSchema })['~standard'] },
})

export const putRolesRoleGidHandler = defineHandler({
  param: { '~standard': type({ role_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'base_role_type',
            'creation_time',
            'description',
            'is_standard_role',
            'modified_at',
            'name',
            'permissions',
            'permissions.allowed_guest_invites',
            'permissions.assign_roles',
            'permissions.create_and_edit_ai_automations',
            'permissions.create_and_edit_ai_teammates',
            'permissions.create_app_authorization',
            'permissions.create_global_custom_fields',
            'permissions.create_goal',
            'permissions.create_pat_authorization',
            'permissions.create_portfolio',
            'permissions.create_project',
            'permissions.create_read_only_link',
            'permissions.create_team',
            'permissions.download_mobile_attachments',
            'permissions.export_project_data',
            'permissions.import_data',
            'permissions.manage_roles',
            'permissions.proactive_ai',
            'permissions.share_goal_with_domain',
            'permissions.share_portfolios_with_org',
            'permissions.share_teams_with_org',
            'permissions.standard_ai',
            'permissions.task_deletion_policy',
            'permissions.upload_attachments',
            'permissions.view_public_teams',
            'permissions.view_shared_with_org_portfolios',
            'permissions.view_shared_with_org_projects',
            'permissions.view_shared_with_org_tasks',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RbacRoleUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': RbacRoleResponseSchema })['~standard'] },
})

export const deleteRolesRoleGidHandler = defineHandler({
  param: { '~standard': type({ role_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postRuleTriggersRuleTriggerGidRunHandler = defineHandler({
  param: { '~standard': type({ rule_trigger_gid: 'string' })['~standard'] },
  json: { '~standard': type({ 'data?': RuleTriggerRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': RuleTriggerResponseSchema })['~standard'] },
})

export const getSectionsSectionGidHandler = defineHandler({
  param: { '~standard': type({ section_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'name' | 'project' | 'project.name' | 'project.resource_subtype' | 'projects' | 'projects.name' | 'projects.resource_subtype'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': SectionResponseSchema })['~standard'] },
})

export const putSectionsSectionGidHandler = defineHandler({
  param: { '~standard': type({ section_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'name' | 'project' | 'project.name' | 'project.resource_subtype' | 'projects' | 'projects.name' | 'projects.resource_subtype'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': SectionRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': SectionResponseSchema })['~standard'] },
})

export const deleteSectionsSectionGidHandler = defineHandler({
  param: { '~standard': type({ section_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postSectionsSectionGidAddTaskHandler = defineHandler({
  param: { '~standard': type({ section_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': SectionTaskInsertRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getSectionsSectionGidTasksHandler = defineHandler({
  param: { '~standard': type({ section_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'completed_since?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getStatusUpdatesStatusUpdateGidHandler = defineHandler({
  param: { '~standard': type({ status_update_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'author',
            'author.name',
            'created_at',
            'created_by',
            'created_by.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'modified_at',
            'num_hearts',
            'num_likes',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'status_type',
            'text',
            'title',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': StatusUpdateResponseSchema })['~standard'] },
})

export const deleteStatusUpdatesStatusUpdateGidHandler = defineHandler({
  param: { '~standard': type({ status_update_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getStatusUpdatesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      parent: 'string',
      'created_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'author',
            'author.name',
            'created_at',
            'created_by',
            'created_by.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'modified_at',
            'num_hearts',
            'num_likes',
            'offset',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'status_type',
            'text',
            'title',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(StatusUpdateCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postStatusUpdatesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'author',
            'author.name',
            'created_at',
            'created_by',
            'created_by.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'modified_at',
            'num_hearts',
            'num_likes',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'status_type',
            'text',
            'title',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': StatusUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': StatusUpdateResponseSchema })['~standard'] },
})

export const getStoriesStoryGidHandler = defineHandler({
  param: { '~standard': type({ story_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'anchor_gid',
            'assignee',
            'assignee.name',
            'comment_gid',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'dependency',
            'dependency.created_by',
            'dependency.name',
            'dependency.resource_subtype',
            'duplicate_of',
            'duplicate_of.created_by',
            'duplicate_of.name',
            'duplicate_of.resource_subtype',
            'duplicated_from',
            'duplicated_from.created_by',
            'duplicated_from.name',
            'duplicated_from.resource_subtype',
            'follower',
            'follower.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'is_editable',
            'is_edited',
            'is_pinned',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'new_approval_status',
            'new_date_value',
            'new_dates',
            'new_dates.due_at',
            'new_dates.due_on',
            'new_dates.start_on',
            'new_enum_value',
            'new_enum_value.color',
            'new_enum_value.enabled',
            'new_enum_value.name',
            'new_multi_enum_values',
            'new_multi_enum_values.color',
            'new_multi_enum_values.enabled',
            'new_multi_enum_values.name',
            'new_name',
            'new_number_value',
            'new_people_value',
            'new_people_value.name',
            'new_resource_subtype',
            'new_section',
            'new_section.name',
            'new_text_value',
            'num_hearts',
            'num_likes',
            'old_approval_status',
            'old_date_value',
            'old_dates',
            'old_dates.due_at',
            'old_dates.due_on',
            'old_dates.start_on',
            'old_enum_value',
            'old_enum_value.color',
            'old_enum_value.enabled',
            'old_enum_value.name',
            'old_multi_enum_values',
            'old_multi_enum_values.color',
            'old_multi_enum_values.enabled',
            'old_multi_enum_values.name',
            'old_name',
            'old_number_value',
            'old_people_value',
            'old_people_value.name',
            'old_resource_subtype',
            'old_section',
            'old_section.name',
            'old_text_value',
            'previews',
            'previews.fallback',
            'previews.footer',
            'previews.header',
            'previews.header_link',
            'previews.html_text',
            'previews.text',
            'previews.title',
            'previews.title_link',
            'project',
            'project.name',
            'project.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'source',
            'sticker_name',
            'story',
            'story.anchor_gid',
            'story.comment_gid',
            'story.created_at',
            'story.created_by',
            'story.created_by.name',
            'story.resource_subtype',
            'story.text',
            'tag',
            'tag.name',
            'target',
            'target.created_by',
            'target.name',
            'target.resource_subtype',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
            'text',
            'type',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': StoryResponseSchema })['~standard'] },
})

export const putStoriesStoryGidHandler = defineHandler({
  param: { '~standard': type({ story_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'anchor_gid',
            'assignee',
            'assignee.name',
            'comment_gid',
            'created_at',
            'created_by',
            'created_by.name',
            'custom_field',
            'custom_field.date_value',
            'custom_field.date_value.date',
            'custom_field.date_value.date_time',
            'custom_field.display_value',
            'custom_field.enabled',
            'custom_field.enum_options',
            'custom_field.enum_options.color',
            'custom_field.enum_options.enabled',
            'custom_field.enum_options.name',
            'custom_field.enum_value',
            'custom_field.enum_value.color',
            'custom_field.enum_value.enabled',
            'custom_field.enum_value.name',
            'custom_field.id_prefix',
            'custom_field.input_restrictions',
            'custom_field.is_formula_field',
            'custom_field.is_lookup_field',
            'custom_field.multi_enum_values',
            'custom_field.multi_enum_values.color',
            'custom_field.multi_enum_values.enabled',
            'custom_field.multi_enum_values.name',
            'custom_field.name',
            'custom_field.number_value',
            'custom_field.representation_type',
            'custom_field.text_value',
            'custom_field.type',
            'dependency',
            'dependency.created_by',
            'dependency.name',
            'dependency.resource_subtype',
            'duplicate_of',
            'duplicate_of.created_by',
            'duplicate_of.name',
            'duplicate_of.resource_subtype',
            'duplicated_from',
            'duplicated_from.created_by',
            'duplicated_from.name',
            'duplicated_from.resource_subtype',
            'follower',
            'follower.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'is_editable',
            'is_edited',
            'is_pinned',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'new_approval_status',
            'new_date_value',
            'new_dates',
            'new_dates.due_at',
            'new_dates.due_on',
            'new_dates.start_on',
            'new_enum_value',
            'new_enum_value.color',
            'new_enum_value.enabled',
            'new_enum_value.name',
            'new_multi_enum_values',
            'new_multi_enum_values.color',
            'new_multi_enum_values.enabled',
            'new_multi_enum_values.name',
            'new_name',
            'new_number_value',
            'new_people_value',
            'new_people_value.name',
            'new_resource_subtype',
            'new_section',
            'new_section.name',
            'new_text_value',
            'num_hearts',
            'num_likes',
            'old_approval_status',
            'old_date_value',
            'old_dates',
            'old_dates.due_at',
            'old_dates.due_on',
            'old_dates.start_on',
            'old_enum_value',
            'old_enum_value.color',
            'old_enum_value.enabled',
            'old_enum_value.name',
            'old_multi_enum_values',
            'old_multi_enum_values.color',
            'old_multi_enum_values.enabled',
            'old_multi_enum_values.name',
            'old_name',
            'old_number_value',
            'old_people_value',
            'old_people_value.name',
            'old_resource_subtype',
            'old_section',
            'old_section.name',
            'old_text_value',
            'previews',
            'previews.fallback',
            'previews.footer',
            'previews.header',
            'previews.header_link',
            'previews.html_text',
            'previews.text',
            'previews.title',
            'previews.title_link',
            'project',
            'project.name',
            'project.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'source',
            'sticker_name',
            'story',
            'story.anchor_gid',
            'story.comment_gid',
            'story.created_at',
            'story.created_by',
            'story.created_by.name',
            'story.resource_subtype',
            'story.text',
            'tag',
            'tag.name',
            'target',
            'target.created_by',
            'target.name',
            'target.resource_subtype',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
            'text',
            'type',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': StoryBaseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': StoryResponseSchema })['~standard'] },
})

export const deleteStoriesStoryGidHandler = defineHandler({
  param: { '~standard': type({ story_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'workspace?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'created_at' | 'followers' | 'followers.name' | 'name' | 'notes' | 'offset' | 'path' | 'permalink_url' | 'uri' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TagCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const postTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'created_at' | 'followers' | 'followers.name' | 'name' | 'notes' | 'permalink_url' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TagCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TagResponseSchema })['~standard'] },
})

export const getTagsTagGidHandler = defineHandler({
  param: { '~standard': type({ tag_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'created_at' | 'followers' | 'followers.name' | 'name' | 'notes' | 'permalink_url' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TagResponseSchema })['~standard'] },
})

export const putTagsTagGidHandler = defineHandler({
  param: { '~standard': type({ tag_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'color' | 'created_at' | 'followers' | 'followers.name' | 'name' | 'notes' | 'permalink_url' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TagBaseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TagResponseSchema })['~standard'] },
})

export const deleteTagsTagGidHandler = defineHandler({
  param: { '~standard': type({ tag_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTagsTagGidTasksHandler = defineHandler({
  param: { '~standard': type({ tag_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getTaskTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'project?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'created_by' | 'name' | 'offset' | 'path' | 'project' | 'template' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TaskTemplateCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getTaskTemplatesTaskTemplateGidHandler = defineHandler({
  param: { '~standard': type({ task_template_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created_at' | 'created_by' | 'name' | 'project' | 'template'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskTemplateResponseSchema })['~standard'] },
})

export const deleteTaskTemplatesTaskTemplateGidHandler = defineHandler({
  param: { '~standard': type({ task_template_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTaskTemplatesTaskTemplateGidInstantiateTaskHandler = defineHandler({
  param: { '~standard': type({ task_template_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'dates_rollup_progress',
            'dates_rollup_progress.total_tasks',
            'dates_rollup_progress.updated_tasks',
            'new_graph_export',
            'new_graph_export.completed_at',
            'new_graph_export.created_at',
            'new_graph_export.download_url',
            'new_portfolio',
            'new_portfolio.name',
            'new_portfolio.resource_subtype',
            'new_project',
            'new_project.name',
            'new_project.resource_subtype',
            'new_project_template',
            'new_project_template.name',
            'new_resource_export',
            'new_resource_export.completed_at',
            'new_resource_export.created_at',
            'new_resource_export.download_url',
            'new_task',
            'new_task.created_by',
            'new_task.name',
            'new_task.resource_subtype',
            'resource_subtype',
            'status',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskTemplateInstantiateTaskRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getUserTaskListsUserTaskListGidTasksHandler = defineHandler({
  param: { '~standard': type({ user_task_list_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'completed_since?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'actual_time_minutes',
            'approval_status',
            'assigned_by',
            'assigned_by.name',
            'assignee',
            'assignee.name',
            'assignee_section',
            'assignee_section.name',
            'assignee_status',
            'completed',
            'completed_at',
            'completed_by',
            'completed_by.name',
            'created_at',
            'created_by',
            'custom_fields',
            'custom_fields.asana_created_field',
            'custom_fields.created_by',
            'custom_fields.created_by.name',
            'custom_fields.currency_code',
            'custom_fields.custom_label',
            'custom_fields.custom_label_position',
            'custom_fields.date_value',
            'custom_fields.date_value.date',
            'custom_fields.date_value.date_time',
            'custom_fields.default_access_level',
            'custom_fields.description',
            'custom_fields.display_value',
            'custom_fields.enabled',
            'custom_fields.enum_options',
            'custom_fields.enum_options.color',
            'custom_fields.enum_options.enabled',
            'custom_fields.enum_options.name',
            'custom_fields.enum_value',
            'custom_fields.enum_value.color',
            'custom_fields.enum_value.enabled',
            'custom_fields.enum_value.name',
            'custom_fields.format',
            'custom_fields.has_notifications_enabled',
            'custom_fields.html_text_value',
            'custom_fields.id_prefix',
            'custom_fields.input_restrictions',
            'custom_fields.is_formula_field',
            'custom_fields.is_global_to_workspace',
            'custom_fields.is_lookup_field',
            'custom_fields.is_value_read_only',
            'custom_fields.multi_enum_values',
            'custom_fields.multi_enum_values.color',
            'custom_fields.multi_enum_values.enabled',
            'custom_fields.multi_enum_values.name',
            'custom_fields.name',
            'custom_fields.number_value',
            'custom_fields.people_value',
            'custom_fields.people_value.name',
            'custom_fields.precision',
            'custom_fields.privacy_setting',
            'custom_fields.reference_value',
            'custom_fields.reference_value.name',
            'custom_fields.representation_type',
            'custom_fields.resource_subtype',
            'custom_fields.text_value',
            'custom_fields.type',
            'custom_type',
            'custom_type.asana_created_type_identifier',
            'custom_type.name',
            'custom_type_status_option',
            'custom_type_status_option.name',
            'dependencies',
            'dependents',
            'due_at',
            'due_on',
            'effective_memberships',
            'external',
            'external.data',
            'followers',
            'followers.name',
            'has_subtasks_date_mismatch',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_notes',
            'is_rendered_as_separator',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'memberships',
            'memberships.project',
            'memberships.project.name',
            'memberships.project.resource_subtype',
            'memberships.section',
            'memberships.section.name',
            'modified_at',
            'name',
            'notes',
            'num_hearts',
            'num_likes',
            'num_subtasks',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permalink_url',
            'projects',
            'projects.name',
            'projects.resource_subtype',
            'resource_subtype',
            'start_at',
            'start_on',
            'tags',
            'tags.name',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskCompactSchema).array(), 'next_page?': NextPageSchema })[
      '~standard'
    ],
  },
})

export const getUserTaskListsUserTaskListGidHandler = defineHandler({
  param: { '~standard': type({ user_task_list_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'name' | 'owner' | 'workspace'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserTaskListCompactSchema })['~standard'] },
})

export const getTeamMembershipsTeamMembershipGidHandler = defineHandler({
  param: { '~standard': type({ team_membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'is_admin' | 'is_guest' | 'is_limited_access' | 'team' | 'team.name' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TeamMembershipCompactSchema })['~standard'] },
})

export const getTeamMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'team?': 'string',
      'user?': 'string',
      'workspace?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'is_admin' | 'is_guest' | 'is_limited_access' | 'offset' | 'path' | 'team' | 'team.name' | 'uri' | 'user' | 'user.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TeamMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getTimePeriodsTimePeriodGidHandler = defineHandler({
  param: { '~standard': type({ time_period_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'display_name' | 'end_on' | 'parent' | 'parent.display_name' | 'parent.end_on' | 'parent.period' | 'parent.start_on' | 'period' | 'start_on'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TimePeriodBaseSchema })['~standard'] },
})

export const getTimePeriodsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'start_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      workspace: 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'display_name' | 'end_on' | 'offset' | 'parent' | 'parent.display_name' | 'parent.end_on' | 'parent.period' | 'parent.start_on' | 'path' | 'period' | 'start_on' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TimePeriodCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getTimeTrackingCategoriesTimeTrackingCategoryGidHandler = defineHandler({
  param: { '~standard': type({ time_tracking_category_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'color' | 'is_archived' | 'name'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TimeTrackingCategoryResponseSchema })['~standard'] },
})

export const putTimeTrackingCategoriesTimeTrackingCategoryGidHandler = defineHandler({
  param: { '~standard': type({ time_tracking_category_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'color' | 'is_archived' | 'name'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TimeTrackingCategoryUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TimeTrackingCategoryResponseSchema })['~standard'] },
})

export const deleteTimeTrackingCategoriesTimeTrackingCategoryGidHandler = defineHandler({
  param: { '~standard': type({ time_tracking_category_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntriesHandler =
  defineHandler({
    param: { '~standard': type({ time_tracking_category_gid: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'attributable_to' | 'attributable_to.name' | 'attributable_to.resource_subtype' | 'categories' | 'categories.color' | 'categories.name' | 'created_by' | 'created_by.name' | 'duration_minutes' | 'entered_on' | 'offset' | 'path' | 'uri'",
          ).array(),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'data?': type(TimeTrackingEntryCompactSchema).array(),
        'next_page?': NextPageSchema,
      })['~standard'],
    },
  })

export const getTimeTrackingCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      workspace: 'string',
      'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'color' | 'is_archived' | 'name' | 'offset' | 'path' | 'uri'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TimeTrackingCategoryCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postTimeTrackingCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'color' | 'is_archived' | 'name'").array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TimeTrackingCategoryCreateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TimeTrackingCategoryResponseSchema })['~standard'] },
})

export const getTimeTrackingEntriesTimeTrackingEntryGidHandler = defineHandler({
  param: { '~standard': type({ time_tracking_entry_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'approval_status',
            'assignee',
            'assignee.name',
            'attributable_to',
            'attributable_to.name',
            'attributable_to.resource_subtype',
            'billable_status',
            'categories',
            'categories.color',
            'categories.name',
            'created_at',
            'created_by',
            'created_by.name',
            'description',
            'duration_minutes',
            'entered_on',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TimeTrackingEntryBaseSchema })['~standard'] },
})

export const putTimeTrackingEntriesTimeTrackingEntryGidHandler = defineHandler({
  param: { '~standard': type({ time_tracking_entry_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'approval_status',
            'assignee',
            'assignee.name',
            'attributable_to',
            'attributable_to.name',
            'attributable_to.resource_subtype',
            'billable_status',
            'categories',
            'categories.color',
            'categories.name',
            'created_at',
            'created_by',
            'created_by.name',
            'description',
            'duration_minutes',
            'entered_on',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': UpdateTimeTrackingEntryRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TimeTrackingEntryBaseSchema })['~standard'] },
})

export const deleteTimeTrackingEntriesTimeTrackingEntryGidHandler = defineHandler({
  param: { '~standard': type({ time_tracking_entry_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTimeTrackingEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'task?': 'string',
      'attributable_to?': 'string',
      'portfolio?': 'string',
      'user?': 'string',
      'assignee?': 'string',
      'workspace?': 'string',
      'entered_on_start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'entered_on_end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timesheet_approval_status?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'assignee' | 'assignee.name' | 'attributable_to' | 'attributable_to.name' | 'attributable_to.resource_subtype' | 'categories' | 'categories.color' | 'categories.name' | 'created_by' | 'created_by.name' | 'duration_minutes' | 'entered_on' | 'offset' | 'path' | 'uri'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TimeTrackingEntryCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const getTimesheetApprovalStatusesTimesheetApprovalStatusGidHandler = defineHandler({
  param: { '~standard': type({ timesheet_approval_status_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TimesheetApprovalStatusResponseSchema })['~standard'] },
})

export const putTimesheetApprovalStatusesTimesheetApprovalStatusGidHandler = defineHandler({
  param: { '~standard': type({ timesheet_approval_status_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': UpdateTimesheetApprovalStatusRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TimesheetApprovalStatusResponseSchema })['~standard'] },
})

export const getTimesheetApprovalStatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      workspace: 'string',
      'user?': 'string',
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'approval_statuses?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'approval_status' | 'created_at' | 'end_date' | 'offset' | 'path' | 'start_date' | 'uri' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(TimesheetApprovalStatusCompactSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postTimesheetApprovalStatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CreateTimesheetApprovalStatusRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TimesheetApprovalStatusResponseSchema })['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': 'string',
      workspace: 'string',
      'resource?': 'string',
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'active',
            'created_at',
            'delivery_retry_count',
            'failure_deletion_timestamp',
            'filters',
            'filters.action',
            'filters.fields',
            'filters.resource_subtype',
            'last_failure_at',
            'last_failure_content',
            'last_success_at',
            'next_attempt_after',
            'offset',
            'path',
            'resource',
            'resource.name',
            'target',
            'uri',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(WebhookResponseSchema).array(),
      'next_page?': NextPageSchema,
    })['~standard'],
  },
})

export const postWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'active' | 'created_at' | 'delivery_retry_count' | 'failure_deletion_timestamp' | 'filters' | 'filters.action' | 'filters.fields' | 'filters.resource_subtype' | 'last_failure_at' | 'last_failure_content' | 'last_success_at' | 'next_attempt_after' | 'resource' | 'resource.name' | 'target'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': WebhookRequestSchema })['~standard'] },
  response: {
    '~standard': type({
      'data?': WebhookResponseSchema,
      'X-Hook-Secret?': type('string').describe(
        'The secret to be used to verify future webhook event signatures.',
      ),
    })['~standard'],
  },
})

export const getWebhooksWebhookGidHandler = defineHandler({
  param: { '~standard': type({ webhook_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'active' | 'created_at' | 'delivery_retry_count' | 'failure_deletion_timestamp' | 'filters' | 'filters.action' | 'filters.fields' | 'filters.resource_subtype' | 'last_failure_at' | 'last_failure_content' | 'last_success_at' | 'next_attempt_after' | 'resource' | 'resource.name' | 'target'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': WebhookResponseSchema })['~standard'] },
})

export const putWebhooksWebhookGidHandler = defineHandler({
  param: { '~standard': type({ webhook_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'active' | 'created_at' | 'delivery_retry_count' | 'failure_deletion_timestamp' | 'filters' | 'filters.action' | 'filters.fields' | 'filters.resource_subtype' | 'last_failure_at' | 'last_failure_content' | 'last_success_at' | 'next_attempt_after' | 'resource' | 'resource.name' | 'target'",
        ).array(),
      ),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': WebhookUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': WebhookResponseSchema })['~standard'] },
})

export const deleteWebhooksWebhookGidHandler = defineHandler({
  param: { '~standard': type({ webhook_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getWorkspaceMembershipsWorkspaceMembershipGidHandler = defineHandler({
  param: { '~standard': type({ workspace_membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'created_at' | 'is_active' | 'is_admin' | 'is_guest' | 'is_view_only' | 'user' | 'user.name' | 'user_task_list' | 'user_task_list.name' | 'user_task_list.owner' | 'user_task_list.workspace' | 'vacation_dates' | 'vacation_dates.end_on' | 'vacation_dates.start_on' | 'workspace' | 'workspace.name'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': WorkspaceMembershipResponseSchema })['~standard'] },
})
