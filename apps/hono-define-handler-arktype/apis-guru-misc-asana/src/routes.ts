import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddCustomFieldSettingRequestSchema = type({
  custom_field: type('string').describe('The custom field to associate with this container.'),
  'insert_after?': type('string').describe(
    'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  'insert_before?': type('string').describe(
    'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  'is_important?': type('boolean').describe(
    'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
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

export const AsanaResourceSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the resource, as a string.'),
  'resource_type?': type('string').describe('The base type of this resource.'),
}).describe('A generic Asana Resource, containing a globally unique identifier.')

export type AsanaResource = typeof AsanaResourceSchema.infer

export const AsanaNamedResourceSchema = type(AsanaResourceSchema).and(
  type({ 'name?': type('string').describe('The name of the object.') }),
)

export type AsanaNamedResource = typeof AsanaNamedResourceSchema.infer

export const AttachmentCompactSchema = type(AsanaResourceSchema).and(
  type({
    'name?': type('string').describe('The name of the file.'),
    'resource_subtype?': type('string').describe(
      'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
    ),
  }).describe(
    'An *attachment* object represents any file attached to a task in Asana, whether it’s an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.',
  ),
)

export type AttachmentCompact = typeof AttachmentCompactSchema.infer

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = typeof AttachmentBaseSchema.infer

export const AttachmentRequestSchema = type({
  'connect_to_app?': type('boolean').describe(
    '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
  ),
  'file?': type('File').describe('Required for `asana` attachments.\n'),
  'name?': type('string').describe(
    'The name of the external resource being attached. Required for attachments of type `external`.\n',
  ),
  'parent?': type('string').describe(
    'Required identifier of the parent task, project, or project_brief, as a string.\n',
  ),
  'resource_subtype?': type(
    "'asana' | 'dropbox' | 'gdrive' | 'onedrive' | 'box' | 'vimeo' | 'external'",
  ).describe(
    'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
  ),
  'url?': type('string').describe(
    'The URL of the external resource being attached. Required for attachments of type `external`.\n',
  ),
})

export type AttachmentRequest = typeof AttachmentRequestSchema.infer

export const TaskCompactSchema = type(AsanaResourceSchema).and(
  type({
    'name?': type('string').describe('The name of the task.'),
    'resource_subtype?': type("'default_task' | 'milestone' | 'section' | 'approval'").describe(
      'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
    ),
  }).describe('The *task* is the basic object around which many operations in Asana are centered.'),
)

export type TaskCompact = typeof TaskCompactSchema.infer

export const AttachmentResponseSchema = type(AttachmentCompactSchema).and(
  type({
    'connected_to_app?': type('boolean').describe(
      'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
    ),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'download_url?': type('string.url | null').describe(
      'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
    ),
    'host?': type('string').describe(
      'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `box`, and `vimeo`.',
    ),
    'parent?': type(TaskCompactSchema).and(
      type({
        'resource_subtype?': type('string | null').describe(
          'The resource subtype of the parent resource that the filter applies to.',
        ),
      }).describe('The task this attachment is attached to.'),
    ),
    'permanent_url?': type('string.url | null').describe(''),
    'size?': type('number.integer').describe(
      'The size of the attachment in bytes. Only present when the `resource_subtype` is `asana`.',
    ),
    'view_url?': type('string.url | null').describe(
      'The URL where the attachment can be viewed, which may be friendlier to users in a browser than just directing them to a raw file. May be null if no view URL exists for the service.',
    ),
  }),
)

export type AttachmentResponse = typeof AttachmentResponseSchema.infer

export const AuditLogEventActorSchema = type({
  'actor_type?': type(
    "'user' | 'asana' | 'asana_support' | 'anonymous' | 'external_administrator'",
  ).describe(
    'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, or `external_administrator`.',
  ),
  'email?': type('string').describe('The email of the actor, if it is a user.'),
  'gid?': type('string').describe('Globally unique identifier of the actor, if it is a user.'),
  'name?': type('string').describe('The name of the actor, if it is a user.'),
}).describe('The entity that triggered the event. Will typically be a user.')

export type AuditLogEventActor = typeof AuditLogEventActorSchema.infer

export const AuditLogEventContextSchema = type({
  'api_authentication_method?': type(
    "'cookie' | 'oauth' | 'personal_access_token' | 'service_account'",
  ).describe(
    'The authentication method used in the context of an API request.\nOnly present if the `context_type` is `api`. Can be one of `cookie`, `oauth`, `personal_access_token`, or `service_account`.',
  ),
  'client_ip_address?': type('string').describe(
    'The IP address of the client that initiated the event, if applicable.',
  ),
  'context_type?': type(
    "'web' | 'desktop' | 'mobile' | 'asana_support' | 'asana' | 'email' | 'api'",
  ).describe(
    'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
  ),
  'oauth_app_name?': type('string').describe(
    'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
  ),
  'user_agent?': type('string').describe(
    'The user agent of the client that initiated the event, if applicable.',
  ),
}).describe('The context from which this event originated.')

export type AuditLogEventContext = typeof AuditLogEventContextSchema.infer

export const AuditLogEventDetailsSchema = type({}).describe(
  'Event specific details. The schema will vary depending on the `event_type`.',
)

export type AuditLogEventDetails = typeof AuditLogEventDetailsSchema.infer

export const AuditLogEventResourceSchema = type({
  'email?': type('string').describe('The email of the resource, if applicable.'),
  'gid?': type('string').describe('Globally unique identifier of the resource.'),
  'name?': type('string').describe('The name of the resource.'),
  'resource_subtype?': type('string').describe(
    'The subtype of resource. Most resources will not have a subtype.',
  ),
  'resource_type?': type('string').describe('The type of resource.'),
}).describe('The primary object that was affected by this event.')

export type AuditLogEventResource = typeof AuditLogEventResourceSchema.infer

export const AuditLogEventSchema = type({
  'actor?': AuditLogEventActorSchema,
  'context?': AuditLogEventContextSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the event was created.'),
  'details?': AuditLogEventDetailsSchema,
  'event_category?': type('string').describe('The category that this `event_type` belongs to.'),
  'event_type?': type('string').describe('The type of the event.'),
  'gid?': type('string').describe(
    'Globally unique identifier of the `AuditLogEvent`, as a string.',
  ),
  'resource?': AuditLogEventResourceSchema,
}).describe(
  'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/supported-auditlogevents) for more details.',
)

export type AuditLogEvent = typeof AuditLogEventSchema.infer

export const BatchRequestActionSchema = type({
  'data?': type({}).describe(
    'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
  ),
  method: type("'get' | 'post' | 'put' | 'delete' | 'patch' | 'head'").describe(
    'The HTTP method you wish to emulate for the action.',
  ),
  'options?': type({
    'fields?': type('string[]').describe('The fields to retrieve in the request.'),
    'limit?': type('number.integer').describe('Pagination limit for the request.'),
    'offset?': type('number.integer').describe('Pagination offset for the request.'),
  }).describe(
    'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
  ),
  relative_path: type('string').describe(
    'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
  ),
}).describe('An action object for use in a batch request.')

export type BatchRequestAction = typeof BatchRequestActionSchema.infer

export const BatchRequestSchema = type({
  'actions?': type(BatchRequestActionSchema).array(),
}).describe('A request object for use in a batch request.')

export type BatchRequest = typeof BatchRequestSchema.infer

export const BatchResponseSchema = type({
  'body?': type({}).describe('The JSON body that the invoked endpoint returned.'),
  'headers?': type({}).describe(
    'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
  ),
  'status_code?': type('number.integer').describe(
    'The HTTP status code that the invoked endpoint returned.',
  ),
}).describe('A response object returned from a batch request.')

export type BatchResponse = typeof BatchResponseSchema.infer

export const EnumOptionSchema = type(AsanaResourceSchema).and(
  type({
    'color?': type('string').describe('The color of the enum option. Defaults to ‘none’.'),
    'enabled?': type('boolean').describe(
      'Whether or not the enum option is a selectable value for the custom field.',
    ),
    'name?': type('string').describe('The name of the enum option.'),
  }).describe(
    'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
  ),
)

export type EnumOption = typeof EnumOptionSchema.infer

export const CustomFieldCompactSchema = type(AsanaResourceSchema).and(
  type({
    'date_value?': type({
      'date?': type('string').describe('A string representing the date in YYYY-MM-DD format.'),
      'date_time?': type('string').describe(
        'A string representing the date in ISO 8601 format. If no time value is selected, the value of `date-time` will be `null`.',
      ),
    }).describe(
      '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
    ),
    'display_value?': type('string | null').describe(
      "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
    ),
    'enabled?': type('boolean').describe(
      '*Conditional*. Determines if the custom field is enabled or not.',
    ),
    'enum_options?': type(EnumOptionSchema)
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
      ),
    'enum_value?': type(EnumOptionSchema).and(
      type({}).describe(
        '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
      ),
    ),
    'multi_enum_values?': type(EnumOptionSchema)
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
      ),
    'name?': type('string').describe('The name of the custom field.'),
    'number_value?': type('number').describe(
      '*Conditional*. This number is the value of a `number` custom field.',
    ),
    'resource_subtype?': type(
      "'text' | 'enum' | 'multi_enum' | 'number' | 'date' | 'people'",
    ).describe('The type of the custom field. Must be one of the given values.\n'),
    'text_value?': type('string').describe(
      '*Conditional*. This string is the value of a `text` custom field.',
    ),
    'type?': type("'text' | 'enum' | 'multi_enum' | 'number'").describe(
      '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
    ),
  }).describe(
    'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [Custom Fields](/docs/asana-custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
  ),
)

export type CustomFieldCompact = typeof CustomFieldCompactSchema.infer

