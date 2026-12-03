import { t } from 'elysia'

export const AddCustomFieldSettingRequestSchema = t.Object({
  custom_field: t.String({
    example: '14916',
    description: 'The custom field to associate with this container.',
  }),
  insert_after: t.Optional(
    t.String({
      example: '1331',
      description:
        'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '1331',
      description:
        'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  is_important: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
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

export const AsanaNamedResourceSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object({
    name: t.Optional(t.String({ example: 'Bug Task', description: 'The name of the object.' })),
  }),
])

export const AttachmentCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      name: t.ReadonlyOptional(
        t.String({
          example: 'Screenshot.png',
          description: 'The name of the file.',
          readOnly: true,
        }),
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
        'An *attachment* object represents any file attached to a task in Asana, whether it’s an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.',
    },
  ),
])

export const AttachmentBaseSchema = AttachmentCompactSchema

export const AttachmentRequestSchema = t.Object({
  connect_to_app: t.Optional(
    t.Boolean({
      description:
        '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
    }),
  ),
  file: t.Optional(t.File({ description: 'Required for `asana` attachments.\n' })),
  name: t.Optional(
    t.String({
      description:
        'The name of the external resource being attached. Required for attachments of type `external`.\n',
    }),
  ),
  parent: t.Optional(
    t.String({
      description:
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
    }),
  ),
  resource_subtype: t.Optional(
    t.UnionEnum(['asana', 'dropbox', 'gdrive', 'onedrive', 'box', 'vimeo', 'external'], {
      example: 'external',
      description:
        'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
      default: undefined,
    }),
  ),
  url: t.Optional(
    t.String({
      description:
        'The URL of the external resource being attached. Required for attachments of type `external`.\n',
    }),
  ),
})

export const TaskCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      name: t.Optional(t.String({ example: 'Bug Task', description: 'The name of the task.' })),
      resource_subtype: t.Optional(
        t.UnionEnum(['default_task', 'milestone', 'section', 'approval'], {
          example: 'default_task',
          description:
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
          default: undefined,
        }),
      ),
    },
    {
      description:
        'The *task* is the basic object around which many operations in Asana are centered.',
    },
  ),
])

export const AttachmentResponseSchema = t.Intersect([
  AttachmentCompactSchema,
  t.Object({
    connected_to_app: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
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
          example: 'https://s3.amazonaws.com/assets/123/Screenshot.png',
          description:
            'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    host: t.ReadonlyOptional(
      t.String({
        example: 'dropbox',
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `box`, and `vimeo`.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(
      t.Intersect([
        TaskCompactSchema,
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
      ]),
    ),
    permanent_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://s3.amazonaws.com/assets/123/Screenshot.png',
          description: '',
          readOnly: true,
        }),
        t.Null(),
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
  }),
])

export const AuditLogEventActorSchema = t.Object(
  {
    actor_type: t.Optional(
      t.UnionEnum(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'], {
        example: 'user',
        description:
          'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, or `external_administrator`.',
        default: undefined,
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'gregsanchez@example.com',
        description: 'The email of the actor, if it is a user.',
      }),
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
  },
  { description: 'The entity that triggered the event. Will typically be a user.' },
)

export const AuditLogEventContextSchema = t.Object(
  {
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
    context_type: t.Optional(
      t.UnionEnum(['web', 'desktop', 'mobile', 'asana_support', 'asana', 'email', 'api'], {
        example: 'web',
        description:
          'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
        default: undefined,
      }),
    ),
    oauth_app_name: t.Optional(
      t.String({
        description:
          'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
      }),
    ),
    user_agent: t.Optional(
      t.String({
        example:
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
        description: 'The user agent of the client that initiated the event, if applicable.',
      }),
    ),
  },
  { description: 'The context from which this event originated.' },
)

export const AuditLogEventDetailsSchema = t.Object(
  {},
  { description: 'Event specific details. The schema will vary depending on the `event_type`.' },
)

export const AuditLogEventResourceSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'The email of the resource, if applicable.' })),
    gid: t.Optional(
      t.String({ example: '1111', description: 'Globally unique identifier of the resource.' }),
    ),
    name: t.Optional(
      t.String({ example: 'Example Task', description: 'The name of the resource.' }),
    ),
    resource_subtype: t.Optional(
      t.String({
        example: 'milestone',
        description: 'The subtype of resource. Most resources will not have a subtype.',
      }),
    ),
    resource_type: t.Optional(t.String({ example: 'task', description: 'The type of resource.' })),
  },
  { description: 'The primary object that was affected by this event.' },
)

export const AuditLogEventSchema = t.Object(
  {
    actor: t.Optional(AuditLogEventActorSchema),
    context: t.Optional(AuditLogEventContextSchema),
    created_at: t.Optional(
      t.Date({
        example: '2021-01-01T00:00:00.000Z',
        description: 'The time the event was created.',
      }),
    ),
    details: t.Optional(AuditLogEventDetailsSchema),
    event_category: t.Optional(
      t.String({
        example: 'deletion',
        description: 'The category that this `event_type` belongs to.',
      }),
    ),
    event_type: t.Optional(
      t.String({ example: 'task_deleted', description: 'The type of the event.' }),
    ),
    gid: t.Optional(
      t.String({
        example: '12345',
        description: 'Globally unique identifier of the `AuditLogEvent`, as a string.',
      }),
    ),
    resource: t.Optional(AuditLogEventResourceSchema),
  },
  {
    description:
      'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/supported-auditlogevents) for more details.',
  },
)

export const BatchRequestActionSchema = t.Object(
  {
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
    method: t.UnionEnum(['get', 'post', 'put', 'delete', 'patch', 'head'], {
      example: 'get',
      description: 'The HTTP method you wish to emulate for the action.',
      default: undefined,
    }),
    options: t.Optional(
      t.Object(
        {
          fields: t.Optional(
            t.Array(t.String(), {
              example: ['name', 'gid', 'notes', 'completed'],
              description: 'The fields to retrieve in the request.',
            }),
          ),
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
        },
        {
          example: { fields: ['name', 'notes', 'completed'], limit: 3 },
          description:
            'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
        },
      ),
    ),
    relative_path: t.String({
      example: '/tasks/123',
      description:
        'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
    }),
  },
  { description: 'An action object for use in a batch request.' },
)

export const BatchRequestSchema = t.Object(
  { actions: t.Optional(t.Array(BatchRequestActionSchema)) },
  { description: 'A request object for use in a batch request.' },
)

