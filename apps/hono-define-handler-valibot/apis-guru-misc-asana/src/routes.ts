import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddCustomFieldSettingRequestSchema = v.object({
  custom_field: v.pipe(
    v.string(),
    v.description('The custom field to associate with this container.'),
    v.metadata({ examples: ['14916'] }),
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
  insert_before: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
      ),
      v.metadata({ examples: ['1331'] }),
    ),
  ),
  is_important: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type AddCustomFieldSettingRequest = v.InferOutput<typeof AddCustomFieldSettingRequestSchema>

export const AddFollowersRequestSchema = v.object({
  followers: v.pipe(
    v.string(),
    v.description(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
    v.metadata({ examples: ['521621,621373'] }),
  ),
})

export type AddFollowersRequest = v.InferOutput<typeof AddFollowersRequestSchema>

export const AddMembersRequestSchema = v.object({
  members: v.pipe(
    v.string(),
    v.description(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
    v.metadata({ examples: ['521621,621373'] }),
  ),
})

export type AddMembersRequest = v.InferOutput<typeof AddMembersRequestSchema>

export const AsanaResourceSchema = v.pipe(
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
)

export type AsanaResource = v.InferOutput<typeof AsanaResourceSchema>

export const AsanaNamedResourceSchema = v.intersect([
  AsanaResourceSchema,
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the object.'),
        v.metadata({ examples: ['Bug Task'] }),
      ),
    }),
  ),
])

export type AsanaNamedResource = v.InferOutput<typeof AsanaNamedResourceSchema>

export const AttachmentCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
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
      'An *attachment* object represents any file attached to a task in Asana, whether it’s an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.',
    ),
  ),
])

export type AttachmentCompact = v.InferOutput<typeof AttachmentCompactSchema>

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = v.InferOutput<typeof AttachmentBaseSchema>

export const AttachmentRequestSchema = v.partial(
  v.object({
    connect_to_app: v.pipe(
      v.boolean(),
      v.description(
        '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
      ),
    ),
    file: v.pipe(v.file(), v.description('Required for `asana` attachments.\n')),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the external resource being attached. Required for attachments of type `external`.\n',
      ),
    ),
    parent: v.pipe(
      v.string(),
      v.description(
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
      ),
    ),
    resource_subtype: v.pipe(
      v.picklist(['asana', 'dropbox', 'gdrive', 'onedrive', 'box', 'vimeo', 'external']),
      v.description(
        'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
      ),
      v.metadata({ examples: ['external'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      ),
    ),
  }),
)

export type AttachmentRequest = v.InferOutput<typeof AttachmentRequestSchema>

export const TaskCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the task.'),
          v.metadata({ examples: ['Bug Task'] }),
        ),
        resource_subtype: v.pipe(
          v.picklist(['default_task', 'milestone', 'section', 'approval']),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
          ),
          v.metadata({ examples: ['default_task'] }),
        ),
      }),
    ),
    v.description(
      'The *task* is the basic object around which many operations in Asana are centered.',
    ),
  ),
])

export type TaskCompact = v.InferOutput<typeof TaskCompactSchema>

export const AttachmentResponseSchema = v.intersect([
  AttachmentCompactSchema,
  v.partial(
    v.object({
      connected_to_app: v.pipe(
        v.boolean(),
        v.description(
          'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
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
        v.description('The time at which this resource was created.'),
        v.metadata({ examples: ['2012-02-22T02:06:58.147Z'], readOnly: true }),
      ),
      download_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
        ),
        v.metadata({
          examples: ['https://s3.amazonaws.com/assets/123/Screenshot.png'],
          readOnly: true,
        }),
      ),
      host: v.pipe(
        v.string(),
        v.description(
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `box`, and `vimeo`.',
        ),
        v.metadata({ examples: ['dropbox'], readOnly: true }),
      ),
      parent: v.intersect([
        TaskCompactSchema,
        v.pipe(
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
          v.description('The task this attachment is attached to.'),
          v.metadata({ readOnly: true }),
        ),
      ]),
      permanent_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(''),
        v.metadata({
          examples: ['https://s3.amazonaws.com/assets/123/Screenshot.png'],
          readOnly: true,
        }),
      ),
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
        v.metadata({ examples: ['https://www.dropbox.com/s/123/Screenshot.png'], readOnly: true }),
      ),
    }),
  ),
])

export type AttachmentResponse = v.InferOutput<typeof AttachmentResponseSchema>

export const AuditLogEventActorSchema = v.pipe(
  v.partial(
    v.object({
      actor_type: v.pipe(
        v.picklist(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator']),
        v.description(
          'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, or `external_administrator`.',
        ),
        v.metadata({ examples: ['user'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email of the actor, if it is a user.'),
        v.metadata({ examples: ['gregsanchez@example.com'] }),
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
    }),
  ),
  v.description('The entity that triggered the event. Will typically be a user.'),
)

export type AuditLogEventActor = v.InferOutput<typeof AuditLogEventActorSchema>

export const AuditLogEventContextSchema = v.pipe(
  v.partial(
    v.object({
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
      context_type: v.pipe(
        v.picklist(['web', 'desktop', 'mobile', 'asana_support', 'asana', 'email', 'api']),
        v.description(
          'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
        ),
        v.metadata({ examples: ['web'] }),
      ),
      oauth_app_name: v.pipe(
        v.string(),
        v.description(
          'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
        ),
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
    }),
  ),
  v.description('The context from which this event originated.'),
)

export type AuditLogEventContext = v.InferOutput<typeof AuditLogEventContextSchema>

export const AuditLogEventDetailsSchema = v.pipe(
  v.object({}),
  v.description('Event specific details. The schema will vary depending on the `event_type`.'),
)

export type AuditLogEventDetails = v.InferOutput<typeof AuditLogEventDetailsSchema>

export const AuditLogEventResourceSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email of the resource, if applicable.')),
      gid: v.pipe(
        v.string(),
        v.description('Globally unique identifier of the resource.'),
        v.metadata({ examples: ['1111'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the resource.'),
        v.metadata({ examples: ['Example Task'] }),
      ),
      resource_subtype: v.pipe(
        v.string(),
        v.description('The subtype of resource. Most resources will not have a subtype.'),
        v.metadata({ examples: ['milestone'] }),
      ),
      resource_type: v.pipe(
        v.string(),
        v.description('The type of resource.'),
        v.metadata({ examples: ['task'] }),
      ),
    }),
  ),
  v.description('The primary object that was affected by this event.'),
)

export type AuditLogEventResource = v.InferOutput<typeof AuditLogEventResourceSchema>

export const AuditLogEventSchema = v.pipe(
  v.partial(
    v.object({
      actor: AuditLogEventActorSchema,
      context: AuditLogEventContextSchema,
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
      details: AuditLogEventDetailsSchema,
      event_category: v.pipe(
        v.string(),
        v.description('The category that this `event_type` belongs to.'),
        v.metadata({ examples: ['deletion'] }),
      ),
      event_type: v.pipe(
        v.string(),
        v.description('The type of the event.'),
        v.metadata({ examples: ['task_deleted'] }),
      ),
      gid: v.pipe(
        v.string(),
        v.description('Globally unique identifier of the `AuditLogEvent`, as a string.'),
        v.metadata({ examples: ['12345'] }),
      ),
      resource: AuditLogEventResourceSchema,
    }),
  ),
  v.description(
    'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/supported-auditlogevents) for more details.',
  ),
)

export type AuditLogEvent = v.InferOutput<typeof AuditLogEventSchema>

export const BatchRequestActionSchema = v.pipe(
  v.object({
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
        ),
        v.metadata({ examples: [{ assignee: 'me', workspace: '1337' }] }),
      ),
    ),
    method: v.pipe(
      v.picklist(['get', 'post', 'put', 'delete', 'patch', 'head']),
      v.description('The HTTP method you wish to emulate for the action.'),
      v.metadata({ examples: ['get'] }),
    ),
    options: v.optional(
      v.pipe(
        v.partial(
          v.object({
            fields: v.pipe(
              v.array(v.string()),
              v.description('The fields to retrieve in the request.'),
              v.metadata({ examples: [['name', 'gid', 'notes', 'completed']] }),
            ),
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
          }),
        ),
        v.description(
          'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
        ),
        v.metadata({ examples: [{ fields: ['name', 'notes', 'completed'], limit: 3 }] }),
      ),
    ),
    relative_path: v.pipe(
      v.string(),
      v.description(
        'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
      ),
      v.metadata({ examples: ['/tasks/123'] }),
    ),
  }),
  v.description('An action object for use in a batch request.'),
)

export type BatchRequestAction = v.InferOutput<typeof BatchRequestActionSchema>

export const BatchRequestSchema = v.pipe(
  v.partial(v.object({ actions: v.array(BatchRequestActionSchema) })),
  v.description('A request object for use in a batch request.'),
)

export type BatchRequest = v.InferOutput<typeof BatchRequestSchema>

export const BatchResponseSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.object({}),
        v.description('The JSON body that the invoked endpoint returned.'),
        v.metadata({
          examples: [
            {
              data: {
                completed: false,
                gid: '1967',
                name: 'Hello, world!',
                notes: 'How are you today?',
              },
            },
          ],
        }),
      ),
      headers: v.pipe(
        v.object({}),
        v.description(
          'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
        ),
        v.metadata({ examples: [{ location: '/tasks/1234' }] }),
      ),
      status_code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP status code that the invoked endpoint returned.'),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.description('A response object returned from a batch request.'),
)

export type BatchResponse = v.InferOutput<typeof BatchResponseSchema>

export const EnumOptionSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          v.string(),
          v.description('The color of the enum option. Defaults to ‘none’.'),
          v.metadata({ examples: ['blue'] }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not the enum option is a selectable value for the custom field.',
          ),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the enum option.'),
          v.metadata({ examples: ['Low'] }),
        ),
      }),
    ),
    v.description(
      'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
    ),
  ),
])

export type EnumOption = v.InferOutput<typeof EnumOptionSchema>

export const CustomFieldCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        date_value: v.pipe(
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
          v.description(
            '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
          ),
        ),
        display_value: v.pipe(
          v.nullable(v.string()),
          v.description(
            "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
          ),
          v.metadata({ examples: ['blue'], readOnly: true }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('*Conditional*. Determines if the custom field is enabled or not.'),
          v.metadata({ examples: [true] }),
        ),
        enum_options: v.pipe(
          v.array(EnumOptionSchema),
          v.description(
            '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
          ),
        ),
        enum_value: v.intersect([
          EnumOptionSchema,
          v.pipe(
            v.object({}),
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
        name: v.pipe(
          v.string(),
          v.description('The name of the custom field.'),
          v.metadata({ examples: ['Status'] }),
        ),
        number_value: v.pipe(
          v.number(),
          v.description('*Conditional*. This number is the value of a `number` custom field.'),
          v.metadata({ examples: [5.2] }),
        ),
        resource_subtype: v.pipe(
          v.picklist(['text', 'enum', 'multi_enum', 'number', 'date', 'people']),
          v.description('The type of the custom field. Must be one of the given values.\n'),
          v.metadata({ examples: ['text'] }),
        ),
        text_value: v.pipe(
          v.string(),
          v.description('*Conditional*. This string is the value of a `text` custom field.'),
          v.metadata({ examples: ['Some Value'] }),
        ),
        type: v.pipe(
          v.picklist(['text', 'enum', 'multi_enum', 'number']),
          v.description(
            '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [Custom Fields](/docs/asana-custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
    ),
  ),
])

export type CustomFieldCompact = v.InferOutput<typeof CustomFieldCompactSchema>

export const CustomFieldBaseSchema = v.intersect([
  CustomFieldCompactSchema,
  v.partial(
    v.object({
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
        v.picklist(['prefix', 'suffix']),
        v.description(
          'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
        ),
        v.metadata({ examples: ['suffix'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('[Opt In](/docs/input-output-options). The description of the custom field.'),
        v.metadata({ examples: ['Development team priority'] }),
      ),
      enum_options: v.pipe(
        v.array(EnumOptionSchema),
        v.description(
          '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
        ),
      ),
      format: v.pipe(
        v.picklist(['currency', 'identifier', 'percentage', 'custom', 'none']),
        v.description('The format of this custom field.'),
        v.metadata({ examples: ['custom'] }),
      ),
      has_notifications_enabled: v.pipe(
        v.boolean(),
        v.description(
          '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
        ),
        v.metadata({ examples: [true] }),
      ),
      is_global_to_workspace: v.pipe(
        v.boolean(),
        v.description(
          'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
        ),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      precision: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Only relevant for custom fields of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
        ),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
])

export type CustomFieldBase = v.InferOutput<typeof CustomFieldBaseSchema>

export const CustomFieldRequestSchema = v.intersect([
  CustomFieldBaseSchema,
  v.object({
    people_value: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('The GID of a user.'))),
        v.description(
          '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
        ),
        v.metadata({ examples: [['12345']] }),
      ),
    ),
    workspace: v.pipe(
      v.string(),
      v.description('*Create-Only* The workspace to create a custom field in.'),
      v.metadata({ examples: ['1331'] }),
    ),
  }),
])

export type CustomFieldRequest = v.InferOutput<typeof CustomFieldRequestSchema>

export const UserCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('*Read-only except when same user as requester*. The user’s name.'),
          v.metadata({ examples: ['Greg Sanchez'] }),
        ),
      }),
    ),
    v.description(
      'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
    ),
  ),
])