export const CustomFieldBaseSchema = type(CustomFieldCompactSchema).and(
  type({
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
    'currency_code?': type('string | null').describe(
      'ISO 4217 currency code to format this custom field. This will be null if the `format` is not `currency`.',
    ),
    'custom_label?': type('string | null').describe(
      'This is the string that appears next to the custom field value. This will be null if the `format` is not `custom`.',
    ),
    'custom_label_position?': type("'prefix' | 'suffix'").describe(
      'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
    ),
    'description?': type('string').describe(
      '[Opt In](/docs/input-output-options). The description of the custom field.',
    ),
    'enum_options?': type(EnumOptionSchema)
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
      ),
    'format?': type("'currency' | 'identifier' | 'percentage' | 'custom' | 'none'").describe(
      'The format of this custom field.',
    ),
    'has_notifications_enabled?': type('boolean').describe(
      '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
    ),
    'is_global_to_workspace?': type('boolean').describe(
      'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
    ),
    'precision?': type('number.integer').describe(
      'Only relevant for custom fields of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
    ),
  }),
)

export type CustomFieldBase = typeof CustomFieldBaseSchema.infer

export const CustomFieldRequestSchema = type(CustomFieldBaseSchema).and(
  type({
    'people_value?': type(type('string').describe('The GID of a user.'))
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
      ),
    workspace: type('string').describe('*Create-Only* The workspace to create a custom field in.'),
  }),
)

export type CustomFieldRequest = typeof CustomFieldRequestSchema.infer

export const UserCompactSchema = type(AsanaResourceSchema).and(
  type({
    'name?': type('string').describe(
      '*Read-only except when same user as requester*. The user’s name.',
    ),
  }).describe(
    'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
  ),
)

export type UserCompact = typeof UserCompactSchema.infer

export const CustomFieldResponseSchema = type(CustomFieldBaseSchema).and(
  type({
    'created_by?': type(UserCompactSchema).or('null'),
    'people_value?': type(UserCompactSchema)
      .array()
      .describe(
        '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/docs/user-compact) objects reflects the values of a `people` custom field.',
      ),
  }),
)

export type CustomFieldResponse = typeof CustomFieldResponseSchema.infer

export const CustomFieldSettingCompactSchema = type(AsanaResourceSchema).and(
  type({}).describe(
    'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
  ),
)

export type CustomFieldSettingCompact = typeof CustomFieldSettingCompactSchema.infer

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = typeof CustomFieldSettingBaseSchema.infer

export const ProjectCompactSchema = type(AsanaResourceSchema).and(
  type({
    'name?': type('string').describe(
      'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
    ),
  }).describe(
    'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
  ),
)

export type ProjectCompact = typeof ProjectCompactSchema.infer

export const CustomFieldSettingResponseSchema = type(CustomFieldSettingCompactSchema).and(
  type({
    'custom_field?': type(CustomFieldResponseSchema).and(
      type({}).describe('The custom field that is applied to the `parent`.'),
    ),
    'is_important?': type('boolean').describe(
      '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a project or portfolio.',
    ),
    'parent?': type(ProjectCompactSchema).and(
      type({}).describe(
        'The parent to which the custom field is applied. This can be a project or portfolio and indicates that the tasks or projects that the parent contains may be given custom field values for this custom field.',
      ),
    ),
    'project?': type(ProjectCompactSchema).and(
      type({}).describe(
        '*Deprecated: new integrations should prefer the `parent` field.* The id of the project that this custom field settings refers to.',
      ),
    ),
  }),
)

export type CustomFieldSettingResponse = typeof CustomFieldSettingResponseSchema.infer

export const DateVariableCompactSchema = type({
  'description?': type('string').describe(
    'The description of what the date variable is used for when instantiating a project.',
  ),
  'gid?': type('string').describe(
    'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
  ),
  'name?': type('string').describe('The name of the date variable.'),
})

export type DateVariableCompact = typeof DateVariableCompactSchema.infer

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

export const EmptyResponseSchema = type({}).describe(
  'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
)

export type EmptyResponse = typeof EmptyResponseSchema.infer

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = typeof EnumOptionBaseSchema.infer

export const EnumOptionInsertRequestSchema = type({
  'after_enum_option?': type('string').describe(
    'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
  ),
  'before_enum_option?': type('string').describe(
    'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
  ),
  enum_option: type('string').describe('The gid of the enum option to relocate.'),
})

export type EnumOptionInsertRequest = typeof EnumOptionInsertRequestSchema.infer

export const EnumOptionRequestSchema = type(EnumOptionSchema).and(
  type({
    'insert_after?': type('string').describe(
      'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
    ),
    'insert_before?': type('string').describe(
      'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
    ),
  }),
)

export type EnumOptionRequest = typeof EnumOptionRequestSchema.infer

export const ErrorSchema = type({
  'help?': type('string').describe(
    'Additional information directing developers to resources on how to address and fix the problem, if available.',
  ),
  'message?': type('string').describe(
    'Message providing more detail about the error that occurred, if available.',
  ),
  'phrase?': type('string').describe(
    '*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana’s logs.',
  ),
})

export type Error = typeof ErrorSchema.infer

export const ErrorResponseSchema = type({ 'errors?': type(ErrorSchema).array() }).describe(
  'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
)

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const EventResponseSchema = type({
  'action?': type('string').describe(
    'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
  ),
  'change?': type({
    'action?': type('string').describe(
      'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
    ),
    'added_value?': type('unknown').describe(
      "*Conditional.* This property is only present when the **field's** `action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
    ),
    'field?': type('string').describe('The name of the field that has changed in the resource.'),
    'new_value?': type('unknown').describe(
      "*Conditional.* This property is only present when the **field's** `action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
    ),
    'removed_value?': type('unknown').describe(
      "*Conditional.* This property is only present when the **field's** `action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
    ),
  }).describe(
    'Information about the type of change that has occurred. This field is only present when the value of the property `action`, describing the action taken on the **resource**, is `changed`.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the event occurred.'),
  'parent?': type(AsanaNamedResourceSchema).and(
    type('unknown').describe(
      'For added/removed events, the parent object that resource was added to or removed from. The parent will be `null` for other event types.',
    ),
  ),
  'resource?': type(AsanaNamedResourceSchema).and(
    type('unknown').describe(
      'The resource which has triggered the event by being modified in some way.',
    ),
  ),
  'type?': type('string').describe(
    '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
  ),
  'user?': type(UserCompactSchema).and(
    type('unknown').describe('The user who triggered the event.'),
  ),
}).describe(
  "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event’s user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
)

export type EventResponse = typeof EventResponseSchema.infer