export const BatchResponseSchema = t.Object(
  {
    body: t.Optional(
      t.Object(
        {},
        {
          example: {
            data: {
              completed: false,
              gid: '1967',
              name: 'Hello, world!',
              notes: 'How are you today?',
            },
          },
          description: 'The JSON body that the invoked endpoint returned.',
        },
      ),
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
    status_code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'The HTTP status code that the invoked endpoint returned.',
      }),
    ),
  },
  { description: 'A response object returned from a batch request.' },
)

export const EnumOptionSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      color: t.Optional(
        t.String({
          example: 'blue',
          description: 'The color of the enum option. Defaults to ‘none’.',
        }),
      ),
      enabled: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether or not the enum option is a selectable value for the custom field.',
        }),
      ),
      name: t.Optional(t.String({ example: 'Low', description: 'The name of the enum option.' })),
    },
    {
      description:
        'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
    },
  ),
])

export const CustomFieldCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      date_value: t.Optional(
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
      enabled: t.Optional(
        t.Boolean({
          example: true,
          description: '*Conditional*. Determines if the custom field is enabled or not.',
        }),
      ),
      enum_options: t.Optional(
        t.Array(EnumOptionSchema, {
          description:
            '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
        }),
      ),
      enum_value: t.Optional(
        t.Intersect([
          EnumOptionSchema,
          t.Object(
            {},
            {
              description:
                '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
            },
          ),
        ]),
      ),
      multi_enum_values: t.Optional(
        t.Array(EnumOptionSchema, {
          description:
            '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'Status', description: 'The name of the custom field.' }),
      ),
      number_value: t.Optional(
        t.Number({
          example: 5.2,
          description: '*Conditional*. This number is the value of a `number` custom field.',
        }),
      ),
      resource_subtype: t.Optional(
        t.UnionEnum(['text', 'enum', 'multi_enum', 'number', 'date', 'people'], {
          example: 'text',
          description: 'The type of the custom field. Must be one of the given values.\n',
          default: undefined,
        }),
      ),
      text_value: t.Optional(
        t.String({
          example: 'Some Value',
          description: '*Conditional*. This string is the value of a `text` custom field.',
        }),
      ),
      type: t.ReadonlyOptional(
        t.UnionEnum(['text', 'enum', 'multi_enum', 'number'], {
          description:
            '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
          readOnly: true,
          default: undefined,
        }),
      ),
    },
    {
      description:
        'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [Custom Fields](/docs/asana-custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
    },
  ),
])

export const CustomFieldBaseSchema = t.Intersect([
  CustomFieldCompactSchema,
  t.Object({
    asana_created_field: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          {
            example: 'priority',
            description:
              '*Conditional*. A unique identifier to associate this field with the template source of truth.',
            readOnly: true,
            default: undefined,
          },
        ),
        t.Null(),
      ]),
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
      t.UnionEnum(['prefix', 'suffix'], {
        example: 'suffix',
        description:
          'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Development team priority',
        description: '[Opt In](/docs/input-output-options). The description of the custom field.',
      }),
    ),
    enum_options: t.Optional(
      t.Array(EnumOptionSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
      }),
    ),
    format: t.Optional(
      t.UnionEnum(['currency', 'identifier', 'percentage', 'custom', 'none'], {
        example: 'custom',
        description: 'The format of this custom field.',
        default: undefined,
      }),
    ),
    has_notifications_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
      }),
    ),
    is_global_to_workspace: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description:
          'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
        readOnly: true,
      }),
    ),
    precision: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'Only relevant for custom fields of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
      }),
    ),
  }),
])

export const CustomFieldRequestSchema = t.Intersect([
  CustomFieldBaseSchema,
  t.Object({
    people_value: t.Optional(
      t.Array(t.String({ description: 'The GID of a user.' }), {
        example: ['12345'],
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
      }),
    ),
    workspace: t.String({
      example: '1331',
      description: '*Create-Only* The workspace to create a custom field in.',
    }),
  }),
])

export const UserCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      name: t.Optional(
        t.String({
          example: 'Greg Sanchez',
          description: '*Read-only except when same user as requester*. The user’s name.',
        }),
      ),
    },
    {
      description:
        'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
    },
  ),
])

export const CustomFieldResponseSchema = t.Intersect([
  CustomFieldBaseSchema,
  t.Object({
    created_by: t.Optional(UserCompactSchema),
    people_value: t.Optional(
      t.Array(UserCompactSchema, {
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/docs/user-compact) objects reflects the values of a `people` custom field.',
      }),
    ),
  }),
])

export const CustomFieldSettingCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {},
    {
      description:
        'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
    },
  ),
])

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export const ProjectCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      name: t.Optional(
        t.String({
          example: 'Stuff to buy',
          description:
            'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        }),
      ),
    },
    {
      description:
        'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
    },
  ),
])