export type UserCompact = v.InferOutput<typeof UserCompactSchema>

export const CustomFieldResponseSchema = v.intersect([
  CustomFieldBaseSchema,
  v.partial(
    v.object({
      created_by: v.nullable(UserCompactSchema),
      people_value: v.pipe(
        v.array(UserCompactSchema),
        v.description(
          '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/docs/user-compact) objects reflects the values of a `people` custom field.',
        ),
      ),
    }),
  ),
])

export type CustomFieldResponse = v.InferOutput<typeof CustomFieldResponseSchema>

export const CustomFieldSettingCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.object({}),
    v.description(
      'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
    ),
  ),
])

export type CustomFieldSettingCompact = v.InferOutput<typeof CustomFieldSettingCompactSchema>

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = v.InferOutput<typeof CustomFieldSettingBaseSchema>

export const ProjectCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
          ),
          v.metadata({ examples: ['Stuff to buy'] }),
        ),
      }),
    ),
    v.description(
      'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
    ),
  ),
])

export type ProjectCompact = v.InferOutput<typeof ProjectCompactSchema>

export const CustomFieldSettingResponseSchema = v.intersect([
  CustomFieldSettingCompactSchema,
  v.partial(
    v.object({
      custom_field: v.intersect([
        CustomFieldResponseSchema,
        v.pipe(
          v.object({}),
          v.description('The custom field that is applied to the `parent`.'),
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
    }),
  ),
])

export type CustomFieldSettingResponse = v.InferOutput<typeof CustomFieldSettingResponseSchema>

export const DateVariableCompactSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description(
        'The description of what the date variable is used for when instantiating a project.',
      ),
      v.metadata({ examples: ['Choose a start date for your project.'], readOnly: true }),
    ),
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
  }),
)

export type DateVariableCompact = v.InferOutput<typeof DateVariableCompactSchema>

export const DateVariableRequestSchema = v.partial(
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
)

export type DateVariableRequest = v.InferOutput<typeof DateVariableRequestSchema>

export const EmptyResponseSchema = v.pipe(
  v.object({}),
  v.description(
    'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
  ),
)

export type EmptyResponse = v.InferOutput<typeof EmptyResponseSchema>

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = v.InferOutput<typeof EnumOptionBaseSchema>

export const EnumOptionInsertRequestSchema = v.object({
  after_enum_option: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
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
  enum_option: v.pipe(
    v.string(),
    v.description('The gid of the enum option to relocate.'),
    v.metadata({ examples: ['97285'] }),
  ),
})

export type EnumOptionInsertRequest = v.InferOutput<typeof EnumOptionInsertRequestSchema>

export const EnumOptionRequestSchema = v.intersect([
  EnumOptionSchema,
  v.partial(
    v.object({
      insert_after: v.pipe(
        v.string(),
        v.description(
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      insert_before: v.pipe(
        v.string(),
        v.description(
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    }),
  ),
])

export type EnumOptionRequest = v.InferOutput<typeof EnumOptionRequestSchema>

export const ErrorSchema = v.partial(
  v.object({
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
    message: v.pipe(
      v.string(),
      v.description('Message providing more detail about the error that occurred, if available.'),
      v.metadata({ examples: ['project: Missing input'], readOnly: true }),
    ),
    phrase: v.pipe(
      v.string(),
      v.description(
        '*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana’s logs.',
      ),
      v.metadata({ examples: ['6 sad squid snuggle softly'], readOnly: true }),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(v.object({ errors: v.array(ErrorSchema) })),
  v.description(
    'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
  ),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const EventResponseSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description(
          'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
        ),
        v.metadata({ examples: ['changed'], readOnly: true }),
      ),
      change: v.pipe(
        v.partial(
          v.object({
            action: v.pipe(
              v.string(),
              v.description(
                'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
              ),
              v.metadata({ examples: ['changed'], readOnly: true }),
            ),
            added_value: v.pipe(
              v.any(),
              v.description(
                "*Conditional.* This property is only present when the **field's** `action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
              ),
              v.metadata({ examples: [{ gid: '12345', resource_type: 'user' }] }),
            ),
            field: v.pipe(
              v.string(),
              v.description('The name of the field that has changed in the resource.'),
              v.metadata({ examples: ['assignee'], readOnly: true }),
            ),
            new_value: v.pipe(
              v.any(),
              v.description(
                "*Conditional.* This property is only present when the **field's** `action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
              ),
              v.metadata({ examples: [{ gid: '12345', resource_type: 'user' }] }),
            ),
            removed_value: v.pipe(
              v.any(),
              v.description(
                "*Conditional.* This property is only present when the **field's** `action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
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
      parent: v.intersect([
        AsanaNamedResourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'For added/removed events, the parent object that resource was added to or removed from. The parent will be `null` for other event types.',
          ),
        ),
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
      user: v.intersect([
        UserCompactSchema,
        v.pipe(v.any(), v.description('The user who triggered the event.')),
      ]),
    }),
  ),
  v.description(
    "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event’s user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
  ),
)

export type EventResponse = v.InferOutput<typeof EventResponseSchema>

export const GoalAddSubgoalRequestSchema = v.object({
  insert_after: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      ),
      v.metadata({ examples: ['1331'] }),
    ),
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
  subgoal: v.pipe(
    v.string(),
    v.description('The goal gid to add as subgoal to a parent goal'),
    v.metadata({ examples: ['1331'] }),
  ),
})

export type GoalAddSubgoalRequest = v.InferOutput<typeof GoalAddSubgoalRequestSchema>

export const GoalAddSupportingRelationshipRequestSchema = v.object({
  contribution_weight: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "The weight that the supporting resource's progress will contribute to the supported goal's progress. This can only be 0 or 1.",
      ),
      v.metadata({ examples: [1] }),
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
  insert_before: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
      ),
      v.metadata({ examples: ['1331'] }),
    ),
  ),
  supporting_resource: v.pipe(
    v.string(),
    v.description(
      'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, or portfolio.',
    ),
    v.metadata({ examples: ['12345'] }),
  ),
})

export type GoalAddSupportingRelationshipRequest = v.InferOutput<
  typeof GoalAddSupportingRelationshipRequestSchema
>

export const GoalAddSupportingWorkRequestSchema = v.object({
  supporting_work: v.pipe(
    v.string(),
    v.description('The project/portfolio gid to add as supporting work for a goal'),
    v.metadata({ examples: ['1331'] }),
  ),
})

export type GoalAddSupportingWorkRequest = v.InferOutput<typeof GoalAddSupportingWorkRequestSchema>

export const GoalBaseSchema = v.intersect([
  AsanaResourceSchema,
  v.partial(
    v.object({
      due_on: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
        ),
        v.metadata({ examples: ['2019-09-15'] }),
      ),
      html_notes: v.pipe(
        v.string(),
        v.description('The notes of the goal with formatting as HTML.'),
        v.metadata({ examples: ['<body>Start building brand awareness.</body>'] }),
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
      name: v.pipe(
        v.string(),
        v.description('The name of the goal.'),
        v.metadata({ examples: ['Grow web traffic by 30%'] }),
      ),
      notes: v.pipe(
        v.string(),
        v.description(
          'Free-form textual information associated with the goal (i.e. its description).',
        ),
        v.metadata({ examples: ['Start building brand awareness.'] }),
      ),
      start_on: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
        ),
        v.metadata({ examples: ['2019-09-14'] }),
      ),
      status: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
        ),
        v.metadata({ examples: ['green'] }),
      ),
    }),
  ),
])

export type GoalBase = v.InferOutput<typeof GoalBaseSchema>

export const GoalCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the goal.'),
        v.metadata({ examples: ['Grow web traffic by 30%'] }),
      ),
      owner: v.intersect([UserCompactSchema, v.nullable(v.object({}))]),
    }),
  ),
])

export type GoalCompact = v.InferOutput<typeof GoalCompactSchema>

export const GoalMembershipCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        is_commenter: v.pipe(
          v.boolean(),
          v.description('Describes if the user is comment only in goal.'),
          v.metadata({ examples: [false] }),
        ),
        is_editor: v.pipe(
          v.boolean(),
          v.description('Describes if the user is editor in goal.'),
          v.metadata({ examples: [false] }),
        ),
        member: UserCompactSchema,
      }),
    ),
    v.description("This object represents a user's connection to a goal."),
  ),
])

export type GoalMembershipCompact = v.InferOutput<typeof GoalMembershipCompactSchema>

export const GoalMembershipBaseSchema = GoalMembershipCompactSchema

export type GoalMembershipBase = v.InferOutput<typeof GoalMembershipBaseSchema>

export const GoalMembershipResponseSchema = GoalMembershipCompactSchema

export type GoalMembershipResponse = v.InferOutput<typeof GoalMembershipResponseSchema>

export const GoalMetricBaseSchema = v.intersect([
  AsanaResourceSchema,
  v.partial(
    v.object({
      currency_code: v.pipe(
        v.nullable(v.string()),
        v.description(
          'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
        ),
        v.metadata({ examples: ['EUR'] }),
      ),
      current_display_value: v.pipe(
        v.string(),
        v.description('This string is the current value of a goal metric of type string.'),
        v.metadata({ examples: ['8.12'], readOnly: true }),
      ),
      current_number_value: v.pipe(
        v.number(),
        v.description('This number is the current value of a goal metric of type number.'),
        v.metadata({ examples: [8.12] }),
      ),
      initial_number_value: v.pipe(
        v.number(),
        v.description('This number is the start value of a goal metric of type number.'),
        v.metadata({ examples: [5.2] }),
      ),
      precision: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '*Conditional*. Only relevant for goal metrics of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
        ),
        v.metadata({ examples: [2] }),
      ),
      progress_source: v.pipe(
        v.picklist([
          'manual',
          'subgoal_progress',
          'project_task_completion',
          'project_milestone_completion',
          'external',
        ]),
        v.description(
          "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals or projects, or managed by an integration with an external data source, such as Salesforce.",
        ),
        v.metadata({ examples: ['manual'] }),
      ),
      resource_subtype: v.pipe(
        v.literal('number'),
        v.description(
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        ),
        v.metadata({ examples: ['number'], readOnly: true }),
      ),
      target_number_value: v.pipe(
        v.number(),
        v.description(
          'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
        ),
        v.metadata({ examples: [10.2] }),
      ),
      unit: v.pipe(
        v.picklist(['none', 'currency', 'percentage']),
        v.description('A supported unit of measure for the goal metric, or none.'),
      ),
    }),
  ),
])

export type GoalMetricBase = v.InferOutput<typeof GoalMetricBaseSchema>

export const GoalMetricCurrentValueRequestSchema = v.intersect([
  AsanaResourceSchema,
  v.partial(
    v.object({
      current_number_value: v.pipe(
        v.number(),
        v.description(
          '*Conditional*. This number is the current value of a goal metric of type number.',
        ),
        v.metadata({ examples: [8.12] }),
      ),
    }),
  ),
])

export type GoalMetricCurrentValueRequest = v.InferOutput<
  typeof GoalMetricCurrentValueRequestSchema
>

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = v.InferOutput<typeof GoalMetricRequestSchema>

export const GoalRelationshipCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        contribution_weight: v.pipe(
          v.number(),
          v.description(
            "The weight that the supporting resource's progress contributes to the supported goal's progress. This can only be 0 or 1.",
          ),
          v.metadata({ examples: [1] }),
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
              'The supporting resource that supports the goal. This can be either a project, portfolio, or goal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, or a portfolio.',
    ),
  ),
])

export type GoalRelationshipCompact = v.InferOutput<typeof GoalRelationshipCompactSchema>

export const GoalRelationshipBaseSchema = v.intersect([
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
])

export type GoalRelationshipBase = v.InferOutput<typeof GoalRelationshipBaseSchema>

export const GoalRelationshipRequestSchema = v.intersect([GoalRelationshipBaseSchema, v.object({})])

export type GoalRelationshipRequest = v.InferOutput<typeof GoalRelationshipRequestSchema>

export const GoalRelationshipResponseSchema = v.intersect([
  GoalRelationshipBaseSchema,
  v.object({}),
])

export type GoalRelationshipResponse = v.InferOutput<typeof GoalRelationshipResponseSchema>

export const GoalRemoveSubgoalRequestSchema = v.object({
  subgoal: v.pipe(
    v.string(),
    v.description('The goal gid to remove as subgoal from the parent goal'),
    v.metadata({ examples: ['1331'] }),
  ),
})