export const GoalAddSubgoalRequestSchema = type({
  'insert_after?': type('string').describe(
    'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  'insert_before?': type('string').describe(
    'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  subgoal: type('string').describe('The goal gid to add as subgoal to a parent goal'),
})

export type GoalAddSubgoalRequest = typeof GoalAddSubgoalRequestSchema.infer

export const GoalAddSupportingRelationshipRequestSchema = type({
  'contribution_weight?': type('number').describe(
    "The weight that the supporting resource's progress will contribute to the supported goal's progress. This can only be 0 or 1.",
  ),
  'insert_after?': type('string').describe(
    'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
  ),
  'insert_before?': type('string').describe(
    'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
  ),
  supporting_resource: type('string').describe(
    'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, or portfolio.',
  ),
})

export type GoalAddSupportingRelationshipRequest =
  typeof GoalAddSupportingRelationshipRequestSchema.infer

export const GoalAddSupportingWorkRequestSchema = type({
  supporting_work: type('string').describe(
    'The project/portfolio gid to add as supporting work for a goal',
  ),
})

export type GoalAddSupportingWorkRequest = typeof GoalAddSupportingWorkRequestSchema.infer

export const GoalBaseSchema = type(AsanaResourceSchema).and(
  type({
    'due_on?': type('string | null').describe(
      'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
    ),
    'html_notes?': type('string').describe('The notes of the goal with formatting as HTML.'),
    'is_workspace_level?': type('boolean').describe(
      '*Conditional*. This property is only present when the `workspace` provided is an organization. Whether the goal belongs to the `workspace` (and is listed as part of the workspace’s goals) or not. If it isn’t a workspace-level goal, it is a team-level goal, and is associated with the goal’s team.',
    ),
    'liked?': type('boolean').describe(
      'True if the goal is liked by the authorized user, false if not.',
    ),
    'name?': type('string').describe('The name of the goal.'),
    'notes?': type('string').describe(
      'Free-form textual information associated with the goal (i.e. its description).',
    ),
    'start_on?': type('string | null').describe(
      'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
    ),
    'status?': type('string | null').describe(
      'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
    ),
  }),
)

export type GoalBase = typeof GoalBaseSchema.infer

export const GoalCompactSchema = type(AsanaResourceSchema).and(
  type({
    'name?': type('string').describe('The name of the goal.'),
    'owner?': type(UserCompactSchema).and(type(type({})).or('null')),
  }),
)

export type GoalCompact = typeof GoalCompactSchema.infer

export const GoalMembershipCompactSchema = type(AsanaResourceSchema).and(
  type({
    'is_commenter?': type('boolean').describe('Describes if the user is comment only in goal.'),
    'is_editor?': type('boolean').describe('Describes if the user is editor in goal.'),
    'member?': UserCompactSchema,
  }).describe("This object represents a user's connection to a goal."),
)

export type GoalMembershipCompact = typeof GoalMembershipCompactSchema.infer

export const GoalMembershipBaseSchema = GoalMembershipCompactSchema

export type GoalMembershipBase = typeof GoalMembershipBaseSchema.infer

export const GoalMembershipResponseSchema = GoalMembershipCompactSchema

export type GoalMembershipResponse = typeof GoalMembershipResponseSchema.infer

export const GoalMetricBaseSchema = type(AsanaResourceSchema).and(
  type({
    'currency_code?': type('string | null').describe(
      'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
    ),
    'current_display_value?': type('string').describe(
      'This string is the current value of a goal metric of type string.',
    ),
    'current_number_value?': type('number').describe(
      'This number is the current value of a goal metric of type number.',
    ),
    'initial_number_value?': type('number').describe(
      'This number is the start value of a goal metric of type number.',
    ),
    'precision?': type('number.integer').describe(
      '*Conditional*. Only relevant for goal metrics of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
    ),
    'progress_source?': type(
      "'manual' | 'subgoal_progress' | 'project_task_completion' | 'project_milestone_completion' | 'external'",
    ).describe(
      "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals or projects, or managed by an integration with an external data source, such as Salesforce.",
    ),
    'resource_subtype?': type("'number'").describe(
      'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
    ),
    'target_number_value?': type('number').describe(
      'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
    ),
    'unit?': type("'none' | 'currency' | 'percentage'").describe(
      'A supported unit of measure for the goal metric, or none.',
    ),
  }),
)

export type GoalMetricBase = typeof GoalMetricBaseSchema.infer

export const GoalMetricCurrentValueRequestSchema = type(AsanaResourceSchema).and(
  type({
    'current_number_value?': type('number').describe(
      '*Conditional*. This number is the current value of a goal metric of type number.',
    ),
  }),
)

export type GoalMetricCurrentValueRequest = typeof GoalMetricCurrentValueRequestSchema.infer

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = typeof GoalMetricRequestSchema.infer

export const GoalRelationshipCompactSchema = type(AsanaResourceSchema).and(
  type({
    'contribution_weight?': type('number').describe(
      "The weight that the supporting resource's progress contributes to the supported goal's progress. This can only be 0 or 1.",
    ),
    'resource_subtype?': type("'subgoal' | 'supporting_work'").describe(
      'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
    ),
    'supporting_resource?': type(ProjectCompactSchema).and(
      type({}).describe(
        'The supporting resource that supports the goal. This can be either a project, portfolio, or goal.',
      ),
    ),
  }).describe(
    'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, or a portfolio.',
  ),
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

export const GoalRemoveSubgoalRequestSchema = type({
  subgoal: type('string').describe('The goal gid to remove as subgoal from the parent goal'),
})

export type GoalRemoveSubgoalRequest = typeof GoalRemoveSubgoalRequestSchema.infer

export const GoalRemoveSupportingRelationshipRequestSchema = type({
  supporting_resource: type('string').describe(
    'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, or portfolio.',
  ),
})

export type GoalRemoveSupportingRelationshipRequest =
  typeof GoalRemoveSupportingRelationshipRequestSchema.infer

export const GoalRequestSchema = type(GoalBaseSchema).and(
  type({
    'followers?': type(type('string').describe('The `gid` of a user.')).array(),
    'owner?': type('string | null').describe('The `gid` of a user.'),
    'team?': type('string | null').describe(
      '*Conditional*. This property is only present when the `workspace` provided is an organization.',
    ),
    'time_period?': type('string | null').describe('The `gid` of a time period.'),
    'workspace?': type('string').describe('The `gid` of a workspace.'),
  }),
)

export type GoalRequest = typeof GoalRequestSchema.infer

export const StatusUpdateCompactSchema = type(AsanaResourceSchema).and(
  type({
    'resource_subtype?': type(
      "'project_status_update' | 'portfolio_status_update' | 'goal_status_update'",
    ).describe(
      'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
    ),
    'title?': type('string').describe('The title of the status update.'),
  }).describe(
    "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the project.",
  ),
)

export type StatusUpdateCompact = typeof StatusUpdateCompactSchema.infer

export const LikeSchema = type({
  'gid?': type('string').describe('Globally unique identifier of the object, as a string.'),
  'user?': UserCompactSchema,
}).describe("An object to represent a user's like.")

export type Like = typeof LikeSchema.infer

export const TeamCompactSchema = type(AsanaResourceSchema).and(
  type({ 'name?': type('string').describe('The name of the team.') }).describe(
    'A *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
  ),
)

export type TeamCompact = typeof TeamCompactSchema.infer

export const TimePeriodCompactSchema = type(AsanaResourceSchema).and(
  type({
    'display_name?': type('string').describe(
      'A string representing the cadence code and the fiscal year.',
    ),
    'end_on?': type('string').describe(
      'The localized end date of the time period in `YYYY-MM-DD` format.',
    ),
    'period?': type("'FY' | 'H1' | 'H2' | 'Q1' | 'Q2' | 'Q3' | 'Q4'").describe(
      'The cadence and index of the time period. The value is one of: `FY`, `H1`, `H2`, `Q1`, `Q2`, `Q3`, or `Q4`.',
    ),
    'start_on?': type('string').describe(
      'The localized start date of the time period in `YYYY-MM-DD` format.',
    ),
  }),
)

export type TimePeriodCompact = typeof TimePeriodCompactSchema.infer

export const WorkspaceCompactSchema = type(AsanaResourceSchema).and(
  type({ 'name?': type('string').describe('The name of the workspace.') }).describe(
    'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
  ),
)

export type WorkspaceCompact = typeof WorkspaceCompactSchema.infer

export const GoalResponseSchema = type(GoalBaseSchema).and(
  type({
    'current_status_update?': type(StatusUpdateCompactSchema)
      .or('null')
      .describe('The latest `status_update` posted to this goal.'),
    'followers?': type(UserCompactSchema)
      .array()
      .describe('Array of users who are members of this goal.'),
    'likes?': type(LikeSchema)
      .array()
      .describe('Array of likes for users who have liked this goal.'),
    'metric?': type(GoalMetricBaseSchema).and(
      type(
        type({
          'can_manage?': type('boolean').describe(
            '*Conditional*. Only relevant for `progress_source` of type `external`. This boolean indicates whether the requester has the ability to update the current value of this metric. This returns `true` if the external metric was created by the requester, `false` otherwise.',
          ),
        }),
      ).or('null'),
    ),
    'num_likes?': type('number.integer').describe('The number of users who have liked this goal.'),
    'owner?': type(UserCompactSchema).and(type(type({})).or('null')),
    'team?': type(TeamCompactSchema)
      .and(type(type({})).or('null'))
      .describe(
        '*Conditional*. This property is only present when the `workspace` provided is an organization.',
      ),
    'time_period?': type(TimePeriodCompactSchema).and(type(type({})).or('null')),
    'workspace?': type(WorkspaceCompactSchema).and(type({})),
  }),
)

export type GoalResponse = typeof GoalResponseSchema.infer

export const ProjectTemplateCompactSchema = type(AsanaResourceSchema).and(
  type({ 'name?': type('string').describe('Name of the project template.') }).describe(
    'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
  ),
)

export type ProjectTemplateCompact = typeof ProjectTemplateCompactSchema.infer

export const JobCompactSchema = type(AsanaResourceSchema).and(
  type({
    'new_project?': ProjectCompactSchema,
    'new_project_template?': ProjectTemplateCompactSchema,
    'new_task?': TaskCompactSchema,
    'resource_subtype?': type('string').describe(
      'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
    ),
    'status?': type("'not_started' | 'in_progress' | 'succeeded' | 'failed'").describe(
      'The current status of this job. The value is one of: `not_started`, `in_progress`, `succeeded`, or `failed`.',
    ),
  }).describe('A *job* is an object representing a process that handles asynchronous work.'),
)

export type JobCompact = typeof JobCompactSchema.infer

export const JobBaseSchema = JobCompactSchema

export type JobBase = typeof JobBaseSchema.infer

export const JobResponseSchema = JobCompactSchema

export type JobResponse = typeof JobResponseSchema.infer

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

export const OrganizationExportCompactSchema = type(AsanaResourceSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'download_url?': type('string.url | null').describe(
      'Download this URL to retreive the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
    ),
    'organization?': WorkspaceCompactSchema,
    'state?': type("'pending' | 'started' | 'finished' | 'error'").describe(
      'The current state of the export.',
    ),
  }).describe(
    'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
  ),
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
  'insert_after?': type('string').describe(
    'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  'insert_before?': type('string').describe(
    'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
  ),
  item: type('string').describe('The item to add to the portfolio.'),
})

export type PortfolioAddItemRequest = typeof PortfolioAddItemRequestSchema.infer

export const PortfolioCompactSchema = type(AsanaResourceSchema).and(
  type({ 'name?': type('string').describe('The name of the portfolio.') }).describe(
    'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/docs/asana-project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 500 items and, like projects, a max of 20 custom fields.',
  ),
)

export type PortfolioCompact = typeof PortfolioCompactSchema.infer

export const PortfolioBaseSchema = type(PortfolioCompactSchema).and(
  type({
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
  }),
)

export type PortfolioBase = typeof PortfolioBaseSchema.infer

export const PortfolioMembershipCompactSchema = type(AsanaResourceSchema).and(
  type({
    'portfolio?': PortfolioCompactSchema.describe(
      '[Opt In](/docs/input-output-options). The portfolio the user is a member of.',
    ),
    'user?': UserCompactSchema,
  }).describe('This object determines if a user is a member of a portfolio.'),
)

export type PortfolioMembershipCompact = typeof PortfolioMembershipCompactSchema.infer

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = typeof PortfolioMembershipBaseSchema.infer

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = typeof PortfolioMembershipResponseSchema.infer

export const PortfolioRemoveItemRequestSchema = type({
  item: type('string').describe('The item to remove from the portfolio.'),
})

export type PortfolioRemoveItemRequest = typeof PortfolioRemoveItemRequestSchema.infer

export const PortfolioRequestSchema = type(PortfolioBaseSchema).and(
  type({
    'members?': type(type('string').describe('Gid of an object.'))
      .array()
      .describe(
        'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
      ),
    'public?': type('boolean').describe(
      'True if the portfolio is public to its workspace members.',
    ),
    'workspace?': type('string').describe('Gid of an object.'),
  }),
)

export type PortfolioRequest = typeof PortfolioRequestSchema.infer

export const PortfolioResponseSchema = type(PortfolioBaseSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'created_by?': UserCompactSchema,
    'current_status_update?': type(StatusUpdateCompactSchema)
      .or('null')
      .describe('The latest `status_update` posted to this portfolio.'),
    'custom_field_settings?': type(CustomFieldSettingResponseSchema)
      .array()
      .describe('Array of custom field settings applied to the portfolio.'),
    'custom_fields?': type(CustomFieldCompactSchema).array().describe('Array of Custom Fields.'),
    'due_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The localized day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
      ),
    'members?': type(UserCompactSchema).array(),
    'owner?': UserCompactSchema,
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'public?': type('boolean').describe(
      'True if the portfolio is public to its workspace members.',
    ),
    'start_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'The day on which work for this portfolio begins, or null if the portfolio has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
      ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        '*Create-only*. The workspace or organization that the portfolio belongs to.',
      ),
    ),
  }),
)