export const CustomFieldSettingResponseSchema = t.Intersect([
  CustomFieldSettingCompactSchema,
  t.Object({
    custom_field: t.Optional(
      t.Intersect([
        CustomFieldResponseSchema,
        t.Object(
          {},
          { description: 'The custom field that is applied to the `parent`.', readOnly: true },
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
  }),
])

export const DateVariableCompactSchema = t.Object({
  description: t.ReadonlyOptional(
    t.String({
      example: 'Choose a start date for your project.',
      description:
        'The description of what the date variable is used for when instantiating a project.',
      readOnly: true,
    }),
  ),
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
})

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

export const EmptyResponseSchema = t.Object(
  {},
  {
    description:
      'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
  },
)

export const EnumOptionBaseSchema = EnumOptionSchema

export const EnumOptionInsertRequestSchema = t.Object({
  after_enum_option: t.Optional(
    t.String({
      example: '12345',
      description:
        'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
    }),
  ),
  before_enum_option: t.Optional(
    t.String({
      example: '12345',
      description:
        'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
    }),
  ),
  enum_option: t.String({
    example: '97285',
    description: 'The gid of the enum option to relocate.',
  }),
})

export const EnumOptionRequestSchema = t.Intersect([
  EnumOptionSchema,
  t.Object({
    insert_after: t.Optional(
      t.String({
        example: '12345',
        description:
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
      }),
    ),
    insert_before: t.Optional(
      t.String({
        example: '12345',
        description:
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
      }),
    ),
  }),
])

export const ErrorSchema = t.Object({
  help: t.ReadonlyOptional(
    t.String({
      example:
        "For more information on API status codes and how to handle them, read the docs on errors: https://asana.github.io/developer-docs/#errors'",
      description:
        'Additional information directing developers to resources on how to address and fix the problem, if available.',
      readOnly: true,
    }),
  ),
  message: t.ReadonlyOptional(
    t.String({
      example: 'project: Missing input',
      description: 'Message providing more detail about the error that occurred, if available.',
      readOnly: true,
    }),
  ),
  phrase: t.ReadonlyOptional(
    t.String({
      example: '6 sad squid snuggle softly',
      description:
        '*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana’s logs.',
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
    action: t.ReadonlyOptional(
      t.String({
        example: 'changed',
        description:
          'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
        readOnly: true,
      }),
    ),
    change: t.ReadonlyOptional(
      t.Object(
        {
          action: t.ReadonlyOptional(
            t.String({
              example: 'changed',
              description:
                'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
              readOnly: true,
            }),
          ),
          added_value: t.Optional(t.Unknown()),
          field: t.ReadonlyOptional(
            t.String({
              example: 'assignee',
              description: 'The name of the field that has changed in the resource.',
              readOnly: true,
            }),
          ),
          new_value: t.Optional(t.Unknown()),
          removed_value: t.Optional(t.Unknown()),
        },
        {
          description:
            'Information about the type of change that has occurred. This field is only present when the value of the property `action`, describing the action taken on the **resource**, is `changed`.',
          readOnly: true,
        },
      ),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description: 'The timestamp when the event occurred.',
        readOnly: true,
      }),
    ),
    parent: t.Optional(t.Intersect([AsanaNamedResourceSchema, t.Unknown()])),
    resource: t.Optional(t.Intersect([AsanaNamedResourceSchema, t.Unknown()])),
    type: t.ReadonlyOptional(
      t.String({
        example: 'task',
        description:
          '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
        readOnly: true,
      }),
    ),
    user: t.Optional(t.Intersect([UserCompactSchema, t.Unknown()])),
  },
  {
    description:
      "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event’s user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
  },
)

export const GoalAddSubgoalRequestSchema = t.Object({
  insert_after: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  subgoal: t.String({
    example: '1331',
    description: 'The goal gid to add as subgoal to a parent goal',
  }),
})

export const GoalAddSupportingRelationshipRequestSchema = t.Object({
  contribution_weight: t.Optional(
    t.Number({
      example: 1,
      description:
        "The weight that the supporting resource's progress will contribute to the supported goal's progress. This can only be 0 or 1.",
    }),
  ),
  insert_after: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
    }),
  ),
  supporting_resource: t.String({
    example: '12345',
    description:
      'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, or portfolio.',
  }),
})

export const GoalAddSupportingWorkRequestSchema = t.Object({
  supporting_work: t.String({
    example: '1331',
    description: 'The project/portfolio gid to add as supporting work for a goal',
  }),
})

export const GoalBaseSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object({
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
    html_notes: t.Optional(
      t.String({
        example: '<body>Start building brand awareness.</body>',
        description: 'The notes of the goal with formatting as HTML.',
      }),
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
    name: t.Optional(
      t.String({ example: 'Grow web traffic by 30%', description: 'The name of the goal.' }),
    ),
    notes: t.Optional(
      t.String({
        example: 'Start building brand awareness.',
        description:
          'Free-form textual information associated with the goal (i.e. its description).',
      }),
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
  }),
])

export const GoalCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object({
    name: t.Optional(
      t.String({ example: 'Grow web traffic by 30%', description: 'The name of the goal.' }),
    ),
    owner: t.Optional(t.Intersect([UserCompactSchema, t.Union([t.Object({}), t.Null()])])),
  }),
])

export const GoalMembershipCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      is_commenter: t.Optional(
        t.Boolean({
          example: false,
          description: 'Describes if the user is comment only in goal.',
        }),
      ),
      is_editor: t.Optional(
        t.Boolean({ example: false, description: 'Describes if the user is editor in goal.' }),
      ),
      member: t.Optional(UserCompactSchema),
    },
    { description: "This object represents a user's connection to a goal." },
  ),
])

export const GoalMembershipBaseSchema = GoalMembershipCompactSchema

export const GoalMembershipResponseSchema = GoalMembershipCompactSchema

export const GoalMetricBaseSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object({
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
    current_display_value: t.ReadonlyOptional(
      t.String({
        example: '8.12',
        description: 'This string is the current value of a goal metric of type string.',
        readOnly: true,
      }),
    ),
    current_number_value: t.Optional(
      t.Number({
        example: 8.12,
        description: 'This number is the current value of a goal metric of type number.',
      }),
    ),
    initial_number_value: t.Optional(
      t.Number({
        example: 5.2,
        description: 'This number is the start value of a goal metric of type number.',
      }),
    ),
    precision: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          '*Conditional*. Only relevant for goal metrics of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
      }),
    ),
    progress_source: t.Optional(
      t.UnionEnum(
        [
          'manual',
          'subgoal_progress',
          'project_task_completion',
          'project_milestone_completion',
          'external',
        ],
        {
          example: 'manual',
          description:
            "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals or projects, or managed by an integration with an external data source, such as Salesforce.",
          default: undefined,
        },
      ),
    ),
    resource_subtype: t.ReadonlyOptional(
      t.Literal('number', {
        example: 'number',
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        readOnly: true,
      }),
    ),
    target_number_value: t.Optional(
      t.Number({
        example: 10.2,
        description:
          'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
      }),
    ),
    unit: t.Optional(
      t.UnionEnum(['none', 'currency', 'percentage'], {
        description: 'A supported unit of measure for the goal metric, or none.',
        default: undefined,
      }),
    ),
  }),
])

export const GoalMetricCurrentValueRequestSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object({
    current_number_value: t.Optional(
      t.Number({
        example: 8.12,
        description:
          '*Conditional*. This number is the current value of a goal metric of type number.',
      }),
    ),
  }),
])

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export const GoalRelationshipCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      contribution_weight: t.Optional(
        t.Number({
          example: 1,
          description:
            "The weight that the supporting resource's progress contributes to the supported goal's progress. This can only be 0 or 1.",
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
                'The supporting resource that supports the goal. This can be either a project, portfolio, or goal.',
              readOnly: true,
            },
          ),
        ]),
      ),
    },
    {
      description:
        'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, or a portfolio.',
    },
  ),
])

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

export const GoalRemoveSubgoalRequestSchema = t.Object({
  subgoal: t.String({
    example: '1331',
    description: 'The goal gid to remove as subgoal from the parent goal',
  }),
})

export const GoalRemoveSupportingRelationshipRequestSchema = t.Object({
  supporting_resource: t.String({
    example: '12345',
    description:
      'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, or portfolio.',
  }),
})