export type GoalRemoveSubgoalRequest = v.InferOutput<typeof GoalRemoveSubgoalRequestSchema>

export const GoalRemoveSupportingRelationshipRequestSchema = v.object({
  supporting_resource: v.pipe(
    v.string(),
    v.description(
      'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, or portfolio.',
    ),
    v.metadata({ examples: ['12345'] }),
  ),
})

export type GoalRemoveSupportingRelationshipRequest = v.InferOutput<
  typeof GoalRemoveSupportingRelationshipRequestSchema
>

export const GoalRequestSchema = v.intersect([
  GoalBaseSchema,
  v.partial(
    v.object({
      followers: v.pipe(
        v.array(v.pipe(v.string(), v.description('The `gid` of a user.'))),
        v.metadata({ examples: [['12345']] }),
      ),
      owner: v.pipe(
        v.nullable(v.string()),
        v.description('The `gid` of a user.'),
        v.metadata({ examples: ['12345'] }),
      ),
      team: v.pipe(
        v.nullable(v.string()),
        v.description(
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      time_period: v.pipe(
        v.nullable(v.string()),
        v.description('The `gid` of a time period.'),
        v.metadata({ examples: ['12345'] }),
      ),
      workspace: v.pipe(
        v.string(),
        v.description('The `gid` of a workspace.'),
        v.metadata({ examples: ['12345'] }),
      ),
    }),
  ),
])

export type GoalRequest = v.InferOutput<typeof GoalRequestSchema>

export const StatusUpdateCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        resource_subtype: v.pipe(
          v.picklist(['project_status_update', 'portfolio_status_update', 'goal_status_update']),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
          ),
          v.metadata({ examples: ['project_status_update'], readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the status update.'),
          v.metadata({ examples: ['Status Update - Jun 15'] }),
        ),
      }),
    ),
    v.description(
      "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the project.",
    ),
  ),
])

export type StatusUpdateCompact = v.InferOutput<typeof StatusUpdateCompactSchema>

export const LikeSchema = v.pipe(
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
)

export type Like = v.InferOutput<typeof LikeSchema>

export const TeamCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the team.'),
          v.metadata({ examples: ['Marketing'] }),
        ),
      }),
    ),
    v.description(
      'A *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
    ),
  ),
])

export type TeamCompact = v.InferOutput<typeof TeamCompactSchema>

export const TimePeriodCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.partial(
    v.object({
      display_name: v.pipe(
        v.string(),
        v.description('A string representing the cadence code and the fiscal year.'),
        v.metadata({ examples: ['Q1 FY22'] }),
      ),
      end_on: v.pipe(
        v.string(),
        v.description('The localized end date of the time period in `YYYY-MM-DD` format.'),
        v.metadata({ examples: ['2019-09-14'] }),
      ),
      period: v.pipe(
        v.picklist(['FY', 'H1', 'H2', 'Q1', 'Q2', 'Q3', 'Q4']),
        v.description(
          'The cadence and index of the time period. The value is one of: `FY`, `H1`, `H2`, `Q1`, `Q2`, `Q3`, or `Q4`.',
        ),
        v.metadata({ examples: ['Q1'] }),
      ),
      start_on: v.pipe(
        v.string(),
        v.description('The localized start date of the time period in `YYYY-MM-DD` format.'),
        v.metadata({ examples: ['2019-09-13'] }),
      ),
    }),
  ),
])

export type TimePeriodCompact = v.InferOutput<typeof TimePeriodCompactSchema>

export const WorkspaceCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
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
])

export type WorkspaceCompact = v.InferOutput<typeof WorkspaceCompactSchema>

export const GoalResponseSchema = v.intersect([
  GoalBaseSchema,
  v.partial(
    v.object({
      current_status_update: v.pipe(
        v.nullable(StatusUpdateCompactSchema),
        v.description('The latest `status_update` posted to this goal.'),
      ),
      followers: v.pipe(
        v.array(UserCompactSchema),
        v.description('Array of users who are members of this goal.'),
      ),
      likes: v.pipe(
        v.array(LikeSchema),
        v.description('Array of likes for users who have liked this goal.'),
        v.metadata({ readOnly: true }),
      ),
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
      num_likes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of users who have liked this goal.'),
        v.metadata({ examples: [5], readOnly: true }),
      ),
      owner: v.intersect([UserCompactSchema, v.nullable(v.object({}))]),
      team: v.pipe(
        v.intersect([TeamCompactSchema, v.nullable(v.object({}))]),
        v.description(
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        ),
      ),
      time_period: v.intersect([TimePeriodCompactSchema, v.nullable(v.object({}))]),
      workspace: v.intersect([WorkspaceCompactSchema, v.object({})]),
    }),
  ),
])

export type GoalResponse = v.InferOutput<typeof GoalResponseSchema>

export const ProjectTemplateCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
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
])

export type ProjectTemplateCompact = v.InferOutput<typeof ProjectTemplateCompactSchema>

export const JobCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        new_project: ProjectCompactSchema,
        new_project_template: ProjectTemplateCompactSchema,
        new_task: TaskCompactSchema,
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['duplicate_task'], readOnly: true }),
        ),
        status: v.pipe(
          v.picklist(['not_started', 'in_progress', 'succeeded', 'failed']),
          v.description(
            'The current status of this job. The value is one of: `not_started`, `in_progress`, `succeeded`, or `failed`.',
          ),
          v.metadata({ examples: ['in_progress'], readOnly: true }),
        ),
      }),
    ),
    v.description('A *job* is an object representing a process that handles asynchronous work.'),
  ),
])

export type JobCompact = v.InferOutput<typeof JobCompactSchema>

export const JobBaseSchema = JobCompactSchema

export type JobBase = v.InferOutput<typeof JobBaseSchema>

export const JobResponseSchema = JobCompactSchema

export type JobResponse = v.InferOutput<typeof JobResponseSchema>

export const ModifyDependenciesRequestSchema = v.pipe(
  v.partial(
    v.object({
      dependencies: v.pipe(
        v.array(v.string()),
        v.description('An array of task gids that a task depends on.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ dependencies: ['133713', '184253'] }] }),
)

export type ModifyDependenciesRequest = v.InferOutput<typeof ModifyDependenciesRequestSchema>

export const ModifyDependentsRequestSchema = v.pipe(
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
)

export type ModifyDependentsRequest = v.InferOutput<typeof ModifyDependentsRequestSchema>

export const OrganizationExportCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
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
            'Download this URL to retreive the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
          ),
          v.metadata({
            examples: [
              'https://asana-export.s3.amazonaws.com/export-4632784536274-20170127-43246.json.gz?AWSAccessKeyId=xxxxxxxx',
            ],
            readOnly: true,
          }),
        ),
        organization: WorkspaceCompactSchema,
        state: v.pipe(
          v.picklist(['pending', 'started', 'finished', 'error']),
          v.description('The current state of the export.'),
          v.metadata({ examples: ['started'], readOnly: true }),
        ),
      }),
    ),
    v.description(
      'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
    ),
  ),
])

export type OrganizationExportCompact = v.InferOutput<typeof OrganizationExportCompactSchema>

export const OrganizationExportBaseSchema = OrganizationExportCompactSchema

export type OrganizationExportBase = v.InferOutput<typeof OrganizationExportBaseSchema>

export const OrganizationExportRequestSchema = v.pipe(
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
)

export type OrganizationExportRequest = v.InferOutput<typeof OrganizationExportRequestSchema>

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export type OrganizationExportResponse = v.InferOutput<typeof OrganizationExportResponseSchema>

export const PortfolioAddItemRequestSchema = v.object({
  insert_after: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      ),
      v.metadata({ examples: ['1331'] }),
    ),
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
  item: v.pipe(
    v.string(),
    v.description('The item to add to the portfolio.'),
    v.metadata({ examples: ['1331'] }),
  ),
})

export type PortfolioAddItemRequest = v.InferOutput<typeof PortfolioAddItemRequestSchema>

export const PortfolioCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the portfolio.'),
          v.metadata({ examples: ['Bug Portfolio'] }),
        ),
      }),
    ),
    v.description(
      'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/docs/asana-project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 500 items and, like projects, a max of 20 custom fields.',
    ),
  ),
])

export type PortfolioCompact = v.InferOutput<typeof PortfolioCompactSchema>

export const PortfolioBaseSchema = v.intersect([
  PortfolioCompactSchema,
  v.partial(
    v.object({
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
    }),
  ),
])

export type PortfolioBase = v.InferOutput<typeof PortfolioBaseSchema>

export const PortfolioMembershipCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        portfolio: v.pipe(
          PortfolioCompactSchema,
          v.description(
            '[Opt In](/docs/input-output-options). The portfolio the user is a member of.',
          ),
        ),
        user: UserCompactSchema,
      }),
    ),
    v.description('This object determines if a user is a member of a portfolio.'),
  ),
])

export type PortfolioMembershipCompact = v.InferOutput<typeof PortfolioMembershipCompactSchema>

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = v.InferOutput<typeof PortfolioMembershipBaseSchema>

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = v.InferOutput<typeof PortfolioMembershipResponseSchema>

export const PortfolioRemoveItemRequestSchema = v.object({
  item: v.pipe(
    v.string(),
    v.description('The item to remove from the portfolio.'),
    v.metadata({ examples: ['1331'] }),
  ),
})

export type PortfolioRemoveItemRequest = v.InferOutput<typeof PortfolioRemoveItemRequestSchema>

export const PortfolioRequestSchema = v.intersect([
  PortfolioBaseSchema,
  v.partial(
    v.object({
      members: v.pipe(
        v.array(v.pipe(v.string(), v.description('Gid of an object.'))),
        v.description(
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        ),
        v.metadata({ examples: [['52164', '15363']], readOnly: true }),
      ),
      public: v.pipe(
        v.boolean(),
        v.description('True if the portfolio is public to its workspace members.'),
        v.metadata({ examples: [false] }),
      ),
      workspace: v.pipe(
        v.string(),
        v.description('Gid of an object.'),
        v.metadata({ examples: ['167589'] }),
      ),
    }),
  ),
])

export type PortfolioRequest = v.InferOutput<typeof PortfolioRequestSchema>

export const PortfolioResponseSchema = v.intersect([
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
      current_status_update: v.pipe(
        v.nullable(StatusUpdateCompactSchema),
        v.description('The latest `status_update` posted to this portfolio.'),
      ),
      custom_field_settings: v.pipe(
        v.array(CustomFieldSettingResponseSchema),
        v.description('Array of custom field settings applied to the portfolio.'),
      ),
      custom_fields: v.pipe(
        v.array(CustomFieldCompactSchema),
        v.description('Array of Custom Fields.'),
      ),
      due_on: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The localized day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
        ),
        v.metadata({ examples: ['2019-09-15'] }),
      ),
      members: v.pipe(v.array(UserCompactSchema), v.metadata({ readOnly: true })),
      owner: UserCompactSchema,
      permalink_url: v.pipe(
        v.string(),
        v.description('A url that points directly to the object within Asana.'),
        v.metadata({
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      public: v.pipe(
        v.boolean(),
        v.description('True if the portfolio is public to its workspace members.'),
        v.metadata({ examples: [false] }),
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
      workspace: v.intersect([
        WorkspaceCompactSchema,
        v.pipe(
          v.object({}),
          v.description(
            '*Create-only*. The workspace or organization that the portfolio belongs to.',
          ),
        ),
      ]),
    }),
  ),
])

export type PortfolioResponse = v.InferOutput<typeof PortfolioResponseSchema>

export const PreviewSchema = v.pipe(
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
        v.description('HTML formatted text for the body of the preview.'),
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
)

export type Preview = v.InferOutput<typeof PreviewSchema>

export const ProjectStatusCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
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
])

export type ProjectStatusCompact = v.InferOutput<typeof ProjectStatusCompactSchema>

export const ProjectStatusBaseSchema = v.intersect([
  ProjectStatusCompactSchema,
  v.object({
    color: v.pipe(
      v.picklist(['green', 'yellow', 'red', 'blue']),
      v.description('The color associated with the status update.'),
    ),
    html_text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
        ),
        v.metadata({
          examples: [
            '<body>The project <strong>is</strong> moving forward according to plan...</body>',
          ],
        }),
      ),
    ),
    text: v.pipe(
      v.string(),
      v.description('The text content of the status update.'),
      v.metadata({ examples: ['The project is moving forward according to plan...'] }),
    ),
  }),
])

export type ProjectStatusBase = v.InferOutput<typeof ProjectStatusBaseSchema>

export const ProjectStatusResponseSchema = v.intersect([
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
])

export type ProjectStatusResponse = v.InferOutput<typeof ProjectStatusResponseSchema>