export type PortfolioResponse = typeof PortfolioResponseSchema.infer

export const PreviewSchema = type({
  'fallback?': type('string').describe(
    'Some fallback text to display if unable to display the full preview.',
  ),
  'footer?': type('string').describe('Text to display in the footer.'),
  'header?': type('string').describe('Text to display in the header.'),
  'header_link?': type('string').describe('Where the header will link to.'),
  'html_text?': type('string').describe('HTML formatted text for the body of the preview.'),
  'text?': type('string').describe('Text for the body of the preview.'),
  'title?': type('string').describe('Text to display as the title.'),
  'title_link?': type('string').describe('Where to title will link to.'),
}).describe(
  'A collection of rich text that will be displayed as a preview to another app.\n\nThis is read-only except for a small group of whitelisted apps.',
)

export type Preview = typeof PreviewSchema.infer

export const ProjectStatusCompactSchema = type(AsanaResourceSchema).and(
  type({ 'title?': type('string').describe('The title of the project status update.') }).describe(
    '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
  ),
)

export type ProjectStatusCompact = typeof ProjectStatusCompactSchema.infer

export const ProjectStatusBaseSchema = type(ProjectStatusCompactSchema).and(
  type({
    color: type("'green' | 'yellow' | 'red' | 'blue'").describe(
      'The color associated with the status update.',
    ),
    'html_text?': type('string').describe(
      '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
    ),
    text: type('string').describe('The text content of the status update.'),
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
      ),
    )
      .or('null')
      .describe('Color of the project.'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'current_status?': type(ProjectStatusResponseSchema)
      .or('null')
      .describe(
        '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
      ),
    'current_status_update?': type(StatusUpdateCompactSchema)
      .or('null')
      .describe('The latest `status_update` posted to this project.'),
    'custom_field_settings?': type(CustomFieldSettingResponseSchema)
      .array()
      .describe('Array of Custom Field Settings (in compact form).'),
    'default_view?': type("'list' | 'board' | 'calendar' | 'timeline'").describe(
      'The default view (list, board, calendar, or timeline) of a project.',
    ),
    'due_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('*Deprecated: new integrations should prefer the `due_on` field.*'),
    'due_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The day on which this project is due. This takes a date with format YYYY-MM-DD.'),
    'html_notes?': type('string').describe(
      '[Opt In](/docs/input-output-options). The notes of the project with formatting as HTML.',
    ),
    'is_template?': type('boolean').describe(
      '[Opt In](/docs/input-output-options). *Deprecated - please use a project template endpoint instead (more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432)).* Determines if the project is a template.',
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
    'public?': type('boolean').describe('True if the project is public to its team.'),
    'start_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'The day on which work for this project begins, or null if the project has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
      ),
    'workspace?': type(WorkspaceCompactSchema).and(
      type({}).describe(
        '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time.',
      ),
    ),
  }),
)

export type ProjectBase = typeof ProjectBaseSchema.infer

export const ProjectBriefCompactSchema = type(AsanaResourceSchema).and(
  type({}).describe(
    'A *Project Brief* allows you to explain the what and why of the project to your team.',
  ),
)

export type ProjectBriefCompact = typeof ProjectBriefCompactSchema.infer

export const ProjectBriefBaseSchema = type(ProjectBriefCompactSchema).and(
  type({
    'html_text?': type('string').describe('HTML formatted text for the project brief.'),
    'title?': type('string').describe('The title of the project brief.'),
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
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'project?': type(ProjectCompactSchema).and(
      type({}).describe('The project with which this project brief is associated.'),
    ),
    'text?': type('string').describe(
      '[Opt In](/docs/input-output-options). The plain text of the project brief.',
    ),
  }),
)

export type ProjectBriefResponse = typeof ProjectBriefResponseSchema.infer

export const ProjectDuplicateRequestSchema = type({
  'include?': type(
    "'members' | 'notes' | 'forms' | 'task_notes' | 'task_assignee' | 'task_subtasks' | 'task_attachments' | 'task_dates' | 'task_dependencies' | 'task_followers' | 'task_tags' | 'task_projects'",
  ).describe('The elements that will be duplicated to the new project. Tasks are always included.'),
  name: type('string').describe('The name of the new project.'),
  'schedule_dates?': type({
    'due_on?': type('string').describe(
      'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
    ),
    should_skip_weekends: type('boolean').describe(
      'Determines if the auto-shifted dates should skip weekends.',
    ),
    'start_on?': type('string').describe(
      'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
    ),
  }).describe(
    'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires either `start_on` or `due_on`, but not both.',
  ),
  'team?': type('string').describe(
    'Sets the team of the new project. If team is not defined, the new project will be in the same team as the the original project.',
  ),
})

export type ProjectDuplicateRequest = typeof ProjectDuplicateRequestSchema.infer

export const ProjectMembershipCompactSchema = type(AsanaResourceSchema).and(
  type({ 'user?': UserCompactSchema }).describe(
    'With the introduction of “comment-only” projects in Asana, a user’s membership in a project comes with associated permissions. These permissions (whether a user has full access to the project or comment-only access) are accessible through the project memberships endpoints described here.',
  ),
)

export type ProjectMembershipCompact = typeof ProjectMembershipCompactSchema.infer

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = typeof ProjectMembershipBaseSchema.infer

export const ProjectMembershipResponseSchema = type(ProjectMembershipCompactSchema).and(
  type({
    'project?': ProjectCompactSchema.describe(
      '[Opt In](/docs/input-output-options). The project the user is a member of.',
    ),
    'write_access?': type("'full_write' | 'comment_only'").describe(
      'Whether the user has full access to the project or has comment-only access.',
    ),
  }),
)

export type ProjectMembershipResponse = typeof ProjectMembershipResponseSchema.infer

export const ProjectRequestSchema = type(ProjectBaseSchema).and(
  type({
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (Can be text, number, etc.)',
      ),
    }).describe(
      'An object where each key is a Custom Field GID and each value is an enum GID, string, number, or object.',
    ),
    'followers?': type('string').describe(
      '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
    ),
    'owner?': type('string | null').describe('The current owner of the project, may be null.'),
    'team?': type('string').describe('The team that this project is shared with.'),
  }),
)

export type ProjectRequest = typeof ProjectRequestSchema.infer

export const ProjectResponseSchema = type(ProjectBaseSchema).and(
  type({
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
    'completed_by?': type(UserCompactSchema)
      .or('null')
      .describe(
        'The user that marked this project complete, or null if the project is not completed.',
      ),
    'created_from_template?': type(ProjectTemplateCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          '[Opt In](/docs/input-output-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
        ),
    ),
    'custom_fields?': type(CustomFieldCompactSchema).array().describe('Array of Custom Fields.'),
    'followers?': type(UserCompactSchema)
      .array()
      .describe(
        'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
      ),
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
    'owner?': type(UserCompactSchema)
      .or('null')
      .describe('The current owner of the project, may be null.'),
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'project_brief?': type(ProjectBriefCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          '[Opt In](/docs/input-output-options). The project brief associated with this project.',
        ),
    ),
    'team?': type(TeamCompactSchema).and(
      type({}).describe('The team that this project is shared with.'),
    ),
  }),
)

export type ProjectResponse = typeof ProjectResponseSchema.infer

export const ProjectSaveAsTemplateRequestSchema = type({
  name: type('string').describe('The name of the new project template.'),
  public: type('boolean').describe('Sets the project template to public to its team.'),
  'team?': type('string').describe(
    'Sets the team of the new project template. If the project exists in an organization, specify team and not workspace.',
  ),
  'workspace?': type('string').describe(
    'Sets the workspace of the new project template. Only specify workspace if the project exists in a workspace.',
  ),
})

export type ProjectSaveAsTemplateRequest = typeof ProjectSaveAsTemplateRequestSchema.infer

export const ProjectSectionInsertRequestSchema = type({
  'after_section?': type('string').describe(
    'Insert the given section immediately after the section specified by this parameter.',
  ),
  'before_section?': type('string').describe(
    'Insert the given section immediately before the section specified by this parameter.',
  ),
  project: type('string').describe('The project in which to reorder the given section.'),
  section: type('string').describe('The section to reorder.'),
})

export type ProjectSectionInsertRequest = typeof ProjectSectionInsertRequestSchema.infer

export const ProjectStatusRequestSchema = ProjectStatusBaseSchema

export type ProjectStatusRequest = typeof ProjectStatusRequestSchema.infer

export const ProjectTemplateBaseSchema = type(ProjectTemplateCompactSchema).and(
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
      .describe('Color of the project template.'),
    'description?': type('string').describe(
      'Free-form textual information associated with the project template',
    ),
    'html_description?': type('string').describe(
      'The description of the project template with formatting as HTML.',
    ),
    'owner?': type(UserCompactSchema)
      .or('null')
      .describe('The current owner of the project template, may be null.'),
    'public?': type('boolean').describe('True if the project template is public to its team.'),
    'requested_dates?': type(DateVariableCompactSchema)
      .array()
      .describe(
        'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
      ),
    'team?': TeamCompactSchema,
  }),
)

export type ProjectTemplateBase = typeof ProjectTemplateBaseSchema.infer

export const ProjectTemplateInstantiateProjectRequestSchema = type({
  'is_strict?': type('boolean').describe(
    '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
  ),
  name: type('string').describe('The name of the new project.'),
  public: type('boolean').describe('Sets the project to public to its team.'),
  'requested_dates?': type(DateVariableRequestSchema)
    .array()
    .describe('Array of mappings of date variables to calendar dates.'),
  'team?': type('string').describe(
    '*Conditional*. Sets the team of the new project. If the project template exists in an _organization_, you must specify a value for `team` and not `workspace`.',
  ),
  'workspace?': type('string').describe(
    '*Conditional*. Sets the workspace of the new project. If the project template exists in a _workspace_, you must specify a value for `workspace` and not `team`.',
  ),
})