export const GoalRequestSchema = t.Intersect([
  GoalBaseSchema,
  t.Object({
    followers: t.Optional(
      t.Array(t.String({ description: 'The `gid` of a user.' }), { example: ['12345'] }),
    ),
    owner: t.Optional(
      t.Union([t.String({ example: '12345', description: 'The `gid` of a user.' }), t.Null()]),
    ),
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
    time_period: t.Optional(
      t.Union([
        t.String({ example: '12345', description: 'The `gid` of a time period.' }),
        t.Null(),
      ]),
    ),
    workspace: t.Optional(t.String({ example: '12345', description: 'The `gid` of a workspace.' })),
  }),
])

export const StatusUpdateCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      resource_subtype: t.ReadonlyOptional(
        t.UnionEnum(['project_status_update', 'portfolio_status_update', 'goal_status_update'], {
          example: 'project_status_update',
          description:
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
          readOnly: true,
          default: undefined,
        }),
      ),
      title: t.Optional(
        t.String({
          example: 'Status Update - Jun 15',
          description: 'The title of the status update.',
        }),
      ),
    },
    {
      description:
        "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the project.",
    },
  ),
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

export const TeamCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    { name: t.Optional(t.String({ example: 'Marketing', description: 'The name of the team.' })) },
    {
      description:
        'A *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
    },
  ),
])

export const TimePeriodCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object({
    display_name: t.Optional(
      t.String({
        example: 'Q1 FY22',
        description: 'A string representing the cadence code and the fiscal year.',
      }),
    ),
    end_on: t.Optional(
      t.String({
        example: '2019-09-14',
        description: 'The localized end date of the time period in `YYYY-MM-DD` format.',
      }),
    ),
    period: t.Optional(
      t.UnionEnum(['FY', 'H1', 'H2', 'Q1', 'Q2', 'Q3', 'Q4'], {
        example: 'Q1',
        description:
          'The cadence and index of the time period. The value is one of: `FY`, `H1`, `H2`, `Q1`, `Q2`, `Q3`, or `Q4`.',
        default: undefined,
      }),
    ),
    start_on: t.Optional(
      t.String({
        example: '2019-09-13',
        description: 'The localized start date of the time period in `YYYY-MM-DD` format.',
      }),
    ),
  }),
])

export const WorkspaceCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      name: t.Optional(
        t.String({ example: 'My Company Workspace', description: 'The name of the workspace.' }),
      ),
    },
    {
      description:
        'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
    },
  ),
])

export const GoalResponseSchema = t.Intersect([
  GoalBaseSchema,
  t.Object({
    current_status_update: t.Optional(t.Union([StatusUpdateCompactSchema, t.Null()])),
    followers: t.Optional(
      t.Array(UserCompactSchema, { description: 'Array of users who are members of this goal.' }),
    ),
    likes: t.ReadonlyOptional(
      t.Array(LikeSchema, {
        description: 'Array of likes for users who have liked this goal.',
        readOnly: true,
      }),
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
    num_likes: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The number of users who have liked this goal.',
        readOnly: true,
      }),
    ),
    owner: t.Optional(t.Intersect([UserCompactSchema, t.Union([t.Object({}), t.Null()])])),
    team: t.Optional(
      t.Intersect([TeamCompactSchema, t.Union([t.Object({}), t.Null()])], {
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
      }),
    ),
    time_period: t.Optional(
      t.Intersect([TimePeriodCompactSchema, t.Union([t.Object({}), t.Null()])]),
    ),
    workspace: t.Optional(t.Intersect([WorkspaceCompactSchema, t.Object({})])),
  }),
])

export const ProjectTemplateCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      name: t.Optional(
        t.String({ example: 'Packing list', description: 'Name of the project template.' }),
      ),
    },
    {
      description:
        'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
    },
  ),
])

export const JobCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      new_project: t.Optional(ProjectCompactSchema),
      new_project_template: t.Optional(ProjectTemplateCompactSchema),
      new_task: t.Optional(TaskCompactSchema),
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
          description:
            'The current status of this job. The value is one of: `not_started`, `in_progress`, `succeeded`, or `failed`.',
          readOnly: true,
          default: undefined,
        }),
      ),
    },
    { description: 'A *job* is an object representing a process that handles asynchronous work.' },
  ),
])

export const JobBaseSchema = JobCompactSchema

export const JobResponseSchema = JobCompactSchema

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

export const OrganizationExportCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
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
              'https://asana-export.s3.amazonaws.com/export-4632784536274-20170127-43246.json.gz?AWSAccessKeyId=xxxxxxxx',
            description:
              'Download this URL to retreive the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      organization: t.Optional(WorkspaceCompactSchema),
      state: t.ReadonlyOptional(
        t.UnionEnum(['pending', 'started', 'finished', 'error'], {
          example: 'started',
          description: 'The current state of the export.',
          readOnly: true,
          default: undefined,
        }),
      ),
    },
    {
      description:
        'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
    },
  ),
])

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
  insert_after: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '1331',
      description:
        'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
    }),
  ),
  item: t.String({ example: '1331', description: 'The item to add to the portfolio.' }),
})

export const PortfolioCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      name: t.Optional(
        t.String({ example: 'Bug Portfolio', description: 'The name of the portfolio.' }),
      ),
    },
    {
      description:
        'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/docs/asana-project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 500 items and, like projects, a max of 20 custom fields.',
    },
  ),
])

export const PortfolioBaseSchema = t.Intersect([
  PortfolioCompactSchema,
  t.Object({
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
  }),
])

export const PortfolioMembershipCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    { portfolio: t.Optional(PortfolioCompactSchema), user: t.Optional(UserCompactSchema) },
    { description: 'This object determines if a user is a member of a portfolio.' },
  ),
])

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export const PortfolioRemoveItemRequestSchema = t.Object({
  item: t.String({ example: '1331', description: 'The item to remove from the portfolio.' }),
})

export const PortfolioRequestSchema = t.Intersect([
  PortfolioBaseSchema,
  t.Object({
    members: t.ReadonlyOptional(
      t.Array(t.String({ description: 'Gid of an object.' }), {
        example: ['52164', '15363'],
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        readOnly: true,
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: false,
        description: 'True if the portfolio is public to its workspace members.',
      }),
    ),
    workspace: t.Optional(t.String({ example: '167589', description: 'Gid of an object.' })),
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
    current_status_update: t.Optional(t.Union([StatusUpdateCompactSchema, t.Null()])),
    custom_field_settings: t.Optional(
      t.Array(CustomFieldSettingResponseSchema, {
        description: 'Array of custom field settings applied to the portfolio.',
      }),
    ),
    custom_fields: t.Optional(
      t.Array(CustomFieldCompactSchema, { description: 'Array of Custom Fields.' }),
    ),
    due_on: t.Optional(
      t.Union([
        t.Date({
          example: '2019-09-15',
          description:
            'The localized day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    members: t.ReadonlyOptional(t.Array(UserCompactSchema, { readOnly: true })),
    owner: t.Optional(UserCompactSchema),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/resource/123456789/list',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: false,
        description: 'True if the portfolio is public to its workspace members.',
      }),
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
  }),
])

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
        description: 'HTML formatted text for the body of the preview.',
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

export const ProjectStatusCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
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
  ),
])