export const ProjectBaseSchema = v.intersect([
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
          ]),
        ),
        v.description('Color of the project.'),
        v.metadata({ examples: ['light-green'] }),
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
      current_status: v.pipe(
        v.nullable(ProjectStatusResponseSchema),
        v.description(
          '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
        ),
      ),
      current_status_update: v.pipe(
        v.nullable(StatusUpdateCompactSchema),
        v.description('The latest `status_update` posted to this project.'),
      ),
      custom_field_settings: v.pipe(
        v.array(CustomFieldSettingResponseSchema),
        v.description('Array of Custom Field Settings (in compact form).'),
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
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
          '[Opt In](/docs/input-output-options). The notes of the project with formatting as HTML.',
        ),
        v.metadata({ examples: ['<body>These are things we need to purchase.</body>'] }),
      ),
      is_template: v.pipe(
        v.boolean(),
        v.description(
          '[Opt In](/docs/input-output-options). *Deprecated - please use a project template endpoint instead (more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432)).* Determines if the project is a template.',
        ),
        v.metadata({ examples: [false] }),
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
        v.description('True if the project is public to its team.'),
        v.metadata({ examples: [false] }),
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
      workspace: v.intersect([
        WorkspaceCompactSchema,
        v.pipe(
          v.object({}),
          v.description(
            '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ]),
    }),
  ),
])

export type ProjectBase = v.InferOutput<typeof ProjectBaseSchema>

export const ProjectBriefCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.object({}),
    v.description(
      'A *Project Brief* allows you to explain the what and why of the project to your team.',
    ),
  ),
])

export type ProjectBriefCompact = v.InferOutput<typeof ProjectBriefCompactSchema>

export const ProjectBriefBaseSchema = v.intersect([
  ProjectBriefCompactSchema,
  v.partial(
    v.object({
      html_text: v.pipe(
        v.string(),
        v.description('HTML formatted text for the project brief.'),
        v.metadata({ examples: ['<body>This is a <strong>project brief</strong>.</body>'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the project brief.'),
        v.metadata({ examples: ['Stuff to buy — Project Brief'] }),
      ),
    }),
  ),
])

export type ProjectBriefBase = v.InferOutput<typeof ProjectBriefBaseSchema>

export const ProjectBriefRequestSchema = v.intersect([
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
])

export type ProjectBriefRequest = v.InferOutput<typeof ProjectBriefRequestSchema>

export const ProjectBriefResponseSchema = v.intersect([
  ProjectBriefBaseSchema,
  v.partial(
    v.object({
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
      text: v.pipe(
        v.string(),
        v.description('[Opt In](/docs/input-output-options). The plain text of the project brief.'),
        v.metadata({ examples: ['This is a project brief.'] }),
      ),
    }),
  ),
])

export type ProjectBriefResponse = v.InferOutput<typeof ProjectBriefResponseSchema>

export const ProjectDuplicateRequestSchema = v.object({
  include: v.optional(
    v.pipe(
      v.picklist([
        'members',
        'notes',
        'forms',
        'task_notes',
        'task_assignee',
        'task_subtasks',
        'task_attachments',
        'task_dates',
        'task_dependencies',
        'task_followers',
        'task_tags',
        'task_projects',
      ]),
      v.description(
        'The elements that will be duplicated to the new project. Tasks are always included.',
      ),
      v.metadata({ examples: [['members', 'task_notes']] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the new project.'),
    v.metadata({ examples: ['New Project Name'] }),
  ),
  schedule_dates: v.optional(
    v.pipe(
      v.object({
        due_on: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
            ),
            v.metadata({ examples: ['2019-05-21'] }),
          ),
        ),
        should_skip_weekends: v.pipe(
          v.boolean(),
          v.description('Determines if the auto-shifted dates should skip weekends.'),
          v.metadata({ examples: [true] }),
        ),
        start_on: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
            ),
            v.metadata({ examples: ['2019-05-21'] }),
          ),
        ),
      }),
      v.description(
        'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires either `start_on` or `due_on`, but not both.',
      ),
    ),
  ),
  team: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Sets the team of the new project. If team is not defined, the new project will be in the same team as the the original project.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
})

export type ProjectDuplicateRequest = v.InferOutput<typeof ProjectDuplicateRequestSchema>

export const ProjectMembershipCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(v.object({ user: UserCompactSchema })),
    v.description(
      'With the introduction of “comment-only” projects in Asana, a user’s membership in a project comes with associated permissions. These permissions (whether a user has full access to the project or comment-only access) are accessible through the project memberships endpoints described here.',
    ),
  ),
])

export type ProjectMembershipCompact = v.InferOutput<typeof ProjectMembershipCompactSchema>

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = v.InferOutput<typeof ProjectMembershipBaseSchema>

export const ProjectMembershipResponseSchema = v.intersect([
  ProjectMembershipCompactSchema,
  v.partial(
    v.object({
      project: v.pipe(
        ProjectCompactSchema,
        v.description('[Opt In](/docs/input-output-options). The project the user is a member of.'),
      ),
      write_access: v.pipe(
        v.picklist(['full_write', 'comment_only']),
        v.description(
          'Whether the user has full access to the project or has comment-only access.',
        ),
        v.metadata({ examples: ['full_write'], readOnly: true }),
      ),
    }),
  ),
])

export type ProjectMembershipResponse = v.InferOutput<typeof ProjectMembershipResponseSchema>

export const ProjectRequestSchema = v.intersect([
  ProjectBaseSchema,
  v.partial(
    v.object({
      custom_fields: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description('"{custom_field_gid}" => Value (Can be text, number, etc.)'),
          ),
        ),
        v.description(
          'An object where each key is a Custom Field GID and each value is an enum GID, string, number, or object.',
        ),
        v.metadata({ examples: [{ '4578152156': 'Not Started', '5678904321': 'On Hold' }] }),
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
        v.description('The team that this project is shared with.'),
        v.metadata({ examples: ['12345'] }),
      ),
    }),
  ),
])

export type ProjectRequest = v.InferOutput<typeof ProjectRequestSchema>

export const ProjectResponseSchema = v.intersect([
  ProjectBaseSchema,
  v.partial(
    v.object({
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
      completed_by: v.pipe(
        v.nullable(UserCompactSchema),
        v.description(
          'The user that marked this project complete, or null if the project is not completed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      created_from_template: v.intersect([
        ProjectTemplateCompactSchema,
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            '[Opt In](/docs/input-output-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
          ),
        ),
      ]),
      custom_fields: v.pipe(
        v.array(CustomFieldCompactSchema),
        v.description('Array of Custom Fields.'),
        v.metadata({ readOnly: true }),
      ),
      followers: v.pipe(
        v.array(UserCompactSchema),
        v.description(
          'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        ),
        v.metadata({ readOnly: true }),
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
      owner: v.pipe(
        v.nullable(UserCompactSchema),
        v.description('The current owner of the project, may be null.'),
      ),
      permalink_url: v.pipe(
        v.string(),
        v.description('A url that points directly to the object within Asana.'),
        v.metadata({
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      project_brief: v.intersect([
        ProjectBriefCompactSchema,
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            '[Opt In](/docs/input-output-options). The project brief associated with this project.',
          ),
        ),
      ]),
      team: v.intersect([
        TeamCompactSchema,
        v.pipe(v.object({}), v.description('The team that this project is shared with.')),
      ]),
    }),
  ),
])

export type ProjectResponse = v.InferOutput<typeof ProjectResponseSchema>

export const ProjectSaveAsTemplateRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the new project template.'),
    v.metadata({ examples: ['New Project Template'] }),
  ),
  public: v.pipe(
    v.boolean(),
    v.description('Sets the project template to public to its team.'),
    v.metadata({ examples: [true] }),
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
})

export type ProjectSaveAsTemplateRequest = v.InferOutput<typeof ProjectSaveAsTemplateRequestSchema>

export const ProjectSectionInsertRequestSchema = v.object({
  after_section: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Insert the given section immediately after the section specified by this parameter.',
      ),
      v.metadata({ examples: ['987654'] }),
    ),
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
  project: v.pipe(
    v.string(),
    v.description('The project in which to reorder the given section.'),
    v.metadata({ examples: ['123456'] }),
  ),
  section: v.pipe(
    v.string(),
    v.description('The section to reorder.'),
    v.metadata({ examples: ['321654'] }),
  ),
})

export type ProjectSectionInsertRequest = v.InferOutput<typeof ProjectSectionInsertRequestSchema>

export const ProjectStatusRequestSchema = ProjectStatusBaseSchema

export type ProjectStatusRequest = v.InferOutput<typeof ProjectStatusRequestSchema>

export const ProjectTemplateBaseSchema = v.intersect([
  ProjectTemplateCompactSchema,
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
        v.description('Color of the project template.'),
        v.metadata({ examples: ['light-green'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Free-form textual information associated with the project template'),
        v.metadata({ examples: ['These are things we need to pack for a trip.'] }),
      ),
      html_description: v.pipe(
        v.string(),
        v.description('The description of the project template with formatting as HTML.'),
        v.metadata({ examples: ['<body>These are things we need to pack for a trip.</body>'] }),
      ),
      owner: v.pipe(
        v.nullable(UserCompactSchema),
        v.description('The current owner of the project template, may be null.'),
      ),
      public: v.pipe(
        v.boolean(),
        v.description('True if the project template is public to its team.'),
        v.metadata({ examples: [false] }),
      ),
      requested_dates: v.pipe(
        v.array(DateVariableCompactSchema),
        v.description(
          'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
        ),
        v.metadata({ readOnly: true }),
      ),
      team: TeamCompactSchema,
    }),
  ),
])

export type ProjectTemplateBase = v.InferOutput<typeof ProjectTemplateBaseSchema>

export const ProjectTemplateInstantiateProjectRequestSchema = v.object({
  is_strict: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the new project.'),
    v.metadata({ examples: ['New Project Name'] }),
  ),
  public: v.pipe(
    v.boolean(),
    v.description('Sets the project to public to its team.'),
    v.metadata({ examples: [true] }),
  ),
  requested_dates: v.optional(
    v.pipe(
      v.array(DateVariableRequestSchema),
      v.description('Array of mappings of date variables to calendar dates.'),
    ),
  ),
  team: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '*Conditional*. Sets the team of the new project. If the project template exists in an _organization_, you must specify a value for `team` and not `workspace`.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  workspace: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '*Conditional*. Sets the workspace of the new project. If the project template exists in a _workspace_, you must specify a value for `workspace` and not `team`.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
})

export type ProjectTemplateInstantiateProjectRequest = v.InferOutput<
  typeof ProjectTemplateInstantiateProjectRequestSchema
>

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = v.InferOutput<typeof ProjectTemplateResponseSchema>

export const RemoveCustomFieldSettingRequestSchema = v.object({
  custom_field: v.pipe(
    v.string(),
    v.description('The custom field to remove from this portfolio.'),
    v.metadata({ examples: ['14916'] }),
  ),
})

export type RemoveCustomFieldSettingRequest = v.InferOutput<
  typeof RemoveCustomFieldSettingRequestSchema
>

export const RemoveFollowersRequestSchema = v.object({
  followers: v.pipe(
    v.string(),
    v.description(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
    v.metadata({ examples: ['521621,621373'] }),
  ),
})

export type RemoveFollowersRequest = v.InferOutput<typeof RemoveFollowersRequestSchema>

export const RemoveMembersRequestSchema = v.object({
  members: v.pipe(
    v.string(),
    v.description(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
    v.metadata({ examples: ['521621,621373'] }),
  ),
})

export type RemoveMembersRequest = v.InferOutput<typeof RemoveMembersRequestSchema>

export const SectionCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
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
])

export type SectionCompact = v.InferOutput<typeof SectionCompactSchema>

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = v.InferOutput<typeof SectionBaseSchema>

export const SectionRequestSchema = v.pipe(
  v.looseObject({
    insert_after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
        ),
        v.metadata({ examples: ['987654'] }),
      ),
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
    name: v.pipe(
      v.string(),
      v.description(
        'The text to be displayed as the section name. This cannot be an empty string.',
      ),
      v.metadata({ examples: ['Next Actions'] }),
    ),
  }),
  v.check((input) => ['project'].every((key) => key in input)),
)

export type SectionRequest = v.InferOutput<typeof SectionRequestSchema>

export const SectionResponseSchema = v.intersect([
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
])

export type SectionResponse = v.InferOutput<typeof SectionResponseSchema>

export const SectionTaskInsertRequestSchema = v.object({
  insert_after: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
      ),
      v.metadata({ examples: ['987654'] }),
    ),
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
  task: v.pipe(
    v.string(),
    v.description('The task to add to this section.'),
    v.metadata({ examples: ['123456'] }),
  ),
})

export type SectionTaskInsertRequest = v.InferOutput<typeof SectionTaskInsertRequestSchema>

export const StatusUpdateBaseSchema = v.intersect([
  StatusUpdateCompactSchema,
  v.object({
    html_text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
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
        'The type associated with the status update. This represents the current state of the object this object is on.',
      ),
    ),
    text: v.pipe(
      v.string(),
      v.description('The text content of the status update.'),
      v.metadata({ examples: ['The project is moving forward according to plan...'] }),
    ),
  }),
])