export type ProjectTemplateInstantiateProjectRequest =
  typeof ProjectTemplateInstantiateProjectRequestSchema.infer

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = typeof ProjectTemplateResponseSchema.infer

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

export const SectionCompactSchema = type(AsanaResourceSchema).and(
  type({
    'name?': type('string').describe(
      'The name of the section (i.e. the text displayed as the section header).',
    ),
  }).describe(
    'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
  ),
)

export type SectionCompact = typeof SectionCompactSchema.infer

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = typeof SectionBaseSchema.infer

export const SectionRequestSchema = type({
  'insert_after?': type('string').describe(
    'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
  ),
  'insert_before?': type('string').describe(
    'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
  ),
  name: type('string').describe(
    'The text to be displayed as the section name. This cannot be an empty string.',
  ),
  project: 'unknown',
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
  'insert_after?': type('string').describe(
    'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
  ),
  'insert_before?': type('string').describe(
    'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
  ),
  task: type('string').describe('The task to add to this section.'),
})

export type SectionTaskInsertRequest = typeof SectionTaskInsertRequestSchema.infer

export const StatusUpdateBaseSchema = type(StatusUpdateCompactSchema).and(
  type({
    'html_text?': type('string').describe(
      '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
    ),
    status_type: type(
      "'on_track' | 'at_risk' | 'off_track' | 'on_hold' | 'complete' | 'achieved' | 'partial' | 'missed' | 'dropped'",
    ).describe(
      'The type associated with the status update. This represents the current state of the object this object is on.',
    ),
    text: type('string').describe('The text content of the status update.'),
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

export const StoryBaseSchema = type(AsanaResourceSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'html_text?': type('string').describe(
      '[Opt In](/docs/input-output-options). HTML formatted text for a comment. This will not include the name of the creator.',
    ),
    'is_pinned?': type('boolean').describe(
      '*Conditional*. Whether the story should be pinned on the resource.',
    ),
    'resource_subtype?': type('string').describe(
      'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
    ),
    'sticker_name?': type(
      "'green_checkmark' | 'people_dancing' | 'dancing_unicorn' | 'heart' | 'party_popper' | 'people_waving_flags' | 'splashing_narwhal' | 'trophy' | 'yeti_riding_unicorn' | 'celebrating_people' | 'determined_climbers' | 'phoenix_spreading_love'",
    ).describe('The name of the sticker in this story. `null` if there is no sticker.'),
    'text?': type('string').describe(
      'The plain text of the comment to add. Cannot be used with html_text.',
    ),
  }).describe('A story represents an activity associated with an object in the Asana system.'),
)

export type StoryBase = typeof StoryBaseSchema.infer

export const StoryCompactSchema = type(AsanaResourceSchema).and(
  type({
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
  }).describe('A story represents an activity associated with an object in the Asana system.'),
)

export type StoryCompact = typeof StoryCompactSchema.infer

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = typeof StoryRequestSchema.infer

export const StoryResponseDatesSchema = type({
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
  'start_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
    ),
}).describe('*Conditional*')

export type StoryResponseDates = typeof StoryResponseDatesSchema.infer

export const TagCompactSchema = type(AsanaResourceSchema).and(
  type({
    'name?': type('string').describe(
      'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
    ),
  }).describe(
    'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
  ),
)

export type TagCompact = typeof TagCompactSchema.infer

export const StoryResponseSchema = type(StoryBaseSchema).and(
  type({
    'assignee?': UserCompactSchema.describe('*Conditional*'),
    'created_by?': UserCompactSchema,
    'custom_field?': CustomFieldCompactSchema.describe('*Conditional*'),
    'dependency?': TaskCompactSchema.describe('*Conditional*'),
    'duplicate_of?': TaskCompactSchema.describe('*Conditional*'),
    'duplicated_from?': TaskCompactSchema.describe('*Conditional*'),
    'follower?': UserCompactSchema.describe('*Conditional*'),
    'hearted?': type('boolean').describe(
      '*Deprecated - please use likes instead*\n*Conditional*. True if the story is hearted by the authorized user, false if not.',
    ),
    'hearts?': type(LikeSchema)
      .array()
      .describe(
        '*Deprecated - please use likes instead*\n\n*Conditional*. Array of likes for users who have hearted this story.',
      ),
    'is_editable?': type('boolean').describe(
      '*Conditional*. Whether the text of the story can be edited after creation.',
    ),
    'is_edited?': type('boolean').describe(
      '*Conditional*. Whether the text of the story has been edited after creation.',
    ),
    'liked?': type('boolean').describe(
      '*Conditional*. True if the story is liked by the authorized user, false if not.',
    ),
    'likes?': type(LikeSchema)
      .array()
      .describe('*Conditional*. Array of likes for users who have liked this story.'),
    'new_approval_status?': type('string').describe(
      '*Conditional*. The new value of approval status.',
    ),
    'new_date_value?': type(StoryResponseDatesSchema).and(
      type('unknown').describe('*Conditional* The new value of a date custom field story.'),
    ),
    'new_dates?': StoryResponseDatesSchema,
    'new_enum_value?': EnumOptionSchema.describe('*Conditional*'),
    'new_multi_enum_values?': type(EnumOptionSchema)
      .array()
      .describe('*Conditional*. The new value of a multi-enum custom field story.'),
    'new_name?': type('string').describe('*Conditional*'),
    'new_number_value?': type('number.integer').describe('*Conditional*'),
    'new_people_value?': type(UserCompactSchema)
      .array()
      .describe('*Conditional*. The new value of a people custom field story.'),
    'new_resource_subtype?': type('string').describe('*Conditional*'),
    'new_section?': SectionCompactSchema.describe('*Conditional*'),
    'new_text_value?': type('string').describe('*Conditional*'),
    'num_hearts?': type('number.integer').describe(
      '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
    ),
    'num_likes?': type('number.integer').describe(
      '*Conditional*. The number of users who have liked this story.',
    ),
    'old_approval_status?': type('string').describe(
      '*Conditional*. The old value of approval status.',
    ),
    'old_date_value?': type(StoryResponseDatesSchema).and(
      type('unknown').describe('*Conditional*. The old value of a date custom field story.'),
    ),
    'old_dates?': StoryResponseDatesSchema,
    'old_enum_value?': EnumOptionSchema.describe('*Conditional*'),
    'old_multi_enum_values?': type(EnumOptionSchema)
      .array()
      .describe('*Conditional*. The old value of a multi-enum custom field story.'),
    'old_name?': type('string').describe("*Conditional*'"),
    'old_number_value?': type('number.integer').describe('*Conditional*'),
    'old_people_value?': type(UserCompactSchema)
      .array()
      .describe('*Conditional*. The old value of a people custom field story.'),
    'old_resource_subtype?': type('string').describe('*Conditional*'),
    'old_section?': SectionCompactSchema.describe('*Conditional*'),
    'old_text_value?': type('string').describe('*Conditional*'),
    'previews?': type(PreviewSchema)
      .array()
      .describe(
        '*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
      ),
    'project?': ProjectCompactSchema.describe('*Conditional*'),
    'source?': type("'web' | 'email' | 'mobile' | 'api' | 'unknown'").describe(
      'The component of the Asana product the user used to trigger the story.',
    ),
    'story?': StoryCompactSchema.describe('*Conditional*'),
    'tag?': TagCompactSchema.describe('*Conditional*'),
    'target?': type(TaskCompactSchema).and(
      type({}).describe('The object this story is associated with. Currently may only be a task.'),
    ),
    'task?': TaskCompactSchema.describe('*Conditional*'),
    'type?': "'comment' | 'system'",
  }),
)

export type StoryResponse = typeof StoryResponseSchema.infer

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

export const TagRequestSchema = type(TagBaseSchema).and(
  type({
    'followers?': type('string[]').describe(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
    'workspace?': type('string').describe('Gid of an object.'),
  }),
)

export type TagRequest = typeof TagRequestSchema.infer

export const TagResponseSchema = type(TagBaseSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'followers?': type(UserCompactSchema).array().describe('Array of users following this tag.'),
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'workspace?': WorkspaceCompactSchema,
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
  'insert_after?': type('string | null').describe(
    'A task in the project to insert the task after, or `null` to insert at the beginning of the list.',
  ),
  'insert_before?': type('string | null').describe(
    'A task in the project to insert the task before, or `null` to insert at the end of the list.',
  ),
  project: type('string').describe('The project to add the task to.'),
  'section?': type('string | null').describe(
    'A section in the project to insert the task into. The task will be inserted at the bottom of the section.',
  ),
})

export type TaskAddProjectRequest = typeof TaskAddProjectRequestSchema.infer

export const TaskAddTagRequestSchema = type({
  tag: type('string').describe('The tag to add to the task.'),
})

export type TaskAddTagRequest = typeof TaskAddTagRequestSchema.infer