export const ProjectStatusBaseSchema = t.Intersect([
  ProjectStatusCompactSchema,
  t.Object({
    color: t.UnionEnum(['green', 'yellow', 'red', 'blue'], {
      description: 'The color associated with the status update.',
      default: undefined,
    }),
    html_text: t.Optional(
      t.String({
        example: '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        description:
          '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
      }),
    ),
    text: t.String({
      example: 'The project is moving forward according to plan...',
      description: 'The text content of the status update.',
    }),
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
          { example: 'light-green', description: 'Color of the project.', default: undefined },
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
    current_status: t.Optional(t.Union([ProjectStatusResponseSchema, t.Null()])),
    current_status_update: t.Optional(t.Union([StatusUpdateCompactSchema, t.Null()])),
    custom_field_settings: t.ReadonlyOptional(
      t.Array(CustomFieldSettingResponseSchema, {
        description: 'Array of Custom Field Settings (in compact form).',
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
          '[Opt In](/docs/input-output-options). The notes of the project with formatting as HTML.',
      }),
    ),
    is_template: t.Optional(
      t.Boolean({
        example: false,
        description:
          '[Opt In](/docs/input-output-options). *Deprecated - please use a project template endpoint instead (more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432)).* Determines if the project is a template.',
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
      t.Boolean({ example: false, description: 'True if the project is public to its team.' }),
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
    workspace: t.Optional(
      t.Intersect([
        WorkspaceCompactSchema,
        t.Object(
          {},
          {
            description:
              '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time.',
            readOnly: true,
          },
        ),
      ]),
    ),
  }),
])

export const ProjectBriefCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {},
    {
      description:
        'A *Project Brief* allows you to explain the what and why of the project to your team.',
    },
  ),
])

export const ProjectBriefBaseSchema = t.Intersect([
  ProjectBriefCompactSchema,
  t.Object({
    html_text: t.Optional(
      t.String({
        example: '<body>This is a <strong>project brief</strong>.</body>',
        description: 'HTML formatted text for the project brief.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Stuff to buy — Project Brief',
        description: 'The title of the project brief.',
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
    text: t.Optional(
      t.String({
        example: 'This is a project brief.',
        description: '[Opt In](/docs/input-output-options). The plain text of the project brief.',
      }),
    ),
  }),
])

export const ProjectDuplicateRequestSchema = t.Object({
  include: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: ['members', 'task_notes'],
        description:
          'The elements that will be duplicated to the new project. Tasks are always included.',
        default: undefined,
      },
    ),
  ),
  name: t.String({ example: 'New Project Name', description: 'The name of the new project.' }),
  schedule_dates: t.Optional(
    t.Object(
      {
        due_on: t.Optional(
          t.String({
            example: '2019-05-21',
            description:
              'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
          }),
        ),
        should_skip_weekends: t.Boolean({
          example: true,
          description: 'Determines if the auto-shifted dates should skip weekends.',
        }),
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
          'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires either `start_on` or `due_on`, but not both.',
      },
    ),
  ),
  team: t.Optional(
    t.String({
      example: '12345',
      description:
        'Sets the team of the new project. If team is not defined, the new project will be in the same team as the the original project.',
    }),
  ),
})

export const ProjectMembershipCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    { user: t.Optional(UserCompactSchema) },
    {
      description:
        'With the introduction of “comment-only” projects in Asana, a user’s membership in a project comes with associated permissions. These permissions (whether a user has full access to the project or comment-only access) are accessible through the project memberships endpoints described here.',
    },
  ),
])

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export const ProjectMembershipResponseSchema = t.Intersect([
  ProjectMembershipCompactSchema,
  t.Object({
    project: t.Optional(ProjectCompactSchema),
    write_access: t.ReadonlyOptional(
      t.UnionEnum(['full_write', 'comment_only'], {
        example: 'full_write',
        description: 'Whether the user has full access to the project or has comment-only access.',
        readOnly: true,
        default: undefined,
      }),
    ),
  }),
])

export const ProjectRequestSchema = t.Intersect([
  ProjectBaseSchema,
  t.Object({
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({ description: '"{custom_field_gid}" => Value (Can be text, number, etc.)' }),
        {
          example: { '4578152156': 'Not Started', '5678904321': 'On Hold' },
          description:
            'An object where each key is a Custom Field GID and each value is an enum GID, string, number, or object.',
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
      t.String({ example: '12345', description: 'The team that this project is shared with.' }),
    ),
  }),
])

export const ProjectResponseSchema = t.Intersect([
  ProjectBaseSchema,
  t.Object({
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
    completed_by: t.ReadonlyOptional(UserCompactSchema),
    created_from_template: t.Optional(
      t.Intersect([
        ProjectTemplateCompactSchema,
        t.Union([
          t.Object(
            {},
            {
              description:
                '[Opt In](/docs/input-output-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    custom_fields: t.ReadonlyOptional(
      t.Array(CustomFieldCompactSchema, { description: 'Array of Custom Fields.', readOnly: true }),
    ),
    followers: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description:
          'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        readOnly: true,
      }),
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
    owner: t.Optional(t.Union([UserCompactSchema, t.Null()])),
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/resource/123456789/list',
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
                '[Opt In](/docs/input-output-options). The project brief associated with this project.',
            },
          ),
          t.Null(),
        ]),
      ]),
    ),
    team: t.Optional(
      t.Intersect([
        TeamCompactSchema,
        t.Object({}, { description: 'The team that this project is shared with.' }),
      ]),
    ),
  }),
])