export type StatusUpdateBase = v.InferOutput<typeof StatusUpdateBaseSchema>

export const StatusUpdateRequestSchema = v.intersect([
  StatusUpdateBaseSchema,
  v.object({
    parent: v.pipe(
      v.string(),
      v.description(
        'The id of parent to send this status update to. This can be a project, goal or portfolio.',
      ),
    ),
  }),
])

export type StatusUpdateRequest = v.InferOutput<typeof StatusUpdateRequestSchema>

export const StatusUpdateResponseSchema = v.intersect([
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
])

export type StatusUpdateResponse = v.InferOutput<typeof StatusUpdateResponseSchema>

export const StoryBaseSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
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
        html_text: v.pipe(
          v.string(),
          v.description(
            '[Opt In](/docs/input-output-options). HTML formatted text for a comment. This will not include the name of the creator.',
          ),
          v.metadata({ examples: ['<body>This is a comment.</body>'] }),
        ),
        is_pinned: v.pipe(
          v.boolean(),
          v.description('*Conditional*. Whether the story should be pinned on the resource.'),
          v.metadata({ examples: [false] }),
        ),
        resource_subtype: v.pipe(
          v.string(),
          v.description(
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          ),
          v.metadata({ examples: ['comment_added'], readOnly: true }),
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
        text: v.pipe(
          v.string(),
          v.description('The plain text of the comment to add. Cannot be used with html_text.'),
          v.metadata({ examples: ['This is a comment.'] }),
        ),
      }),
    ),
    v.description('A story represents an activity associated with an object in the Asana system.'),
  ),
])

export type StoryBase = v.InferOutput<typeof StoryBaseSchema>

export const StoryCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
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
])

export type StoryCompact = v.InferOutput<typeof StoryCompactSchema>

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = v.InferOutput<typeof StoryRequestSchema>

export const StoryResponseDatesSchema = v.pipe(
  v.partial(
    v.object({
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
    }),
  ),
  v.description('*Conditional*'),
  v.metadata({ readOnly: true }),
)

export type StoryResponseDates = v.InferOutput<typeof StoryResponseDatesSchema>

export const TagCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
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
])

export type TagCompact = v.InferOutput<typeof TagCompactSchema>

export const StoryResponseSchema = v.intersect([
  StoryBaseSchema,
  v.partial(
    v.object({
      assignee: v.pipe(
        UserCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      created_by: UserCompactSchema,
      custom_field: v.pipe(
        CustomFieldCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      dependency: v.pipe(
        TaskCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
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
      follower: v.pipe(
        UserCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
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
      is_editable: v.pipe(
        v.boolean(),
        v.description('*Conditional*. Whether the text of the story can be edited after creation.'),
        v.metadata({ examples: [false], readOnly: true }),
      ),
      is_edited: v.pipe(
        v.boolean(),
        v.description(
          '*Conditional*. Whether the text of the story has been edited after creation.',
        ),
        v.metadata({ examples: [false], readOnly: true }),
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
      new_approval_status: v.pipe(
        v.string(),
        v.description('*Conditional*. The new value of approval status.'),
        v.metadata({ examples: ['approved'], readOnly: true }),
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
      new_dates: StoryResponseDatesSchema,
      new_enum_value: v.pipe(
        EnumOptionSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      new_multi_enum_values: v.pipe(
        v.array(EnumOptionSchema),
        v.description('*Conditional*. The new value of a multi-enum custom field story.'),
        v.metadata({ readOnly: true }),
      ),
      new_name: v.pipe(
        v.string(),
        v.description('*Conditional*'),
        v.metadata({ examples: ['This is the New Name'], readOnly: true }),
      ),
      new_number_value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('*Conditional*'),
        v.metadata({ examples: [2], readOnly: true }),
      ),
      new_people_value: v.pipe(
        v.array(UserCompactSchema),
        v.description('*Conditional*. The new value of a people custom field story.'),
        v.metadata({ readOnly: true }),
      ),
      new_resource_subtype: v.pipe(
        v.string(),
        v.description('*Conditional*'),
        v.metadata({ examples: ['milestone'], readOnly: true }),
      ),
      new_section: v.pipe(
        SectionCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      new_text_value: v.pipe(
        v.string(),
        v.description('*Conditional*'),
        v.metadata({ examples: ['This is the New Text'], readOnly: true }),
      ),
      num_hearts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
        ),
        v.metadata({ examples: [5], readOnly: true }),
      ),
      num_likes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('*Conditional*. The number of users who have liked this story.'),
        v.metadata({ examples: [5], readOnly: true }),
      ),
      old_approval_status: v.pipe(
        v.string(),
        v.description('*Conditional*. The old value of approval status.'),
        v.metadata({ examples: ['pending'], readOnly: true }),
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
      old_dates: StoryResponseDatesSchema,
      old_enum_value: v.pipe(
        EnumOptionSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      old_multi_enum_values: v.pipe(
        v.array(EnumOptionSchema),
        v.description('*Conditional*. The old value of a multi-enum custom field story.'),
        v.metadata({ readOnly: true }),
      ),
      old_name: v.pipe(
        v.string(),
        v.description("*Conditional*'"),
        v.metadata({ examples: ['This was the Old Name'] }),
      ),
      old_number_value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('*Conditional*'),
        v.metadata({ examples: [1], readOnly: true }),
      ),
      old_people_value: v.pipe(
        v.array(UserCompactSchema),
        v.description('*Conditional*. The old value of a people custom field story.'),
        v.metadata({ readOnly: true }),
      ),
      old_resource_subtype: v.pipe(
        v.string(),
        v.description('*Conditional*'),
        v.metadata({ examples: ['default_task'], readOnly: true }),
      ),
      old_section: v.pipe(
        SectionCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      old_text_value: v.pipe(
        v.string(),
        v.description('*Conditional*'),
        v.metadata({ examples: ['This was the Old Text'], readOnly: true }),
      ),
      previews: v.pipe(
        v.array(PreviewSchema),
        v.description(
          '*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
        ),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(
        ProjectCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      source: v.pipe(
        v.picklist(['web', 'email', 'mobile', 'api', 'unknown']),
        v.description('The component of the Asana product the user used to trigger the story.'),
        v.metadata({ examples: ['web'], readOnly: true }),
      ),
      story: v.pipe(
        StoryCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      tag: v.pipe(TagCompactSchema, v.description('*Conditional*'), v.metadata({ readOnly: true })),
      target: v.intersect([
        TaskCompactSchema,
        v.pipe(
          v.object({}),
          v.description('The object this story is associated with. Currently may only be a task.'),
          v.metadata({ readOnly: true }),
        ),
      ]),
      task: v.pipe(
        TaskCompactSchema,
        v.description('*Conditional*'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['comment', 'system']),
        v.metadata({ examples: ['comment'], readOnly: true }),
      ),
    }),
  ),
])

export type StoryResponse = v.InferOutput<typeof StoryResponseSchema>

export const TagBaseSchema = v.intersect([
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
])

export type TagBase = v.InferOutput<typeof TagBaseSchema>

export const TagRequestSchema = v.intersect([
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
])

export type TagRequest = v.InferOutput<typeof TagRequestSchema>

export const TagResponseSchema = v.intersect([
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
      permalink_url: v.pipe(
        v.string(),
        v.description('A url that points directly to the object within Asana.'),
        v.metadata({
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      workspace: WorkspaceCompactSchema,
    }),
  ),
])

export type TagResponse = v.InferOutput<typeof TagResponseSchema>

export const TaskAddFollowersRequestSchema = v.object({
  followers: v.pipe(
    v.array(v.string()),
    v.description(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
    v.metadata({ examples: [['13579', '321654']] }),
  ),
})

export type TaskAddFollowersRequest = v.InferOutput<typeof TaskAddFollowersRequestSchema>

export const TaskAddProjectRequestSchema = v.object({
  insert_after: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A task in the project to insert the task after, or `null` to insert at the beginning of the list.',
      ),
      v.metadata({ examples: ['124816'] }),
    ),
  ),
  insert_before: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A task in the project to insert the task before, or `null` to insert at the end of the list.',
      ),
      v.metadata({ examples: ['432134'] }),
    ),
  ),
  project: v.pipe(
    v.string(),
    v.description('The project to add the task to.'),
    v.metadata({ examples: ['13579'] }),
  ),
  section: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A section in the project to insert the task into. The task will be inserted at the bottom of the section.',
      ),
      v.metadata({ examples: ['987654'] }),
    ),
  ),
})

export type TaskAddProjectRequest = v.InferOutput<typeof TaskAddProjectRequestSchema>

export const TaskAddTagRequestSchema = v.object({
  tag: v.pipe(
    v.string(),
    v.description('The tag to add to the task.'),
    v.metadata({ examples: ['13579'] }),
  ),
})

export type TaskAddTagRequest = v.InferOutput<typeof TaskAddTagRequestSchema>

export const TaskBaseSchema = v.intersect([
  TaskCompactSchema,
  v.partial(
    v.object({
      actual_time_minutes: v.pipe(
        v.nullable(v.number()),
        v.description(
          'This value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
        ),
        v.metadata({ examples: [200], readOnly: true }),
      ),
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
      completed_by: v.pipe(UserCompactSchema, v.metadata({ readOnly: true })),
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
          '[Opt In](/docs/input-output-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dependents: v.pipe(
        v.array(AsanaResourceSchema),
        v.description(
          '[Opt In](/docs/input-output-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
        ),
        v.metadata({ readOnly: true }),
      ),
      due_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
            data: v.pipe(v.string(), v.metadata({ examples: ['A blob of information.'] })),
            gid: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
          }),
        ),
        v.description(
          '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In] (/docs/input-output-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
        ),
        v.metadata({ examples: [{ data: 'A blob of information', gid: 'my_gid' }] }),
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
      html_notes: v.pipe(
        v.string(),
        v.description(
          '[Opt In](/docs/input-output-options). The notes of the text with formatting as HTML.',
        ),
        v.metadata({
          examples: ['<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>'],
        }),
      ),
      is_rendered_as_separator: v.pipe(
        v.boolean(),
        v.description(
          '[Opt In](/docs/input-output-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/docs/asana-sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`.',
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
        v.array(
          v.partial(v.object({ project: ProjectCompactSchema, section: SectionCompactSchema })),
        ),
        v.description(
          '*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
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
          'The time at which this task was last modified.\n\n*Note: This does not currently reflect any changes in\nassociations such as projects or comments that may have been\nadded or removed from the task.*',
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
          '[Opt In](/docs/input-output-options). The number of subtasks on this task.\n',
        ),
        v.metadata({ examples: [3], readOnly: true }),
      ),
      start_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
    }),
  ),
])

export type TaskBase = v.InferOutput<typeof TaskBaseSchema>

export const TaskCountResponseSchema = v.pipe(
  v.partial(
    v.object({
      num_completed_milestones: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of completed milestones in a project.'),
        v.metadata({ examples: [3] }),
      ),
      num_completed_tasks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of completed tasks in a project.'),
        v.metadata({ examples: [150] }),
      ),
      num_incomplete_milestones: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of incomplete milestones in a project.'),
        v.metadata({ examples: [7] }),
      ),
      num_incomplete_tasks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of incomplete tasks in a project.'),
        v.metadata({ examples: [50] }),
      ),
      num_milestones: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of milestones in a project.'),
        v.metadata({ examples: [10] }),
      ),
      num_tasks: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of tasks in a project.'),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.description('A response object returned from the task count endpoint.'),
)

export type TaskCountResponse = v.InferOutput<typeof TaskCountResponseSchema>