export const TaskBaseSchema = type(TaskCompactSchema).and(
  type({
    'actual_time_minutes?': type('number | null').describe(
      'This value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
    ),
    'approval_status?': type("'pending' | 'approved' | 'rejected' | 'changes_requested'").describe(
      '*Conditional* Reflects the approval status of this task. This field is kept in sync with `completed`, meaning `pending` translates to false while `approved`, `rejected`, and `changes_requested` translate to true. If you set completed to true, this field will be set to `approved`.',
    ),
    'assignee_status?': type("'today' | 'upcoming' | 'later' | 'new' | 'inbox'").describe(
      '*Deprecated* Scheduling status of this task for the user it is assigned to. This field can only be set if the assignee is non-null. Setting this field to "inbox" or "upcoming" inserts it at the top of the section, while the other options will insert at the bottom.',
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
    'completed_by?': UserCompactSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
    'dependencies?': type(AsanaResourceSchema)
      .array()
      .describe(
        '[Opt In](/docs/input-output-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
      ),
    'dependents?': type(AsanaResourceSchema)
      .array()
      .describe(
        '[Opt In](/docs/input-output-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
      ),
    'due_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
    'external?': type({ 'data?': 'string', 'gid?': 'string' }).describe(
      '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In] (/docs/input-output-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
    ),
    'hearted?': type('boolean').describe(
      '*Deprecated - please use liked instead* True if the task is hearted by the authorized user, false if not.',
    ),
    'hearts?': type(LikeSchema)
      .array()
      .describe(
        '*Deprecated - please use likes instead* Array of likes for users who have hearted this task.',
      ),
    'html_notes?': type('string').describe(
      '[Opt In](/docs/input-output-options). The notes of the text with formatting as HTML.',
    ),
    'is_rendered_as_separator?': type('boolean').describe(
      '[Opt In](/docs/input-output-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/docs/asana-sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`.',
    ),
    'liked?': type('boolean').describe(
      'True if the task is liked by the authorized user, false if not.',
    ),
    'likes?': type(LikeSchema)
      .array()
      .describe('Array of likes for users who have liked this task.'),
    'memberships?': type(
      type({ 'project?': ProjectCompactSchema, 'section?': SectionCompactSchema }),
    )
      .array()
      .describe(
        '*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
      ),
    'modified_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The time at which this task was last modified.\n\n*Note: This does not currently reflect any changes in\nassociations such as projects or comments that may have been\nadded or removed from the task.*',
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
      '[Opt In](/docs/input-output-options). The number of subtasks on this task.\n',
    ),
    'start_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
  }),
)

export type TaskBase = typeof TaskBaseSchema.infer

export const TaskCountResponseSchema = type({
  'num_completed_milestones?': type('number.integer').describe(
    'The number of completed milestones in a project.',
  ),
  'num_completed_tasks?': type('number.integer').describe(
    'The number of completed tasks in a project.',
  ),
  'num_incomplete_milestones?': type('number.integer').describe(
    'The number of incomplete milestones in a project.',
  ),
  'num_incomplete_tasks?': type('number.integer').describe(
    'The number of incomplete tasks in a project.',
  ),
  'num_milestones?': type('number.integer').describe('The number of milestones in a project.'),
  'num_tasks?': type('number.integer').describe('The number of tasks in a project.'),
}).describe('A response object returned from the task count endpoint.')

export type TaskCountResponse = typeof TaskCountResponseSchema.infer

export const TaskDuplicateRequestSchema = type({
  'include?': type(
    "'notes' | 'assignee' | 'subtasks' | 'attachments' | 'tags' | 'followers' | 'projects' | 'dates' | 'dependencies' | 'parent'",
  ).describe('The fields that will be duplicated to the new task.'),
  'name?': type('string').describe('The name of the new task.'),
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
  tag: type('string').describe('The tag to remove from the task.'),
})

export type TaskRemoveTagRequest = typeof TaskRemoveTagRequestSchema.infer

export const TaskRequestSchema = type(TaskBaseSchema).and(
  type({
    'assignee?': type('string | null').describe('Gid of a user.'),
    'assignee_section?': type('string | null').describe(
      'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
    ),
    'custom_fields?': type({
      '[string]': type('string').describe(
        '"{custom_field_gid}" => Value (Can be text, number, etc.)',
      ),
    }).describe(
      'An object where each key is a Custom Field GID and each value is an enum GID, string, number, object, or array.',
    ),
    'followers?': type(type('string').describe('Gid of a user.'))
      .array()
      .describe(
        '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
      ),
    'parent?': type('string | null').describe('Gid of a task.'),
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

export type TaskRequest = typeof TaskRequestSchema.infer

export const TaskResponseSchema = type(TaskBaseSchema).and(
  type({
    'assignee?': type(UserCompactSchema).or('null'),
    'assignee_section?': type(
      type(SectionCompactSchema).and(
        type('unknown').describe(
          'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
        ),
      ),
    ).or('null'),
    'custom_fields?': type(CustomFieldResponseSchema)
      .array()
      .describe(
        'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field-gid` endpoint.',
      ),
    'followers?': type(UserCompactSchema).array().describe('Array of users following this task.'),
    'parent?': type(TaskCompactSchema).and(
      type(type({}))
        .or('null')
        .describe(
          'The parent of this task, or `null` if this is not a subtask. This property cannot be modified using a PUT request but you can change it with the `setParent` endpoint. You can create subtasks by using the subtasks endpoint.',
        ),
    ),
    'permalink_url?': type('string').describe(
      'A url that points directly to the object within Asana.',
    ),
    'projects?': type(ProjectCompactSchema)
      .array()
      .describe(
        '*Create-only.* Array of projects this task is associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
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
  }),
)

export type TaskResponse = typeof TaskResponseSchema.infer

export const TaskSetParentRequestSchema = type({
  'insert_after?': type('string').describe(
    'A subtask of the parent to insert the task after, or `null` to insert at the beginning of the list.',
  ),
  'insert_before?': type('string').describe(
    'A subtask of the parent to insert the task before, or `null` to insert at the end of the list.',
  ),
  parent: type('string').describe('The new parent of the task, or `null` for no parent.'),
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

export const TeamMembershipCompactSchema = type(AsanaResourceSchema).and(
  type({
    'is_guest?': type('boolean').describe('Describes if the user is a guest in the team.'),
    'team?': TeamCompactSchema,
    'user?': UserCompactSchema,
  }).describe("This object represents a user's connection to a team."),
)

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
      'The description of the team with formatting as HTML.\n',
    ),
    'organization?': type('string').describe(
      'The organization/workspace the team belongs to. This must be the same organization you are in and cannot be changed once set.\n',
    ),
    'visibility?': type("'secret' | 'request_to_join' | 'public'").describe(
      'The visibility of the team to users in the same organization\n',
    ),
  }),
)

export type TeamRequest = typeof TeamRequestSchema.infer

export const TeamResponseSchema = type(TeamCompactSchema).and(
  type({
    'description?': type('string').describe(
      '[Opt In](/docs/input-output-options). The description of the team.\n',
    ),
    'html_description?': type('string').describe(
      '[Opt In](/docs/input-output-options). The description of the team with formatting as HTML.\n',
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
  }),
)

export type TeamResponse = typeof TeamResponseSchema.infer

export const TimePeriodBaseSchema = type(TimePeriodCompactSchema).and(
  type({ 'parent?': TimePeriodCompactSchema }),
)

export type TimePeriodBase = typeof TimePeriodBaseSchema.infer

export const TimePeriodResponseSchema = type(TimePeriodBaseSchema).and(type({}))

export type TimePeriodResponse = typeof TimePeriodResponseSchema.infer

export const UserBaseSchema = UserCompactSchema

export type UserBase = typeof UserBaseSchema.infer

export const UserBaseResponseSchema = type(UserCompactSchema).and(
  type({
    'email?': type('string.email').describe("The user's email address."),
    'photo?': type(
      type({
        'image_1024x1024?': 'string.url',
        'image_128x128?': 'string.url',
        'image_21x21?': 'string.url',
        'image_27x27?': 'string.url',
        'image_36x36?': 'string.url',
        'image_60x60?': 'string.url',
      }),
    )
      .or('null')
      .describe(
        'A map of the user’s profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).',
      ),
  }),
)

export type UserBaseResponse = typeof UserBaseResponseSchema.infer

export const UserRequestSchema = UserCompactSchema

export type UserRequest = typeof UserRequestSchema.infer

export const UserResponseSchema = type(UserBaseResponseSchema).and(
  type({
    'workspaces?': type(WorkspaceCompactSchema)
      .array()
      .describe(
        'Workspaces and organizations this user may access.\nNote\\: The API will only return workspaces and organizations that also contain the authenticated user.',
      ),
  }),
)

export type UserResponse = typeof UserResponseSchema.infer

export const UserTaskListCompactSchema = type(AsanaResourceSchema).and(
  type({
    'name?': type('string').describe('The name of the user task list.'),
    'owner?': UserCompactSchema.describe(
      'The owner of the user task list, i.e. the person whose My Tasks is represented by this resource.',
    ),
    'workspace?': WorkspaceCompactSchema.describe(
      'The workspace in which the user task list is located.',
    ),
  }).describe(
    'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My Tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
  ),
)

export type UserTaskListCompact = typeof UserTaskListCompactSchema.infer

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = typeof UserTaskListBaseSchema.infer

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = typeof UserTaskListRequestSchema.infer

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = typeof UserTaskListResponseSchema.infer

export const WebhookCompactSchema = type(AsanaResourceSchema).and(
  type({
    'active?': type('boolean').describe(
      'If true, the webhook will send events - if false it is considered inactive and will not generate events.',
    ),
    'resource?': AsanaNamedResourceSchema,
    'target?': type('string.url').describe('The URL to receive the HTTP POST.'),
  }).describe(
    'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [Event](/docs/tocS_Event) schema.',
  ),
)

export type WebhookCompact = typeof WebhookCompactSchema.infer

export const WebhookFilterSchema = type({
  'action?': type('string').describe(
    'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [Event](/docs/tocS_Event) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
  ),
  'fields?': type('string[]').describe(
    '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`',
  ),
  'resource_subtype?': type('string').describe(
    'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
  ),
  'resource_type?': type('string').describe(
    'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
  ),
}).describe(
  'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [Event](/docs/tocS_Event)',
)

export type WebhookFilter = typeof WebhookFilterSchema.infer

export const WebhookRequestSchema = type({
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
  resource: type('string').describe(
    'A resource ID to subscribe to. Many Asana resources are valid to create webhooks on, but higher-level resources require filters.',
  ),
  target: type('string.url').describe(
    'The URL to receive the HTTP POST. The full URL will be used to deliver events from this webhook (including parameters) which allows encoding of application-specific state when the webhook is created.',
  ),
})

export type WebhookRequest = typeof WebhookRequestSchema.infer

export const WebhookResponseSchema = type(WebhookCompactSchema).and(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which this resource was created.'),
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

export const WorkspaceMembershipCompactSchema = type(AsanaResourceSchema).and(
  type({ 'user?': UserCompactSchema, 'workspace?': WorkspaceCompactSchema }).describe(
    'This object determines if a user is a member of a workspace.',
  ),
)

export type WorkspaceMembershipCompact = typeof WorkspaceMembershipCompactSchema.infer

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = typeof WorkspaceMembershipBaseSchema.infer

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = typeof WorkspaceMembershipRequestSchema.infer

export const WorkspaceMembershipResponseSchema = type(WorkspaceMembershipCompactSchema).and(
  type({
    'is_active?': type('boolean').describe(
      'Reflects if this user still a member of the workspace.',
    ),
    'is_admin?': type('boolean').describe('Reflects if this user is an admin of the workspace.'),
    'is_guest?': type('boolean').describe('Reflects if this user is a guest of the workspace.'),
    'user_task_list?': UserTaskListCompactSchema.describe(
      'The user\'s "My Tasks" in the workspace.',
    ),
    'vacation_dates?': type(
      type({
        'end_on?': type('string | null').describe(
          "The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
        ),
        'start_on?': type('string').describe(
          "The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
        ),
      }),
    )
      .or('null')
      .describe(
        'Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
      ),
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

export const ArchivedQueryParamParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const AttachmentPathGidParamsSchema = type('string')
export const AuditLogActorGidParamsSchema = type('string')
export const AuditLogActorTypeParamsSchema = type(
  "'user' | 'asana' | 'asana_support' | 'anonymous' | 'external_administrator'",
)
export const AuditLogEndAtParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const AuditLogEventTypeParamsSchema = type('string')
export const AuditLogResourceGidParamsSchema = type('string')
export const AuditLogStartAtParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const CompletedSinceParamsSchema = type('string')
export const CustomFieldPathGidParamsSchema = type('string')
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
export const GoalPathGidParamsSchema = type('string')
export const GoalRelationshipPathGidParamsSchema = type('string')
export const JobPathGidParamsSchema = type('string')
export const LimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MemberParamsSchema = type('string')
export const MessagePathGidParamsSchema = type('string')
export const OffsetParamsSchema = type('string')
export const OrganizationExportPathGidParamsSchema = type('string')
export const ParentParamsSchema = type('string')
export const PortfolioMembershipPathGidParamsSchema = type('string')
export const PortfolioPathGidParamsSchema = type('string')
export const PortfolioQueryParamParamsSchema = type('string')
export const PrettyParamsSchema = type('unknown').pipe(
  (data) => (data === '' ? undefined : data),
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ProjectBriefPathGidParamsSchema = type('string')
export const ProjectMembershipPathGidParamsSchema = type('string')
export const ProjectPathGidParamsSchema = type('string')
export const ProjectStatusPathGidParamsSchema = type('string')
export const ProjectTemplatePathGidParamsSchema = type('string')
export const SectionPathGidParamsSchema = type('string')
export const StatusPathGidParamsSchema = type('string')
export const StoryPathGidParamsSchema = type('string')
export const TagPathGidParamsSchema = type('string')
export const TaskPathGidParamsSchema = type('string')
export const TeamMembershipPathGidParamsSchema = type('string')
export const TeamPathGidParamsSchema = type('string')
export const TeamQueryParamParamsSchema = type('string')
export const TimePeriodPathGidParamsSchema = type('string')
export const UserPathGidParamsSchema = type('string')
export const UserQueryParamParamsSchema = type('string')
export const UserTaskListPathGidParamsSchema = type('string')
export const WebhookPathGidParamsSchema = type('string')
export const WorkspaceMembershipPathGidParamsSchema = type('string')
export const WorkspacePathGidParamsSchema = type('string')
export const WorkspaceQueryParamParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description:
    'We require that applications designed to access the Asana API on behalf of multiple users implement OAuth 2.0.\nAsana supports the Authorization Code Grant flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.asana.com/-/oauth_authorize',
      refreshUrl: 'https://app.asana.com/-/oauth_token',
      scopes: {
        default:
          'Provides access to all endpoints documented in our API reference. If no scopes are requested, this scope is assumed by default.',
        email: 'Provides access to the user’s email through the OpenID Connect user info endpoint.',
        openid:
          'Provides access to OpenID Connect ID tokens and the OpenID Connect user info endpoint.',
        profile:
          'Provides access to the user’s name and profile photo through the OpenID Connect user info endpoint.',
      },
      tokenUrl: 'https://app.asana.com/-/oauth_token',
    },
  },
  type: 'oauth2',
}
export const PersonalAccessTokenSecurityScheme = {
  description:
    'A personal access token allows access to the api for the user who created it. This should be kept a secret and be treated like a password.',
  scheme: 'bearer',
  type: 'http',
}

export const BadGatewayResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description: "There is an issue between the load balancers and Asana's API.",
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'This usually occurs because of a missing or malformed parameter. Check the documentation and the syntax of your request and try again.',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'The authentication and request syntax was valid but the server is refusing to complete the request. This can happen if you try to read or write to objects or properties that the user does not have access to.',
}
export const GatewayTimeoutResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description: 'This request took too long to complete.',
}
export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'Sadly, sometimes requests to the API are not successful. Failures can occur for a wide range of reasons. In all cases, the API should return an HTTP Status Code that indicates the nature of the failure, with a response body in JSON format containing additional information. In the event of a server error the response body will contain an error phrase. These phrases are automatically generated using the [node-asana-phrase library](https://github.com/Asana/node-asana-phrase) and can be used by Asana support to quickly look up the incident that caused the server error.',
}
export const InternalServerErrorResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'There was a problem on Asana’s end. In the event of a server error the response body should contain an error phrase. These phrases can be used by Asana support to quickly look up the incident that caused the server error. Some errors are due to server load, and will not supply an error phrase.',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'Either the request method and path supplied do not specify a known action in the API, or the object specified by the request does not exist.',
}
export const PaymentRequiredResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'The request was valid, but the queried object or object mutation specified in the request is above your current premium level.',
}
export const ServiceUnavailableResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'Either the upstream service is unavailable to the API, or the API has been intentionally shut off.',
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'You have exceeded one of the enforced rate limits in the API. See the [documentation on rate limiting](https://developers.asana.com/docs/#rate-limits) for more information.',
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: ErrorResponseSchema } },
  description:
    'A valid authentication token was not provided with the request, so the API could not associate a user with the request.',
}