export const ProjectSaveAsTemplateRequestSchema = t.Object({
  name: t.String({
    example: 'New Project Template',
    description: 'The name of the new project template.',
  }),
  public: t.Boolean({
    example: true,
    description: 'Sets the project template to public to its team.',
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
})

export const ProjectSectionInsertRequestSchema = t.Object({
  after_section: t.Optional(
    t.String({
      example: '987654',
      description:
        'Insert the given section immediately after the section specified by this parameter.',
    }),
  ),
  before_section: t.Optional(
    t.String({
      example: '86420',
      description:
        'Insert the given section immediately before the section specified by this parameter.',
    }),
  ),
  project: t.String({
    example: '123456',
    description: 'The project in which to reorder the given section.',
  }),
  section: t.String({ example: '321654', description: 'The section to reorder.' }),
})

export const ProjectStatusRequestSchema = ProjectStatusBaseSchema

export const ProjectTemplateBaseSchema = t.Intersect([
  ProjectTemplateCompactSchema,
  t.Object({
    color: t.Optional(
      t.Union([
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
          {
            example: 'light-green',
            description: 'Color of the project template.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.String({
        example: 'These are things we need to pack for a trip.',
        description: 'Free-form textual information associated with the project template',
      }),
    ),
    html_description: t.Optional(
      t.String({
        example: '<body>These are things we need to pack for a trip.</body>',
        description: 'The description of the project template with formatting as HTML.',
      }),
    ),
    owner: t.Optional(t.Union([UserCompactSchema, t.Null()])),
    public: t.Optional(
      t.Boolean({
        example: false,
        description: 'True if the project template is public to its team.',
      }),
    ),
    requested_dates: t.ReadonlyOptional(
      t.Array(DateVariableCompactSchema, {
        description:
          'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
        readOnly: true,
      }),
    ),
    team: t.Optional(TeamCompactSchema),
  }),
])

export const ProjectTemplateInstantiateProjectRequestSchema = t.Object({
  is_strict: t.Optional(
    t.Boolean({
      example: true,
      description:
        '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
    }),
  ),
  name: t.String({ example: 'New Project Name', description: 'The name of the new project.' }),
  public: t.Boolean({ example: true, description: 'Sets the project to public to its team.' }),
  requested_dates: t.Optional(
    t.Array(DateVariableRequestSchema, {
      description: 'Array of mappings of date variables to calendar dates.',
    }),
  ),
  team: t.Optional(
    t.String({
      example: '12345',
      description:
        '*Conditional*. Sets the team of the new project. If the project template exists in an _organization_, you must specify a value for `team` and not `workspace`.',
    }),
  ),
  workspace: t.Optional(
    t.String({
      example: '12345',
      description:
        '*Conditional*. Sets the workspace of the new project. If the project template exists in a _workspace_, you must specify a value for `workspace` and not `team`.',
    }),
  ),
})

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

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

export const SectionCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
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
  ),
])

export const SectionBaseSchema = SectionCompactSchema

export const SectionRequestSchema = t.Object({
  insert_after: t.Optional(
    t.String({
      example: '987654',
      description:
        'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '86420',
      description:
        'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
    }),
  ),
  name: t.String({
    example: 'Next Actions',
    description: 'The text to be displayed as the section name. This cannot be an empty string.',
  }),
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
  insert_after: t.Optional(
    t.String({
      example: '987654',
      description:
        'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
    }),
  ),
  insert_before: t.Optional(
    t.String({
      example: '86420',
      description:
        'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
    }),
  ),
  task: t.String({ example: '123456', description: 'The task to add to this section.' }),
})

export const StatusUpdateBaseSchema = t.Intersect([
  StatusUpdateCompactSchema,
  t.Object({
    html_text: t.Optional(
      t.String({
        example: '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        description:
          '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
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
          'The type associated with the status update. This represents the current state of the object this object is on.',
        default: undefined,
      },
    ),
    text: t.String({
      example: 'The project is moving forward according to plan...',
      description: 'The text content of the status update.',
    }),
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

export const StoryBaseSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      created_at: t.ReadonlyOptional(
        t.Date({
          example: '2012-02-22T02:06:58.147Z',
          description: 'The time at which this resource was created.',
          readOnly: true,
        }),
      ),
      html_text: t.Optional(
        t.String({
          example: '<body>This is a comment.</body>',
          description:
            '[Opt In](/docs/input-output-options). HTML formatted text for a comment. This will not include the name of the creator.',
        }),
      ),
      is_pinned: t.Optional(
        t.Boolean({
          example: false,
          description: '*Conditional*. Whether the story should be pinned on the resource.',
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
      text: t.Optional(
        t.String({
          example: 'This is a comment.',
          description: 'The plain text of the comment to add. Cannot be used with html_text.',
        }),
      ),
    },
    {
      description: 'A story represents an activity associated with an object in the Asana system.',
    },
  ),
])

export const StoryCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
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
    {
      description: 'A story represents an activity associated with an object in the Asana system.',
    },
  ),
])

export const StoryRequestSchema = StoryBaseSchema

export const StoryResponseDatesSchema = t.Object(
  {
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
  },
  { description: '*Conditional*', readOnly: true },
)

export const TagCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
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
  ),
])