export const TaskDuplicateRequestSchema = v.partial(
  v.object({
    include: v.pipe(
      v.picklist([
        'notes',
        'assignee',
        'subtasks',
        'attachments',
        'tags',
        'followers',
        'projects',
        'dates',
        'dependencies',
        'parent',
      ]),
      v.description('The fields that will be duplicated to the new task.'),
      v.metadata({ examples: [['notes', 'assignee']] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the new task.'),
      v.metadata({ examples: ['New Task Name'] }),
    ),
  }),
)

export type TaskDuplicateRequest = v.InferOutput<typeof TaskDuplicateRequestSchema>

export const TaskRemoveFollowersRequestSchema = v.object({
  followers: v.pipe(
    v.array(v.string()),
    v.description(
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    ),
    v.metadata({ examples: [['13579', '321654']] }),
  ),
})

export type TaskRemoveFollowersRequest = v.InferOutput<typeof TaskRemoveFollowersRequestSchema>

export const TaskRemoveProjectRequestSchema = v.object({
  project: v.pipe(
    v.string(),
    v.description('The project to remove the task from.'),
    v.metadata({ examples: ['13579'] }),
  ),
})

export type TaskRemoveProjectRequest = v.InferOutput<typeof TaskRemoveProjectRequestSchema>

export const TaskRemoveTagRequestSchema = v.object({
  tag: v.pipe(
    v.string(),
    v.description('The tag to remove from the task.'),
    v.metadata({ examples: ['13579'] }),
  ),
})

export type TaskRemoveTagRequest = v.InferOutput<typeof TaskRemoveTagRequestSchema>

export const TaskRequestSchema = v.intersect([
  TaskBaseSchema,
  v.partial(
    v.object({
      assignee: v.pipe(
        v.nullable(v.string()),
        v.description('Gid of a user.'),
        v.metadata({ examples: ['12345'], readOnly: false }),
      ),
      assignee_section: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      custom_fields: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description('"{custom_field_gid}" => Value (Can be text, number, etc.)'),
          ),
        ),
        v.description(
          'An object where each key is a Custom Field GID and each value is an enum GID, string, number, object, or array.',
        ),
        v.metadata({ examples: [{ '4578152156': 'Not Started', '5678904321': 'On Hold' }] }),
      ),
      followers: v.pipe(
        v.array(v.pipe(v.string(), v.description('Gid of a user.'))),
        v.description(
          '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
        ),
        v.metadata({ examples: [['12345']] }),
      ),
      parent: v.pipe(
        v.nullable(v.string()),
        v.description('Gid of a task.'),
        v.metadata({ examples: ['12345'], readOnly: false }),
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
])

export type TaskRequest = v.InferOutput<typeof TaskRequestSchema>

export const TaskResponseSchema = v.intersect([
  TaskBaseSchema,
  v.partial(
    v.object({
      assignee: v.nullable(UserCompactSchema),
      assignee_section: v.nullable(
        v.intersect([
          SectionCompactSchema,
          v.pipe(
            v.any(),
            v.description(
              'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
            ),
          ),
        ]),
      ),
      custom_fields: v.pipe(
        v.array(CustomFieldResponseSchema),
        v.description(
          'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field-gid` endpoint.',
        ),
        v.metadata({ readOnly: true }),
      ),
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
      permalink_url: v.pipe(
        v.string(),
        v.description('A url that points directly to the object within Asana.'),
        v.metadata({
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      projects: v.pipe(
        v.array(ProjectCompactSchema),
        v.description(
          '*Create-only.* Array of projects this task is associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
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
    }),
  ),
])

export type TaskResponse = v.InferOutput<typeof TaskResponseSchema>

export const TaskSetParentRequestSchema = v.object({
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
  parent: v.pipe(
    v.string(),
    v.description('The new parent of the task, or `null` for no parent.'),
    v.metadata({ examples: ['987654'] }),
  ),
})

export type TaskSetParentRequest = v.InferOutput<typeof TaskSetParentRequestSchema>

export const TeamAddUserRequestSchema = v.pipe(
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
)

export type TeamAddUserRequest = v.InferOutput<typeof TeamAddUserRequestSchema>

export const TeamBaseSchema = TeamCompactSchema

export type TeamBase = v.InferOutput<typeof TeamBaseSchema>

export const TeamMembershipCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        is_guest: v.pipe(
          v.boolean(),
          v.description('Describes if the user is a guest in the team.'),
          v.metadata({ examples: [false] }),
        ),
        team: TeamCompactSchema,
        user: UserCompactSchema,
      }),
    ),
    v.description("This object represents a user's connection to a team."),
  ),
])

export type TeamMembershipCompact = v.InferOutput<typeof TeamMembershipCompactSchema>

export const TeamMembershipBaseSchema = TeamMembershipCompactSchema

export type TeamMembershipBase = v.InferOutput<typeof TeamMembershipBaseSchema>

export const TeamMembershipResponseSchema = TeamMembershipCompactSchema

export type TeamMembershipResponse = v.InferOutput<typeof TeamMembershipResponseSchema>

export const TeamRemoveUserRequestSchema = v.pipe(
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
)

export type TeamRemoveUserRequest = v.InferOutput<typeof TeamRemoveUserRequestSchema>

export const TeamRequestSchema = v.intersect([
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
        v.description('The description of the team with formatting as HTML.\n'),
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
    }),
  ),
])

export type TeamRequest = v.InferOutput<typeof TeamRequestSchema>

export const TeamResponseSchema = v.intersect([
  TeamCompactSchema,
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('[Opt In](/docs/input-output-options). The description of the team.\n'),
        v.metadata({ examples: ['All developers should be members of this team.'] }),
      ),
      html_description: v.pipe(
        v.string(),
        v.description(
          '[Opt In](/docs/input-output-options). The description of the team with formatting as HTML.\n',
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
    }),
  ),
])

export type TeamResponse = v.InferOutput<typeof TeamResponseSchema>

export const TimePeriodBaseSchema = v.intersect([
  TimePeriodCompactSchema,
  v.partial(v.object({ parent: TimePeriodCompactSchema })),
])

export type TimePeriodBase = v.InferOutput<typeof TimePeriodBaseSchema>

export const TimePeriodResponseSchema = v.intersect([TimePeriodBaseSchema, v.object({})])

export type TimePeriodResponse = v.InferOutput<typeof TimePeriodResponseSchema>

export const UserBaseSchema = UserCompactSchema

export type UserBase = v.InferOutput<typeof UserBaseSchema>

export const UserBaseResponseSchema = v.intersect([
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
              image_1024x1024: v.pipe(v.string(), v.url()),
              image_128x128: v.pipe(v.string(), v.url()),
              image_21x21: v.pipe(v.string(), v.url()),
              image_27x27: v.pipe(v.string(), v.url()),
              image_36x36: v.pipe(v.string(), v.url()),
              image_60x60: v.pipe(v.string(), v.url()),
            }),
          ),
        ),
        v.description(
          'A map of the user’s profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).',
        ),
        v.metadata({
          examples: [
            {
              image_1024x1024: 'https://...',
              image_128x128: 'https://...',
              image_21x21: 'https://...',
              image_27x27: 'https://...',
              image_36x36: 'https://...',
              image_60x60: 'https://...',
            },
          ],
          readOnly: true,
        }),
      ),
    }),
  ),
])

export type UserBaseResponse = v.InferOutput<typeof UserBaseResponseSchema>

export const UserRequestSchema = UserCompactSchema

export type UserRequest = v.InferOutput<typeof UserRequestSchema>

export const UserResponseSchema = v.intersect([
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
    }),
  ),
])

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserTaskListCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the user task list.'),
          v.metadata({ examples: ['My Tasks in My Workspace'] }),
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
      'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My Tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
    ),
  ),
])

export type UserTaskListCompact = v.InferOutput<typeof UserTaskListCompactSchema>

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = v.InferOutput<typeof UserTaskListBaseSchema>

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = v.InferOutput<typeof UserTaskListRequestSchema>

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = v.InferOutput<typeof UserTaskListResponseSchema>

export const WebhookCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(
      v.object({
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
      'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [Event](/docs/tocS_Event) schema.',
    ),
  ),
])

export type WebhookCompact = v.InferOutput<typeof WebhookCompactSchema>

export const WebhookFilterSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description(
          'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [Event](/docs/tocS_Event) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
        ),
        v.metadata({ examples: ['changed'] }),
      ),
      fields: v.pipe(
        v.array(v.string()),
        v.description(
          '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`',
        ),
        v.metadata({ examples: [['due_at', 'due_on', 'dependencies']] }),
      ),
      resource_subtype: v.pipe(
        v.string(),
        v.description(
          'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
        ),
        v.metadata({ examples: ['milestone'] }),
      ),
      resource_type: v.pipe(
        v.string(),
        v.description(
          'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
        ),
        v.metadata({ examples: ['task'] }),
      ),
    }),
  ),
  v.description(
    'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [Event](/docs/tocS_Event)',
  ),
)

export type WebhookFilter = v.InferOutput<typeof WebhookFilterSchema>

export const WebhookRequestSchema = v.object({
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
      examples: ['https://example.com/receive-webhook/7654?app_specific_param=app_specific_value'],
    }),
  ),
})

export type WebhookRequest = v.InferOutput<typeof WebhookRequestSchema>

export const WebhookResponseSchema = v.intersect([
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
    }),
  ),
])

export type WebhookResponse = v.InferOutput<typeof WebhookResponseSchema>

export const WebhookUpdateRequestSchema = v.partial(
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
)

export type WebhookUpdateRequest = v.InferOutput<typeof WebhookUpdateRequestSchema>

export const WorkspaceAddUserRequestSchema = v.pipe(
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
)

export type WorkspaceAddUserRequest = v.InferOutput<typeof WorkspaceAddUserRequestSchema>

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export type WorkspaceBase = v.InferOutput<typeof WorkspaceBaseSchema>

export const WorkspaceMembershipCompactSchema = v.intersect([
  AsanaResourceSchema,
  v.pipe(
    v.partial(v.object({ user: UserCompactSchema, workspace: WorkspaceCompactSchema })),
    v.description('This object determines if a user is a member of a workspace.'),
  ),
])

export type WorkspaceMembershipCompact = v.InferOutput<typeof WorkspaceMembershipCompactSchema>

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = v.InferOutput<typeof WorkspaceMembershipBaseSchema>

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = v.InferOutput<typeof WorkspaceMembershipRequestSchema>

export const WorkspaceMembershipResponseSchema = v.intersect([
  WorkspaceMembershipCompactSchema,
  v.partial(
    v.object({
      is_active: v.pipe(
        v.boolean(),
        v.description('Reflects if this user still a member of the workspace.'),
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
      user_task_list: v.pipe(
        UserTaskListCompactSchema,
        v.description('The user\'s "My Tasks" in the workspace.'),
        v.metadata({ readOnly: true }),
      ),
      vacation_dates: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              end_on: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
                ),
                v.metadata({ examples: ['2022-11-07'] }),
              ),
              start_on: v.pipe(
                v.string(),
                v.description(
                  "The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
                ),
                v.metadata({ examples: ['2022-11-05'] }),
              ),
            }),
          ),
        ),
        v.description(
          'Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type WorkspaceMembershipResponse = v.InferOutput<typeof WorkspaceMembershipResponseSchema>

export const WorkspaceRemoveUserRequestSchema = v.pipe(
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
)

export type WorkspaceRemoveUserRequest = v.InferOutput<typeof WorkspaceRemoveUserRequestSchema>

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export type WorkspaceRequest = v.InferOutput<typeof WorkspaceRequestSchema>

export const WorkspaceResponseSchema = v.intersect([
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
])

export type WorkspaceResponse = v.InferOutput<typeof WorkspaceResponseSchema>

export const ArchivedQueryParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const AttachmentPathGidParamsSchema = v.string()
export const AuditLogActorGidParamsSchema = v.string()
export const AuditLogActorTypeParamsSchema = v.picklist([
  'user',
  'asana',
  'asana_support',
  'anonymous',
  'external_administrator',
])
export const AuditLogEndAtParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const AuditLogEventTypeParamsSchema = v.string()
export const AuditLogResourceGidParamsSchema = v.string()
export const AuditLogStartAtParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CompletedSinceParamsSchema = v.string()
export const CustomFieldPathGidParamsSchema = v.string()
export const FieldsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const GoalPathGidParamsSchema = v.string()
export const GoalRelationshipPathGidParamsSchema = v.string()
export const JobPathGidParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const MemberParamsSchema = v.string()
export const MessagePathGidParamsSchema = v.string()
export const OffsetParamsSchema = v.string()
export const OrganizationExportPathGidParamsSchema = v.string()
export const ParentParamsSchema = v.string()
export const PortfolioMembershipPathGidParamsSchema = v.string()
export const PortfolioPathGidParamsSchema = v.string()
export const PortfolioQueryParamParamsSchema = v.string()
export const PrettyParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ProjectBriefPathGidParamsSchema = v.string()
export const ProjectMembershipPathGidParamsSchema = v.string()
export const ProjectPathGidParamsSchema = v.string()
export const ProjectStatusPathGidParamsSchema = v.string()
export const ProjectTemplatePathGidParamsSchema = v.string()
export const SectionPathGidParamsSchema = v.string()
export const StatusPathGidParamsSchema = v.string()
export const StoryPathGidParamsSchema = v.string()
export const TagPathGidParamsSchema = v.string()
export const TaskPathGidParamsSchema = v.string()
export const TeamMembershipPathGidParamsSchema = v.string()
export const TeamPathGidParamsSchema = v.string()
export const TeamQueryParamParamsSchema = v.string()
export const TimePeriodPathGidParamsSchema = v.string()
export const UserPathGidParamsSchema = v.string()
export const UserQueryParamParamsSchema = v.string()
export const UserTaskListPathGidParamsSchema = v.string()
export const WebhookPathGidParamsSchema = v.string()
export const WorkspaceMembershipPathGidParamsSchema = v.string()
export const WorkspacePathGidParamsSchema = v.string()
export const WorkspaceQueryParamParamsSchema = v.string()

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
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(v.string()),
    parent: v.string(),
  }),
  response: v.partial(v.object({ data: v.array(AttachmentCompactSchema) })),
})