export const getAttachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      parent: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(AttachmentCompactSchema).array() })['~standard'] },
})

export const postAttachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'connect_to_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
        ),
      'file?': type('File').describe('Required for `asana` attachments.\n'),
      'name?': type('string').describe(
        'The name of the external resource being attached. Required for attachments of type `external`.\n',
      ),
      'parent?': type('string').describe(
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
      ),
      'resource_subtype?': type(
        "'asana' | 'dropbox' | 'gdrive' | 'onedrive' | 'box' | 'vimeo' | 'external'",
      ).describe(
        'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
      ),
      'url?': type('string').describe(
        'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': AttachmentResponseSchema })['~standard'] },
})

export const getAttachmentsAttachmentGidHandler = defineHandler({
  param: { '~standard': type({ attachment_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postBatchHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': BatchRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': type(BatchResponseSchema).array() })['~standard'] },
})

export const postCustomFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': CustomFieldRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': CustomFieldResponseSchema })['~standard'] },
})

export const getCustomFieldsCustomFieldGidHandler = defineHandler({
  param: { '~standard': type({ custom_field_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': EnumOptionRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EnumOptionSchema })['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      resource: 'string',
      'sync?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(EventResponseSchema).array(),
      'has_more?': type('boolean').describe('Indicates whether there are more events to pull.'),
      'sync?': type('string').describe(
        'A sync token to be used with the next call to the /events endpoint.',
      ),
    }).describe(
      'The full record for all events that have occurred since the sync token was created.',
    )['~standard'],
  },
})

export const getGoalRelationshipsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      supported_goal: 'string',
      'resource_subtype?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(GoalRelationshipCompactSchema).array() })['~standard'],
  },
})

export const getGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: { '~standard': type({ goal_relationship_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalRelationshipRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalRelationshipResponseSchema })['~standard'] },
})

export const getGoalsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      'portfolio?': 'string',
      'project?': 'string',
      'is_workspace_level?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'team?': 'string',
      'workspace?': 'string',
      'time_periods?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(GoalCompactSchema).array() })['~standard'] },
})

export const postGoalsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const getGoalsGoalGidHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const deleteGoalsGoalGidHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postGoalsGoalGidAddFollowersHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const postGoalsGoalGidAddSupportingRelationshipHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalAddSupportingRelationshipRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalRelationshipResponseSchema })['~standard'] },
})

export const getGoalsGoalGidParentGoalsHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(GoalCompactSchema).array() })['~standard'] },
})

export const postGoalsGoalGidRemoveFollowersHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const postGoalsGoalGidRemoveSupportingRelationshipHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'data?': GoalRemoveSupportingRelationshipRequestSchema })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postGoalsGoalGidSetMetricHandler = defineHandler({
  param: { '~standard': type({ goal_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': GoalMetricCurrentValueRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': GoalResponseSchema })['~standard'] },
})

export const getJobsJobGidHandler = defineHandler({
  param: { '~standard': type({ job_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const postOrganizationExportsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(PortfolioMembershipCompactSchema).array() })['~standard'],
  },
})

export const getPortfolioMembershipsPortfolioMembershipGidHandler = defineHandler({
  param: { '~standard': type({ portfolio_membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PortfolioMembershipCompactSchema })['~standard'] },
})

export const getPortfoliosHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      workspace: 'string',
      owner: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(PortfolioCompactSchema).array() })['~standard'] },
})

export const postPortfoliosHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': PortfolioRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': PortfolioResponseSchema })['~standard'] },
})

export const deletePortfoliosPortfolioGidHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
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

export const postPortfoliosPortfolioGidAddItemHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': PortfolioAddItemRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postPortfoliosPortfolioGidAddMembersHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddMembersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': PortfolioResponseSchema })['~standard'] },
})

export const getPortfoliosPortfolioGidCustomFieldSettingsHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CustomFieldSettingResponseSchema).array() })['~standard'],
  },
})

export const getPortfoliosPortfolioGidItemsHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(ProjectCompactSchema).array() })['~standard'] },
})