export const StoryResponseSchema = t.Intersect([
  StoryBaseSchema,
  t.Object({
    assignee: t.ReadonlyOptional(UserCompactSchema),
    created_by: t.Optional(UserCompactSchema),
    custom_field: t.ReadonlyOptional(CustomFieldCompactSchema),
    dependency: t.ReadonlyOptional(TaskCompactSchema),
    duplicate_of: t.ReadonlyOptional(TaskCompactSchema),
    duplicated_from: t.ReadonlyOptional(TaskCompactSchema),
    follower: t.ReadonlyOptional(UserCompactSchema),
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
    new_approval_status: t.ReadonlyOptional(
      t.String({
        example: 'approved',
        description: '*Conditional*. The new value of approval status.',
        readOnly: true,
      }),
    ),
    new_date_value: t.ReadonlyOptional(
      t.Intersect([StoryResponseDatesSchema, t.Unknown()], { readOnly: true }),
    ),
    new_dates: t.Optional(StoryResponseDatesSchema),
    new_enum_value: t.ReadonlyOptional(EnumOptionSchema),
    new_multi_enum_values: t.ReadonlyOptional(
      t.Array(EnumOptionSchema, {
        description: '*Conditional*. The new value of a multi-enum custom field story.',
        readOnly: true,
      }),
    ),
    new_name: t.ReadonlyOptional(
      t.String({ example: 'This is the New Name', description: '*Conditional*', readOnly: true }),
    ),
    new_number_value: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: '*Conditional*',
        readOnly: true,
      }),
    ),
    new_people_value: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description: '*Conditional*. The new value of a people custom field story.',
        readOnly: true,
      }),
    ),
    new_resource_subtype: t.ReadonlyOptional(
      t.String({ example: 'milestone', description: '*Conditional*', readOnly: true }),
    ),
    new_section: t.ReadonlyOptional(SectionCompactSchema),
    new_text_value: t.ReadonlyOptional(
      t.String({ example: 'This is the New Text', description: '*Conditional*', readOnly: true }),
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
    num_likes: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: '*Conditional*. The number of users who have liked this story.',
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
    old_date_value: t.ReadonlyOptional(
      t.Intersect([StoryResponseDatesSchema, t.Unknown()], { readOnly: true }),
    ),
    old_dates: t.Optional(StoryResponseDatesSchema),
    old_enum_value: t.ReadonlyOptional(EnumOptionSchema),
    old_multi_enum_values: t.ReadonlyOptional(
      t.Array(EnumOptionSchema, {
        description: '*Conditional*. The old value of a multi-enum custom field story.',
        readOnly: true,
      }),
    ),
    old_name: t.Optional(
      t.String({ example: 'This was the Old Name', description: "*Conditional*'" }),
    ),
    old_number_value: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: '*Conditional*',
        readOnly: true,
      }),
    ),
    old_people_value: t.ReadonlyOptional(
      t.Array(UserCompactSchema, {
        description: '*Conditional*. The old value of a people custom field story.',
        readOnly: true,
      }),
    ),
    old_resource_subtype: t.ReadonlyOptional(
      t.String({ example: 'default_task', description: '*Conditional*', readOnly: true }),
    ),
    old_section: t.ReadonlyOptional(SectionCompactSchema),
    old_text_value: t.ReadonlyOptional(
      t.String({ example: 'This was the Old Text', description: '*Conditional*', readOnly: true }),
    ),
    previews: t.ReadonlyOptional(
      t.Array(PreviewSchema, {
        description:
          '*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
        readOnly: true,
      }),
    ),
    project: t.ReadonlyOptional(ProjectCompactSchema),
    source: t.ReadonlyOptional(
      t.UnionEnum(['web', 'email', 'mobile', 'api', 'unknown'], {
        example: 'web',
        description: 'The component of the Asana product the user used to trigger the story.',
        readOnly: true,
        default: undefined,
      }),
    ),
    story: t.ReadonlyOptional(StoryCompactSchema),
    tag: t.ReadonlyOptional(TagCompactSchema),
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
    task: t.ReadonlyOptional(TaskCompactSchema),
    type: t.ReadonlyOptional(
      t.UnionEnum(['comment', 'system'], {
        example: 'comment',
        readOnly: true,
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
          { example: 'light-green', description: 'Color of the tag.', default: undefined },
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

export const TagRequestSchema = t.Intersect([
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
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/resource/123456789/list',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
    workspace: t.Optional(WorkspaceCompactSchema),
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
  insert_after: t.Optional(
    t.Union([
      t.String({
        example: '124816',
        description:
          'A task in the project to insert the task after, or `null` to insert at the beginning of the list.',
      }),
      t.Null(),
    ]),
  ),
  insert_before: t.Optional(
    t.Union([
      t.String({
        example: '432134',
        description:
          'A task in the project to insert the task before, or `null` to insert at the end of the list.',
      }),
      t.Null(),
    ]),
  ),
  project: t.String({ example: '13579', description: 'The project to add the task to.' }),
  section: t.Optional(
    t.Union([
      t.String({
        example: '987654',
        description:
          'A section in the project to insert the task into. The task will be inserted at the bottom of the section.',
      }),
      t.Null(),
    ]),
  ),
})

export const TaskAddTagRequestSchema = t.Object({
  tag: t.String({ example: '13579', description: 'The tag to add to the task.' }),
})

export const TaskBaseSchema = t.Intersect([
  TaskCompactSchema,
  t.Object({
    actual_time_minutes: t.ReadonlyOptional(
      t.Union([
        t.Number({
          example: 200,
          description:
            'This value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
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
    completed_by: t.ReadonlyOptional(UserCompactSchema),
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
          '[Opt In](/docs/input-output-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
        readOnly: true,
      }),
    ),
    dependents: t.ReadonlyOptional(
      t.Array(AsanaResourceSchema, {
        description:
          '[Opt In](/docs/input-output-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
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
          data: t.Optional(t.String({ example: 'A blob of information.' })),
          gid: t.Optional(t.String({ example: '1234' })),
        },
        {
          example: { data: 'A blob of information', gid: 'my_gid' },
          description:
            '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In] (/docs/input-output-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
        },
      ),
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
    html_notes: t.Optional(
      t.String({
        example: '<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>',
        description:
          '[Opt In](/docs/input-output-options). The notes of the text with formatting as HTML.',
      }),
    ),
    is_rendered_as_separator: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          '[Opt In](/docs/input-output-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/docs/asana-sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`.',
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
      t.Array(
        t.Object({
          project: t.Optional(ProjectCompactSchema),
          section: t.Optional(SectionCompactSchema),
        }),
        {
          description:
            '*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
          readOnly: true,
        },
      ),
    ),
    modified_at: t.ReadonlyOptional(
      t.Date({
        example: '2012-02-22T02:06:58.147Z',
        description:
          'The time at which this task was last modified.\n\n*Note: This does not currently reflect any changes in\nassociations such as projects or comments that may have been\nadded or removed from the task.*',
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
        description: '[Opt In](/docs/input-output-options). The number of subtasks on this task.\n',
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
  }),
])

export const TaskCountResponseSchema = t.Object(
  {
    num_completed_milestones: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'The number of completed milestones in a project.',
      }),
    ),
    num_completed_tasks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        description: 'The number of completed tasks in a project.',
      }),
    ),
    num_incomplete_milestones: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 7,
        description: 'The number of incomplete milestones in a project.',
      }),
    ),
    num_incomplete_tasks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'The number of incomplete tasks in a project.',
      }),
    ),
    num_milestones: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of milestones in a project.',
      }),
    ),
    num_tasks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'The number of tasks in a project.',
      }),
    ),
  },
  { description: 'A response object returned from the task count endpoint.' },
)

export const TaskDuplicateRequestSchema = t.Object({
  include: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: ['notes', 'assignee'],
        description: 'The fields that will be duplicated to the new task.',
        default: undefined,
      },
    ),
  ),
  name: t.Optional(
    t.String({ example: 'New Task Name', description: 'The name of the new task.' }),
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
  tag: t.String({ example: '13579', description: 'The tag to remove from the task.' }),
})