export const postAttachmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  form: v.partial(
    v.object({
      connect_to_app: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
        ),
      ),
      file: v.pipe(v.file(), v.description('Required for `asana` attachments.\n')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Required identifier of the parent task, project, or project_brief, as a string.\n',
        ),
      ),
      resource_subtype: v.pipe(
        v.picklist(['asana', 'dropbox', 'gdrive', 'onedrive', 'box', 'vimeo', 'external']),
        v.description(
          'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
        ),
        v.metadata({ examples: ['external'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: AttachmentResponseSchema })),
})

export const getAttachmentsAttachmentGidHandler = defineHandler({
  param: v.object({ attachment_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: AttachmentResponseSchema })),
})

export const deleteAttachmentsAttachmentGidHandler = defineHandler({
  param: v.object({ attachment_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: BatchRequestSchema })),
  response: v.partial(v.object({ data: v.array(BatchResponseSchema) })),
})

export const postCustomFieldsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  json: v.partial(v.object({ data: CustomFieldRequestSchema })),
  response: v.partial(v.object({ data: CustomFieldResponseSchema })),
})

export const getCustomFieldsCustomFieldGidHandler = defineHandler({
  param: v.object({ custom_field_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: CustomFieldResponseSchema })),
})

export const putCustomFieldsCustomFieldGidHandler = defineHandler({
  param: v.object({ custom_field_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: CustomFieldRequestSchema })),
  response: v.partial(v.object({ data: CustomFieldResponseSchema })),
})

export const deleteCustomFieldsCustomFieldGidHandler = defineHandler({
  param: v.object({ custom_field_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postCustomFieldsCustomFieldGidEnumOptionsHandler = defineHandler({
  param: v.object({ custom_field_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  json: v.partial(v.object({ data: EnumOptionRequestSchema })),
  response: v.partial(v.object({ data: EnumOptionSchema })),
})

export const postCustomFieldsCustomFieldGidEnumOptionsInsertHandler = defineHandler({
  param: v.object({ custom_field_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: EnumOptionInsertRequestSchema })),
  response: v.partial(v.object({ data: EnumOptionSchema })),
})

export const putEnumOptionsEnumOptionGidHandler = defineHandler({
  param: v.object({ enum_option_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: EnumOptionRequestSchema })),
  response: v.partial(v.object({ data: EnumOptionSchema })),
})

export const getEventsHandler = defineHandler({
  query: v.object({
    resource: v.string(),
    sync: v.optional(v.string()),
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.array(EventResponseSchema),
        has_more: v.pipe(
          v.boolean(),
          v.description('Indicates whether there are more events to pull.'),
          v.metadata({ examples: [true] }),
        ),
        sync: v.pipe(
          v.string(),
          v.description('A sync token to be used with the next call to the /events endpoint.'),
          v.metadata({ examples: ['de4774f6915eae04714ca93bb2f5ee81'] }),
        ),
      }),
    ),
    v.description(
      'The full record for all events that have occurred since the sync token was created.',
    ),
  ),
})

export const getGoalRelationshipsHandler = defineHandler({
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    supported_goal: v.string(),
    resource_subtype: v.optional(v.string()),
  }),
  response: v.partial(v.object({ data: v.array(GoalRelationshipCompactSchema) })),
})

export const getGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: v.object({ goal_relationship_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: GoalRelationshipResponseSchema })),
})

export const putGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: v.object({ goal_relationship_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: GoalRelationshipRequestSchema })),
  response: v.partial(v.object({ data: GoalRelationshipResponseSchema })),
})

export const getGoalsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
      portfolio: v.string(),
      project: v.string(),
      is_workspace_level: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      team: v.string(),
      workspace: v.string(),
      time_periods: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(GoalCompactSchema) })),
})

export const postGoalsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  json: v.partial(v.object({ data: GoalRequestSchema })),
  response: v.partial(v.object({ data: GoalResponseSchema })),
})

export const getGoalsGoalGidHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: GoalResponseSchema })),
})

export const putGoalsGoalGidHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: GoalRequestSchema })),
  response: v.partial(v.object({ data: GoalResponseSchema })),
})

export const deleteGoalsGoalGidHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postGoalsGoalGidAddFollowersHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskAddFollowersRequestSchema })),
  response: v.partial(v.object({ data: GoalResponseSchema })),
})

export const postGoalsGoalGidAddSupportingRelationshipHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: GoalAddSupportingRelationshipRequestSchema })),
  response: v.partial(v.object({ data: GoalRelationshipResponseSchema })),
})

export const getGoalsGoalGidParentGoalsHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(GoalCompactSchema) })),
})

export const postGoalsGoalGidRemoveFollowersHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskAddFollowersRequestSchema })),
  response: v.partial(v.object({ data: GoalResponseSchema })),
})

export const postGoalsGoalGidRemoveSupportingRelationshipHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: GoalRemoveSupportingRelationshipRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postGoalsGoalGidSetMetricHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: GoalMetricBaseSchema })),
  response: v.partial(v.object({ data: GoalResponseSchema })),
})

export const postGoalsGoalGidSetMetricCurrentValueHandler = defineHandler({
  param: v.object({ goal_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: GoalMetricCurrentValueRequestSchema })),
  response: v.partial(v.object({ data: GoalResponseSchema })),
})

export const getJobsJobGidHandler = defineHandler({
  param: v.object({ job_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: JobCompactSchema })),
})

export const postOrganizationExportsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  json: v.partial(v.object({ data: OrganizationExportRequestSchema })),
  response: v.partial(v.object({ data: OrganizationExportCompactSchema })),
})

export const getOrganizationExportsOrganizationExportGidHandler = defineHandler({
  param: v.object({ organization_export_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: OrganizationExportCompactSchema })),
})

export const getPortfolioMembershipsHandler = defineHandler({
  query: v.partial(
    v.object({
      portfolio: v.string(),
      workspace: v.string(),
      user: v.string(),
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(PortfolioMembershipCompactSchema) })),
})

export const getPortfolioMembershipsPortfolioMembershipGidHandler = defineHandler({
  param: v.object({ portfolio_membership_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: PortfolioMembershipCompactSchema })),
})

export const getPortfoliosHandler = defineHandler({
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(v.string()),
    workspace: v.string(),
    owner: v.string(),
  }),
  response: v.partial(v.object({ data: v.array(PortfolioCompactSchema) })),
})

export const postPortfoliosHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: PortfolioRequestSchema })),
  response: v.partial(v.object({ data: PortfolioResponseSchema })),
})

export const getPortfoliosPortfolioGidHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: PortfolioResponseSchema })),
})

export const putPortfoliosPortfolioGidHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: PortfolioRequestSchema })),
  response: v.partial(v.object({ data: PortfolioResponseSchema })),
})

export const deletePortfoliosPortfolioGidHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postPortfoliosPortfolioGidAddCustomFieldSettingHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.partial(v.object({ data: AddCustomFieldSettingRequestSchema })),
  response: v.partial(v.object({ data: CustomFieldSettingResponseSchema })),
})

export const postPortfoliosPortfolioGidAddItemHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: PortfolioAddItemRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postPortfoliosPortfolioGidAddMembersHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: AddMembersRequestSchema })),
  response: v.partial(v.object({ data: PortfolioResponseSchema })),
})

export const getPortfoliosPortfolioGidCustomFieldSettingsHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(CustomFieldSettingResponseSchema) })),
})

export const getPortfoliosPortfolioGidItemsHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectCompactSchema) })),
})

export const getPortfoliosPortfolioGidPortfolioMembershipsHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      user: v.string(),
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(PortfolioMembershipCompactSchema) })),
})

export const postPortfoliosPortfolioGidRemoveCustomFieldSettingHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.partial(v.object({ data: RemoveCustomFieldSettingRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postPortfoliosPortfolioGidRemoveItemHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: PortfolioRemoveItemRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postPortfoliosPortfolioGidRemoveMembersHandler = defineHandler({
  param: v.object({ portfolio_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: RemoveMembersRequestSchema })),
  response: v.partial(v.object({ data: PortfolioResponseSchema })),
})

export const getProjectBriefsProjectBriefGidHandler = defineHandler({
  param: v.object({ project_brief_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ProjectBriefResponseSchema })),
})

export const putProjectBriefsProjectBriefGidHandler = defineHandler({
  param: v.object({ project_brief_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectBriefRequestSchema })),
  response: v.partial(v.object({ data: ProjectBriefResponseSchema })),
})

export const deleteProjectBriefsProjectBriefGidHandler = defineHandler({
  param: v.object({ project_brief_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getProjectMembershipsProjectMembershipGidHandler = defineHandler({
  param: v.object({ project_membership_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ProjectMembershipResponseSchema })),
})

export const getProjectStatusesProjectStatusGidHandler = defineHandler({
  param: v.object({ project_status_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ProjectStatusResponseSchema })),
})

export const deleteProjectStatusesProjectStatusGidHandler = defineHandler({
  param: v.object({ project_status_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getProjectTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      workspace: v.string(),
      team: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectTemplateCompactSchema) })),
})

export const getProjectTemplatesProjectTemplateGidHandler = defineHandler({
  param: v.object({ project_template_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ProjectTemplateResponseSchema })),
})

export const postProjectTemplatesProjectTemplateGidInstantiateProjectHandler = defineHandler({
  param: v.object({ project_template_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectTemplateInstantiateProjectRequestSchema })),
  response: v.partial(v.object({ data: JobCompactSchema })),
})

export const getProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
      workspace: v.string(),
      team: v.string(),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectCompactSchema) })),
})

export const postProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectRequestSchema })),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const getProjectsProjectGidHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const putProjectsProjectGidHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectRequestSchema })),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const deleteProjectsProjectGidHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postProjectsProjectGidAddCustomFieldSettingHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.partial(v.object({ data: AddCustomFieldSettingRequestSchema })),
  response: v.partial(v.object({ data: CustomFieldSettingResponseSchema })),
})

export const postProjectsProjectGidAddFollowersHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: AddFollowersRequestSchema })),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const postProjectsProjectGidAddMembersHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: AddMembersRequestSchema })),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const getProjectsProjectGidCustomFieldSettingsHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(CustomFieldSettingResponseSchema) })),
})

export const postProjectsProjectGidDuplicateHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectDuplicateRequestSchema })),
  response: v.partial(v.object({ data: JobCompactSchema })),
})

export const postProjectsProjectGidProjectBriefsHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectBriefRequestSchema })),
  response: v.partial(v.object({ data: ProjectBriefResponseSchema })),
})

export const getProjectsProjectGidProjectMembershipsHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      user: v.string(),
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectMembershipCompactSchema) })),
})

export const getProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectStatusCompactSchema) })),
})

export const postProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectStatusBaseSchema })),
  response: v.partial(v.object({ data: ProjectStatusResponseSchema })),
})

export const postProjectsProjectGidRemoveCustomFieldSettingHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.partial(v.object({ data: RemoveCustomFieldSettingRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postProjectsProjectGidRemoveFollowersHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: RemoveFollowersRequestSchema })),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const postProjectsProjectGidRemoveMembersHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: RemoveMembersRequestSchema })),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const postProjectsProjectGidSaveAsTemplateHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectSaveAsTemplateRequestSchema })),
  response: v.partial(v.object({ data: JobCompactSchema })),
})

export const getProjectsProjectGidSectionsHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(SectionCompactSchema) })),
})

export const postProjectsProjectGidSectionsHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: SectionRequestSchema })),
  response: v.partial(v.object({ data: SectionResponseSchema })),
})

export const postProjectsProjectGidSectionsInsertHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectSectionInsertRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getProjectsProjectGidTaskCountsHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: TaskCountResponseSchema })),
})

export const getProjectsProjectGidTasksHandler = defineHandler({
  param: v.object({ project_gid: v.string() }),
  query: v.partial(
    v.object({
      completed_since: v.string(),
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const getSectionsSectionGidHandler = defineHandler({
  param: v.object({ section_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: SectionResponseSchema })),
})

export const putSectionsSectionGidHandler = defineHandler({
  param: v.object({ section_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: SectionRequestSchema })),
  response: v.partial(v.object({ data: SectionResponseSchema })),
})

export const deleteSectionsSectionGidHandler = defineHandler({
  param: v.object({ section_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postSectionsSectionGidAddTaskHandler = defineHandler({
  param: v.object({ section_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: SectionTaskInsertRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getSectionsSectionGidTasksHandler = defineHandler({
  param: v.object({ section_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const getStatusUpdatesHandler = defineHandler({
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(v.string()),
    parent: v.string(),
    created_since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ data: v.array(StatusUpdateCompactSchema) })),
})

export const postStatusUpdatesHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  json: v.partial(v.object({ data: StatusUpdateRequestSchema })),
  response: v.partial(v.object({ data: StatusUpdateResponseSchema })),
})

export const getStatusUpdatesStatusGidHandler = defineHandler({
  param: v.object({ status_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: StatusUpdateResponseSchema })),
})

export const deleteStatusUpdatesStatusGidHandler = defineHandler({
  param: v.object({ status_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getStoriesStoryGidHandler = defineHandler({
  param: v.object({ story_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: StoryResponseSchema })),
})

export const putStoriesStoryGidHandler = defineHandler({
  param: v.object({ story_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: StoryBaseSchema })),
  response: v.partial(v.object({ data: StoryResponseSchema })),
})

export const deleteStoriesStoryGidHandler = defineHandler({
  param: v.object({ story_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
      workspace: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TagCompactSchema) })),
})

export const postTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TagRequestSchema })),
  response: v.partial(v.object({ data: TagResponseSchema })),
})

export const getTagsTagGidHandler = defineHandler({
  param: v.object({ tag_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: TagResponseSchema })),
})

export const putTagsTagGidHandler = defineHandler({
  param: v.object({ tag_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: TagResponseSchema })),
})

export const deleteTagsTagGidHandler = defineHandler({
  param: v.object({ tag_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getTagsTagGidTasksHandler = defineHandler({
  param: v.object({ tag_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const getTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
      assignee: v.string(),
      project: v.string(),
      section: v.string(),
      workspace: v.string(),
      completed_since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2012-02-22T02:06:58.158Z'] }),
      ),
      modified_since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const postTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskRequestSchema })),
  response: v.partial(v.object({ data: TaskResponseSchema })),
})

export const getTasksTaskGidHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: TaskResponseSchema })),
})