export const getPortfoliosPortfolioGidPortfolioMembershipsHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'user?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(PortfolioMembershipCompactSchema).array() })['~standard'],
  },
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

export const postPortfoliosPortfolioGidRemoveItemHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': PortfolioRemoveItemRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postPortfoliosPortfolioGidRemoveMembersHandler = defineHandler({
  param: { '~standard': type({ portfolio_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveMembersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': PortfolioResponseSchema })['~standard'] },
})

export const getProjectBriefsProjectBriefGidHandler = defineHandler({
  param: { '~standard': type({ project_brief_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectMembershipResponseSchema })['~standard'] },
})

export const getProjectStatusesProjectStatusGidHandler = defineHandler({
  param: { '~standard': type({ project_status_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workspace?': 'string',
      'team?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ProjectTemplateCompactSchema).array() })['~standard'],
  },
})

export const getProjectTemplatesProjectTemplateGidHandler = defineHandler({
  param: { '~standard': type({ project_template_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectTemplateResponseSchema })['~standard'] },
})

export const postProjectTemplatesProjectTemplateGidInstantiateProjectHandler = defineHandler({
  param: { '~standard': type({ project_template_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'data?': ProjectTemplateInstantiateProjectRequestSchema })['~standard'],
  },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      'workspace?': 'string',
      'team?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(ProjectCompactSchema).array() })['~standard'] },
})

export const postProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const deleteProjectsProjectGidHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postProjectsProjectGidAddCustomFieldSettingHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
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

export const postProjectsProjectGidAddFollowersHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postProjectsProjectGidAddMembersHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': AddMembersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const getProjectsProjectGidCustomFieldSettingsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CustomFieldSettingResponseSchema).array() })['~standard'],
  },
})

export const postProjectsProjectGidDuplicateHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectDuplicateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const postProjectsProjectGidProjectBriefsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ProjectMembershipCompactSchema).array() })['~standard'],
  },
})

export const getProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ProjectStatusCompactSchema).array() })['~standard'],
  },
})

export const postProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectStatusBaseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectStatusResponseSchema })['~standard'] },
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

export const postProjectsProjectGidRemoveFollowersHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postProjectsProjectGidRemoveMembersHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': RemoveMembersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postProjectsProjectGidSaveAsTemplateHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectSaveAsTemplateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getProjectsProjectGidSectionsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(SectionCompactSchema).array() })['~standard'] },
})

export const postProjectsProjectGidSectionsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectSectionInsertRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getProjectsProjectGidTaskCountsHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskCountResponseSchema })['~standard'] },
})

export const getProjectsProjectGidTasksHandler = defineHandler({
  param: { '~standard': type({ project_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'completed_since?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const getSectionsSectionGidHandler = defineHandler({
  param: { '~standard': type({ section_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const getStatusUpdatesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      parent: 'string',
      'created_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(StatusUpdateCompactSchema).array() })['~standard'],
  },
})

export const postStatusUpdatesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': StatusUpdateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': StatusUpdateResponseSchema })['~standard'] },
})

export const getStatusUpdatesStatusGidHandler = defineHandler({
  param: { '~standard': type({ status_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': StatusUpdateResponseSchema })['~standard'] },
})

export const deleteStatusUpdatesStatusGidHandler = defineHandler({
  param: { '~standard': type({ status_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getStoriesStoryGidHandler = defineHandler({
  param: { '~standard': type({ story_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      'workspace?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TagCompactSchema).array() })['~standard'] },
})

export const postTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TagRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TagResponseSchema })['~standard'] },
})

export const getTagsTagGidHandler = defineHandler({
  param: { '~standard': type({ tag_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TagResponseSchema })['~standard'] },
})

export const deleteTagsTagGidHandler = defineHandler({
  param: { '~standard': type({ tag_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const getTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const postTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const getTasksTaskGidHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const deleteTasksTaskGidHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidAddDependenciesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ModifyDependenciesRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidAddDependentsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ModifyDependentsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidAddFollowersHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const postTasksTaskGidAddProjectHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidAddTagHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskAddTagRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTasksTaskGidDependenciesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const getTasksTaskGidDependentsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const postTasksTaskGidDuplicateHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskDuplicateRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': JobCompactSchema })['~standard'] },
})

export const getTasksTaskGidProjectsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(ProjectCompactSchema).array() })['~standard'] },
})

export const postTasksTaskGidRemoveDependenciesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ModifyDependenciesRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveDependentsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ModifyDependentsRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveFollowersHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRemoveFollowersRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveProjectHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRemoveProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidRemoveTagHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRemoveTagRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const postTasksTaskGidSetParentHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskSetParentRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const getTasksTaskGidStoriesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': 'unknown' })['~standard'] },
})

export const postTasksTaskGidStoriesHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': StoryBaseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': StoryResponseSchema })['~standard'] },
})

export const getTasksTaskGidSubtasksHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const postTasksTaskGidSubtasksHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TaskRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TaskResponseSchema })['~standard'] },
})

export const getTasksTaskGidTagsHandler = defineHandler({
  param: { '~standard': type({ task_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TagCompactSchema).array() })['~standard'] },
})

export const getTeamMembershipsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      'team?': 'string',
      'user?': 'string',
      'workspace?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TeamMembershipCompactSchema).array() })['~standard'],
  },
})

export const getTeamMembershipsTeamMembershipGidHandler = defineHandler({
  param: { '~standard': type({ team_membership_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TeamMembershipCompactSchema })['~standard'] },
})

export const putTeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TeamRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TeamResponseSchema })['~standard'] },
})

export const postTeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TeamResponseSchema })['~standard'] },
})

export const postTeamsTeamGidAddUserHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TeamAddUserRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TeamMembershipCompactSchema })['~standard'] },
})

export const getTeamsTeamGidProjectTemplatesHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ProjectTemplateCompactSchema).array() })['~standard'],
  },
})

export const getTeamsTeamGidProjectsHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(ProjectCompactSchema).array() })['~standard'] },
})

export const postTeamsTeamGidProjectsHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postTeamsTeamGidRemoveUserHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TeamRemoveUserRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getTeamsTeamGidTeamMembershipsHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TeamMembershipCompactSchema).array() })['~standard'],
  },
})

export const getTeamsTeamGidUsersHandler = defineHandler({
  param: { '~standard': type({ team_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(UserCompactSchema).array() })['~standard'] },
})

export const getTimePeriodsHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      'start_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TimePeriodCompactSchema).array() })['~standard'] },
})

export const getTimePeriodsTimePeriodGidHandler = defineHandler({
  param: { '~standard': type({ time_period_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TimePeriodResponseSchema })['~standard'] },
})

export const getUserTaskListsUserTaskListGidHandler = defineHandler({
  param: { '~standard': type({ user_task_list_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserTaskListCompactSchema })['~standard'] },
})

export const getUserTaskListsUserTaskListGidTasksHandler = defineHandler({
  param: { '~standard': type({ user_task_list_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'completed_since?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TaskCompactSchema).array() })['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'workspace?': 'string',
      'team?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(UserCompactSchema).array() })['~standard'] },
})

export const getUsersUserGidHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserResponseSchema })['~standard'] },
})

export const getUsersUserGidFavoritesHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      resource_type: "'portfolio' | 'project' | 'tag' | 'task' | 'user' | 'project_template'",
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(AsanaNamedResourceSchema).array() })['~standard'] },
})

export const getUsersUserGidTeamMembershipsHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      workspace: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TeamMembershipCompactSchema).array() })['~standard'],
  },
})

export const getUsersUserGidTeamsHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      organization: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TeamCompactSchema).array() })['~standard'] },
})

export const getUsersUserGidUserTaskListHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      workspace: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserTaskListCompactSchema })['~standard'] },
})

export const getUsersUserGidWorkspaceMembershipsHandler = defineHandler({
  param: { '~standard': type({ user_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(WorkspaceMembershipCompactSchema).array() })['~standard'],
  },
})

export const getWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      workspace: 'string',
      'resource?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(WebhookResponseSchema).array() })['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': WebhookRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': WebhookResponseSchema })['~standard'] },
})

export const getWebhooksWebhookGidHandler = defineHandler({
  param: { '~standard': type({ webhook_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': WorkspaceMembershipResponseSchema })['~standard'] },
})

export const getWorkspacesHandler = defineHandler({
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(WorkspaceCompactSchema).array() })['~standard'] },
})

export const getWorkspacesWorkspaceGidHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': WorkspaceAddUserRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': UserBaseResponseSchema })['~standard'] },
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
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(AuditLogEventSchema).array() })['~standard'] },
})

export const getWorkspacesWorkspaceGidCustomFieldsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CustomFieldResponseSchema).array() })['~standard'],
  },
})

export const getWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(ProjectCompactSchema).array() })['~standard'] },
})

export const postWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': ProjectRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': ProjectResponseSchema })['~standard'] },
})

export const postWorkspacesWorkspaceGidRemoveUserHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': WorkspaceRemoveUserRequestSchema })['~standard'] },
  response: { '~standard': type({ 'data?': EmptyResponseSchema })['~standard'] },
})

export const getWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TagCompactSchema).array() })['~standard'] },
})

export const postWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': type({ 'data?': TagResponseSchema })['~standard'] },
  response: { '~standard': type({ 'data?': TagResponseSchema })['~standard'] },
})

export const getWorkspacesWorkspaceGidTasksSearchHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'text?': 'string',
      'resource_subtype?': "'default_task' | 'milestone'",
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
      'sort_by?': "'due_date' | 'created_at' | 'completed_at' | 'likes' | 'modified_at'",
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(TeamCompactSchema).array() })['~standard'] },
})

export const getWorkspacesWorkspaceGidTypeaheadHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      resource_type:
        "'custom_field' | 'project' | 'project_template' | 'portfolio' | 'tag' | 'task' | 'user'",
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
        .to('string[]'),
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
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(UserCompactSchema).array() })['~standard'] },
})

export const getWorkspacesWorkspaceGidWorkspaceMembershipsHandler = defineHandler({
  param: { '~standard': type({ workspace_gid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'user?': 'string',
      'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'opt_fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(WorkspaceMembershipCompactSchema).array() })['~standard'],
  },
})