export const TaskRequestSchema = t.Intersect([
  TaskBaseSchema,
  t.Object({
    assignee: t.Optional(
      t.Union([
        t.String({ example: '12345', description: 'Gid of a user.', readOnly: false }),
        t.Null(),
      ]),
    ),
    assignee_section: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
        }),
        t.Null(),
      ]),
    ),
    custom_fields: t.Optional(
      t.Record(
        t.String(),
        t.String({ description: '"{custom_field_gid}" => Value (Can be text, number, etc.)' }),
        {
          example: { '4578152156': 'Not Started', '5678904321': 'On Hold' },
          description:
            'An object where each key is a Custom Field GID and each value is an enum GID, string, number, object, or array.',
        },
      ),
    ),
    followers: t.Optional(
      t.Array(t.String({ description: 'Gid of a user.' }), {
        example: ['12345'],
        description:
          '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
      }),
    ),
    parent: t.Optional(
      t.Union([
        t.String({ example: '12345', description: 'Gid of a task.', readOnly: false }),
        t.Null(),
      ]),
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

export const TaskResponseSchema = t.Intersect([
  TaskBaseSchema,
  t.Object({
    assignee: t.Optional(t.Union([UserCompactSchema, t.Null()])),
    assignee_section: t.Optional(
      t.Union([t.Intersect([SectionCompactSchema, t.Unknown()]), t.Null()]),
    ),
    custom_fields: t.ReadonlyOptional(
      t.Array(CustomFieldResponseSchema, {
        description:
          'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field-gid` endpoint.',
        readOnly: true,
      }),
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
    permalink_url: t.ReadonlyOptional(
      t.String({
        example: 'https://app.asana.com/0/resource/123456789/list',
        description: 'A url that points directly to the object within Asana.',
        readOnly: true,
      }),
    ),
    projects: t.ReadonlyOptional(
      t.Array(ProjectCompactSchema, {
        description:
          '*Create-only.* Array of projects this task is associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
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
  }),
])

export const TaskSetParentRequestSchema = t.Object({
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
  parent: t.String({
    example: '987654',
    description: 'The new parent of the task, or `null` for no parent.',
  }),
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

export const TeamMembershipCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      is_guest: t.Optional(
        t.Boolean({ example: false, description: 'Describes if the user is a guest in the team.' }),
      ),
      team: t.Optional(TeamCompactSchema),
      user: t.Optional(UserCompactSchema),
    },
    { description: "This object represents a user's connection to a team." },
  ),
])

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
        description: 'The description of the team with formatting as HTML.\n',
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
  }),
])

export const TeamResponseSchema = t.Intersect([
  TeamCompactSchema,
  t.Object({
    description: t.Optional(
      t.String({
        example: 'All developers should be members of this team.',
        description: '[Opt In](/docs/input-output-options). The description of the team.\n',
      }),
    ),
    html_description: t.Optional(
      t.String({
        example: '<body><em>All</em> developers should be members of this team.</body>',
        description:
          '[Opt In](/docs/input-output-options). The description of the team with formatting as HTML.\n',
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
  }),
])

export const TimePeriodBaseSchema = t.Intersect([
  TimePeriodCompactSchema,
  t.Object({ parent: t.Optional(TimePeriodCompactSchema) }),
])

export const TimePeriodResponseSchema = t.Intersect([TimePeriodBaseSchema, t.Object({})])

export const UserBaseSchema = UserCompactSchema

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
            image_1024x1024: t.Optional(t.String({ format: 'uri' })),
            image_128x128: t.Optional(t.String({ format: 'uri' })),
            image_21x21: t.Optional(t.String({ format: 'uri' })),
            image_27x27: t.Optional(t.String({ format: 'uri' })),
            image_36x36: t.Optional(t.String({ format: 'uri' })),
            image_60x60: t.Optional(t.String({ format: 'uri' })),
          },
          {
            example: {
              image_1024x1024: 'https://...',
              image_128x128: 'https://...',
              image_21x21: 'https://...',
              image_27x27: 'https://...',
              image_36x36: 'https://...',
              image_60x60: 'https://...',
            },
            description:
              'A map of the user’s profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).',
            readOnly: true,
          },
        ),
        t.Null(),
      ]),
    ),
  }),
])

export const UserRequestSchema = UserCompactSchema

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
  }),
])

export const UserTaskListCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
      name: t.Optional(
        t.String({
          example: 'My Tasks in My Workspace',
          description: 'The name of the user task list.',
        }),
      ),
      owner: t.ReadonlyOptional(UserCompactSchema),
      workspace: t.ReadonlyOptional(WorkspaceCompactSchema),
    },
    {
      description:
        'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My Tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
    },
  ),
])

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export const WebhookCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    {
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
        'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [Event](/docs/tocS_Event) schema.',
    },
  ),
])

export const WebhookFilterSchema = t.Object(
  {
    action: t.Optional(
      t.String({
        example: 'changed',
        description:
          'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [Event](/docs/tocS_Event) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        example: ['due_at', 'due_on', 'dependencies'],
        description:
          '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`',
      }),
    ),
    resource_subtype: t.Optional(
      t.String({
        example: 'milestone',
        description:
          'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
      }),
    ),
    resource_type: t.Optional(
      t.String({
        example: 'task',
        description:
          'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
      }),
    ),
  },
  {
    description:
      'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [Event](/docs/tocS_Event)',
  },
)

export const WebhookRequestSchema = t.Object({
  filters: t.Optional(
    t.Array(t.Intersect([WebhookFilterSchema, t.Unknown(), t.Object({})]), {
      description:
        'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    }),
  ),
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
    filters: t.Optional(
      t.Array(t.Intersect([WebhookFilterSchema, t.Unknown(), t.Object({})]), {
        description:
          'Whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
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

export const WorkspaceMembershipCompactSchema = t.Intersect([
  AsanaResourceSchema,
  t.Object(
    { user: t.Optional(UserCompactSchema), workspace: t.Optional(WorkspaceCompactSchema) },
    { description: 'This object determines if a user is a member of a workspace.' },
  ),
])

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export const WorkspaceMembershipResponseSchema = t.Intersect([
  WorkspaceMembershipCompactSchema,
  t.Object({
    is_active: t.ReadonlyOptional(
      t.Boolean({
        description: 'Reflects if this user still a member of the workspace.',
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
    user_task_list: t.ReadonlyOptional(UserTaskListCompactSchema),
    vacation_dates: t.ReadonlyOptional(
      t.Union([
        t.Object(
          {
            end_on: t.Optional(
              t.Union([
                t.String({
                  example: '2022-11-07',
                  description:
                    "The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
                }),
                t.Null(),
              ]),
            ),
            start_on: t.Optional(
              t.String({
                example: '2022-11-05',
                description:
                  "The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
              }),
            ),
          },
          {
            description:
              'Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
            readOnly: true,
          },
        ),
        t.Null(),
      ]),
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