export const putTasksTaskGidHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskRequestSchema })),
  response: v.partial(v.object({ data: TaskResponseSchema })),
})

export const deleteTasksTaskGidHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postTasksTaskGidAddDependenciesHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ModifyDependenciesRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postTasksTaskGidAddDependentsHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ModifyDependentsRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postTasksTaskGidAddFollowersHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskAddFollowersRequestSchema })),
  response: v.partial(v.object({ data: TaskResponseSchema })),
})

export const postTasksTaskGidAddProjectHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskAddProjectRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postTasksTaskGidAddTagHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskAddTagRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getTasksTaskGidDependenciesHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const getTasksTaskGidDependentsHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const postTasksTaskGidDuplicateHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskDuplicateRequestSchema })),
  response: v.partial(v.object({ data: JobCompactSchema })),
})

export const getTasksTaskGidProjectsHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectCompactSchema) })),
})

export const postTasksTaskGidRemoveDependenciesHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ModifyDependenciesRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postTasksTaskGidRemoveDependentsHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ModifyDependentsRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postTasksTaskGidRemoveFollowersHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskRemoveFollowersRequestSchema })),
  response: v.partial(v.object({ data: TaskResponseSchema })),
})

export const postTasksTaskGidRemoveProjectHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskRemoveProjectRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postTasksTaskGidRemoveTagHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskRemoveTagRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const postTasksTaskGidSetParentHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskSetParentRequestSchema })),
  response: v.partial(v.object({ data: TaskResponseSchema })),
})

export const getTasksTaskGidStoriesHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.any() })),
})

export const postTasksTaskGidStoriesHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: StoryBaseSchema })),
  response: v.partial(v.object({ data: StoryResponseSchema })),
})

export const getTasksTaskGidSubtasksHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const postTasksTaskGidSubtasksHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TaskRequestSchema })),
  response: v.partial(v.object({ data: TaskResponseSchema })),
})

export const getTasksTaskGidTagsHandler = defineHandler({
  param: v.object({ task_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TagCompactSchema) })),
})

export const getTeamMembershipsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
      team: v.string(),
      user: v.string(),
      workspace: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TeamMembershipCompactSchema) })),
})

export const getTeamMembershipsTeamMembershipGidHandler = defineHandler({
  param: v.object({ team_membership_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: TeamMembershipCompactSchema })),
})

export const putTeamsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  json: v.partial(v.object({ data: TeamRequestSchema })),
  response: v.partial(v.object({ data: TeamResponseSchema })),
})

export const postTeamsHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  json: v.partial(v.object({ data: TeamRequestSchema })),
  response: v.partial(v.object({ data: TeamResponseSchema })),
})

export const getTeamsTeamGidHandler = defineHandler({
  param: v.object({ team_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: TeamResponseSchema })),
})

export const postTeamsTeamGidAddUserHandler = defineHandler({
  param: v.object({ team_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TeamAddUserRequestSchema })),
  response: v.partial(v.object({ data: TeamMembershipCompactSchema })),
})

export const getTeamsTeamGidProjectTemplatesHandler = defineHandler({
  param: v.object({ team_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectTemplateCompactSchema) })),
})

export const getTeamsTeamGidProjectsHandler = defineHandler({
  param: v.object({ team_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectCompactSchema) })),
})

export const postTeamsTeamGidProjectsHandler = defineHandler({
  param: v.object({ team_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectRequestSchema })),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const postTeamsTeamGidRemoveUserHandler = defineHandler({
  param: v.object({ team_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TeamRemoveUserRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getTeamsTeamGidTeamMembershipsHandler = defineHandler({
  param: v.object({ team_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TeamMembershipCompactSchema) })),
})

export const getTeamsTeamGidUsersHandler = defineHandler({
  param: v.object({ team_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(UserCompactSchema) })),
})

export const getTimePeriodsHandler = defineHandler({
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(v.string()),
    start_on: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end_on: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    workspace: v.string(),
  }),
  response: v.partial(v.object({ data: v.array(TimePeriodCompactSchema) })),
})

export const getTimePeriodsTimePeriodGidHandler = defineHandler({
  param: v.object({ time_period_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: TimePeriodResponseSchema })),
})

export const getUserTaskListsUserTaskListGidHandler = defineHandler({
  param: v.object({ user_task_list_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: UserTaskListCompactSchema })),
})

export const getUserTaskListsUserTaskListGidTasksHandler = defineHandler({
  param: v.object({ user_task_list_gid: v.string() }),
  query: v.partial(
    v.object({
      completed_since: v.string(),
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const getUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      workspace: v.string(),
      team: v.string(),
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(UserCompactSchema) })),
})

export const getUsersUserGidHandler = defineHandler({
  param: v.object({ user_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: UserResponseSchema })),
})

export const getUsersUserGidFavoritesHandler = defineHandler({
  param: v.object({ user_gid: v.string() }),
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    resource_type: v.optional(
      v.picklist(['portfolio', 'project', 'tag', 'task', 'user', 'project_template']),
      'project',
    ),
    workspace: v.string(),
  }),
  response: v.partial(v.object({ data: v.array(AsanaNamedResourceSchema) })),
})

export const getUsersUserGidTeamMembershipsHandler = defineHandler({
  param: v.object({ user_gid: v.string() }),
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(v.string()),
    workspace: v.string(),
  }),
  response: v.partial(v.object({ data: v.array(TeamMembershipCompactSchema) })),
})

export const getUsersUserGidTeamsHandler = defineHandler({
  param: v.object({ user_gid: v.string() }),
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(v.string()),
    organization: v.string(),
  }),
  response: v.partial(v.object({ data: v.array(TeamCompactSchema) })),
})

export const getUsersUserGidUserTaskListHandler = defineHandler({
  param: v.object({ user_gid: v.string() }),
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    workspace: v.string(),
  }),
  response: v.partial(v.object({ data: UserTaskListCompactSchema })),
})

export const getUsersUserGidWorkspaceMembershipsHandler = defineHandler({
  param: v.object({ user_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(WorkspaceMembershipCompactSchema) })),
})

export const getWebhooksHandler = defineHandler({
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    offset: v.optional(v.string()),
    workspace: v.string(),
    resource: v.optional(v.string()),
  }),
  response: v.partial(v.object({ data: v.array(WebhookResponseSchema) })),
})

export const postWebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: WebhookRequestSchema })),
  response: v.partial(v.object({ data: WebhookResponseSchema })),
})

export const getWebhooksWebhookGidHandler = defineHandler({
  param: v.object({ webhook_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: WebhookResponseSchema })),
})

export const putWebhooksWebhookGidHandler = defineHandler({
  param: v.object({ webhook_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: WebhookUpdateRequestSchema })),
  response: v.partial(v.object({ data: WebhookResponseSchema })),
})

export const deleteWebhooksWebhookGidHandler = defineHandler({
  param: v.object({ webhook_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getWorkspaceMembershipsWorkspaceMembershipGidHandler = defineHandler({
  param: v.object({ workspace_membership_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: WorkspaceMembershipResponseSchema })),
})

export const getWorkspacesHandler = defineHandler({
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(WorkspaceCompactSchema) })),
})

export const getWorkspacesWorkspaceGidHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: WorkspaceResponseSchema })),
})

export const putWorkspacesWorkspaceGidHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: WorkspaceCompactSchema })),
  response: v.partial(v.object({ data: WorkspaceResponseSchema })),
})

export const postWorkspacesWorkspaceGidAddUserHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: WorkspaceAddUserRequestSchema })),
  response: v.partial(v.object({ data: UserBaseResponseSchema })),
})

export const getWorkspacesWorkspaceGidAuditLogEventsHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      start_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      event_type: v.string(),
      actor_type: v.picklist([
        'user',
        'asana',
        'asana_support',
        'anonymous',
        'external_administrator',
      ]),
      actor_gid: v.string(),
      resource_gid: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(AuditLogEventSchema) })),
})

export const getWorkspacesWorkspaceGidCustomFieldsHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(CustomFieldResponseSchema) })),
})

export const getWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ProjectCompactSchema) })),
})

export const postWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: ProjectRequestSchema })),
  response: v.partial(v.object({ data: ProjectResponseSchema })),
})

export const postWorkspacesWorkspaceGidRemoveUserHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: WorkspaceRemoveUserRequestSchema })),
  response: v.partial(v.object({ data: EmptyResponseSchema })),
})

export const getWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TagCompactSchema) })),
})

export const postWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  json: v.partial(v.object({ data: TagResponseSchema })),
  response: v.partial(v.object({ data: TagResponseSchema })),
})

export const getWorkspacesWorkspaceGidTasksSearchHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.object({
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    text: v.optional(v.string()),
    resource_subtype: v.optional(v.picklist(['default_task', 'milestone']), 'milestone'),
    'assignee.any': v.optional(v.string()),
    'assignee.not': v.optional(v.string()),
    'portfolios.any': v.optional(v.string()),
    'projects.any': v.optional(v.string()),
    'projects.not': v.optional(v.string()),
    'projects.all': v.optional(v.string()),
    'sections.any': v.optional(v.string()),
    'sections.not': v.optional(v.string()),
    'sections.all': v.optional(v.string()),
    'tags.any': v.optional(v.string()),
    'tags.not': v.optional(v.string()),
    'tags.all': v.optional(v.string()),
    'teams.any': v.optional(v.string()),
    'followers.not': v.optional(v.string()),
    'created_by.any': v.optional(v.string()),
    'created_by.not': v.optional(v.string()),
    'assigned_by.any': v.optional(v.string()),
    'assigned_by.not': v.optional(v.string()),
    'liked_by.not': v.optional(v.string()),
    'commented_on_by.not': v.optional(v.string()),
    'due_on.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    'due_on.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    due_on: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    'due_at.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'due_at.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'start_on.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    'start_on.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    start_on: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    'created_on.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    'created_on.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    created_on: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    'created_at.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'created_at.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'completed_on.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    'completed_on.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    completed_on: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    'completed_at.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'completed_at.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'modified_on.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    'modified_on.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    modified_on: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    'modified_at.before': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'modified_at.after': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    is_blocking: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    is_blocked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    has_attachment: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    completed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    is_subtask: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sort_by: v.optional(
      v.picklist(['due_date', 'created_at', 'completed_at', 'likes', 'modified_at']),
      'modified_at',
    ),
    sort_ascending: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(v.object({ data: v.array(TaskCompactSchema) })),
})

export const getWorkspacesWorkspaceGidTeamsHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TeamCompactSchema) })),
})

export const getWorkspacesWorkspaceGidTypeaheadHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.object({
    resource_type: v.optional(
      v.picklist([
        'custom_field',
        'project',
        'project_template',
        'portfolio',
        'tag',
        'task',
        'user',
      ]),
      'user',
    ),
    type: v.optional(
      v.picklist(['custom_field', 'portfolio', 'project', 'tag', 'task', 'user']),
      'user',
    ),
    query: v.optional(v.string()),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    opt_pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    opt_fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.pipe(
    v.partial(v.object({ data: v.array(AsanaNamedResourceSchema) })),
    v.description(
      'A generic list of objects, such as those returned by the typeahead search endpoint.',
    ),
  ),
})

export const getWorkspacesWorkspaceGidUsersHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(UserCompactSchema) })),
})

export const getWorkspacesWorkspaceGidWorkspaceMembershipsHandler = defineHandler({
  param: v.object({ workspace_gid: v.string() }),
  query: v.partial(
    v.object({
      user: v.string(),
      opt_pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      opt_fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.string(),
    }),
  ),
  response: v.partial(v.object({ data: v.array(WorkspaceMembershipCompactSchema) })),
})
