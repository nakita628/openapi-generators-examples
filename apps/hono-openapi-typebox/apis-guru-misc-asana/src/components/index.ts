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

export const AddCustomFieldSettingRequestSchema = Type.Object(
  {
    custom_field: Type.String({
      description: 'The custom field to associate with this container.',
      examples: ['14916'],
    }),
    insert_after: Type.Optional(
      Type.String({
        description:
          'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    is_important: Type.Optional(
      Type.Boolean({
        description:
          'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
        examples: [true],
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

export const AsanaNamedResourceSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The name of the object.', examples: ['Bug Task'] }),
      ),
    }),
  ],
  { ref: 'AsanaNamedResource' },
)

export type AsanaNamedResource = Static<typeof AsanaNamedResourceSchema>

export const AttachmentCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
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
        description:
          'An *attachment* object represents any file attached to a task in Asana, whether it’s an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.',
      },
    ),
  ],
  { ref: 'AttachmentCompact' },
)

export type AttachmentCompact = Static<typeof AttachmentCompactSchema>

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = Static<typeof AttachmentBaseSchema>

export const AttachmentRequestSchema = Type.Object(
  {
    connect_to_app: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
      }),
    ),
    file: Type.Optional(Type.String({ description: 'Required for `asana` attachments.\n' })),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'Required identifier of the parent task, project, or project_brief, as a string.\n',
      }),
    ),
    resource_subtype: Type.Optional(
      Type.Union(
        [
          Type.Literal('asana'),
          Type.Literal('dropbox'),
          Type.Literal('gdrive'),
          Type.Literal('onedrive'),
          Type.Literal('box'),
          Type.Literal('vimeo'),
          Type.Literal('external'),
        ],
        {
          description:
            'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
          examples: ['external'],
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      }),
    ),
  },
  { ref: 'AttachmentRequest' },
)

export type AttachmentRequest = Static<typeof AttachmentRequestSchema>

export const TaskCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The name of the task.', examples: ['Bug Task'] }),
        ),
        resource_subtype: Type.Optional(
          Type.Union(
            [
              Type.Literal('default_task'),
              Type.Literal('milestone'),
              Type.Literal('section'),
              Type.Literal('approval'),
            ],
            {
              description:
                'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
              examples: ['default_task'],
            },
          ),
        ),
      },
      {
        description:
          'The *task* is the basic object around which many operations in Asana are centered.',
      },
    ),
  ],
  { ref: 'TaskCompact' },
)

export type TaskCompact = Static<typeof TaskCompactSchema>

export const AttachmentResponseSchema = Type.Intersect(
  [
    AttachmentCompactSchema,
    Type.Object({
      connected_to_app: Type.Optional(
        Type.Boolean({
          description:
            'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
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
              'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
            examples: ['https://s3.amazonaws.com/assets/123/Screenshot.png'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      host: Type.Optional(
        Type.String({
          description:
            'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `box`, and `vimeo`.',
          examples: ['dropbox'],
          readOnly: true,
        }),
      ),
      parent: Type.Optional(
        Type.Intersect([
          TaskCompactSchema,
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
        ]),
      ),
      permanent_url: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uri',
            description: '',
            examples: ['https://s3.amazonaws.com/assets/123/Screenshot.png'],
            readOnly: true,
          }),
          Type.Null(),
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
        ],
        {
          description:
            'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, or `external_administrator`.',
          examples: ['user'],
        },
      ),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email of the actor, if it is a user.',
        examples: ['gregsanchez@example.com'],
      }),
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
  },
  {
    ref: 'AuditLogEventActor',
    description: 'The entity that triggered the event. Will typically be a user.',
  },
)

export type AuditLogEventActor = Static<typeof AuditLogEventActorSchema>

export const AuditLogEventContextSchema = Type.Object(
  {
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
    oauth_app_name: Type.Optional(
      Type.String({
        description:
          'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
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
  },
  { ref: 'AuditLogEventContext', description: 'The context from which this event originated.' },
)

export type AuditLogEventContext = Static<typeof AuditLogEventContextSchema>

export const AuditLogEventDetailsSchema = Type.Object(
  {},
  {
    ref: 'AuditLogEventDetails',
    description: 'Event specific details. The schema will vary depending on the `event_type`.',
  },
)

export type AuditLogEventDetails = Static<typeof AuditLogEventDetailsSchema>

export const AuditLogEventResourceSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'The email of the resource, if applicable.' })),
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the resource.',
        examples: ['1111'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the resource.', examples: ['Example Task'] }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description: 'The subtype of resource. Most resources will not have a subtype.',
        examples: ['milestone'],
      }),
    ),
    resource_type: Type.Optional(
      Type.String({ description: 'The type of resource.', examples: ['task'] }),
    ),
  },
  {
    ref: 'AuditLogEventResource',
    description: 'The primary object that was affected by this event.',
  },
)

export type AuditLogEventResource = Static<typeof AuditLogEventResourceSchema>

export const AuditLogEventSchema = Type.Object(
  {
    actor: Type.Optional(AuditLogEventActorSchema),
    context: Type.Optional(AuditLogEventContextSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the event was created.',
        examples: ['2021-01-01T00:00:00.000Z'],
      }),
    ),
    details: Type.Optional(AuditLogEventDetailsSchema),
    event_category: Type.Optional(
      Type.String({
        description: 'The category that this `event_type` belongs to.',
        examples: ['deletion'],
      }),
    ),
    event_type: Type.Optional(
      Type.String({ description: 'The type of the event.', examples: ['task_deleted'] }),
    ),
    gid: Type.Optional(
      Type.String({
        description: 'Globally unique identifier of the `AuditLogEvent`, as a string.',
        examples: ['12345'],
      }),
    ),
    resource: Type.Optional(AuditLogEventResourceSchema),
  },
  {
    ref: 'AuditLogEvent',
    description:
      'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/supported-auditlogevents) for more details.',
  },
)

export type AuditLogEvent = Static<typeof AuditLogEventSchema>

export const BatchRequestActionSchema = Type.Object(
  {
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
    options: Type.Optional(
      Type.Object(
        {
          fields: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The fields to retrieve in the request.',
              examples: [['name', 'gid', 'notes', 'completed']],
            }),
          ),
          limit: Type.Optional(
            Type.Integer({ description: 'Pagination limit for the request.', examples: [50] }),
          ),
          offset: Type.Optional(
            Type.Integer({
              description: 'Pagination offset for the request.',
              examples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
            }),
          ),
        },
        {
          description:
            'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
          examples: [{ fields: ['name', 'notes', 'completed'], limit: 3 }],
        },
      ),
    ),
    relative_path: Type.String({
      description:
        'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
      examples: ['/tasks/123'],
    }),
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
    body: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The JSON body that the invoked endpoint returned.',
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
        },
      ),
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
    status_code: Type.Optional(
      Type.Integer({
        description: 'The HTTP status code that the invoked endpoint returned.',
        examples: [200],
      }),
    ),
  },
  { ref: 'BatchResponse', description: 'A response object returned from a batch request.' },
)

export type BatchResponse = Static<typeof BatchResponseSchema>

export const EnumOptionSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        color: Type.Optional(
          Type.String({
            description: 'The color of the enum option. Defaults to ‘none’.',
            examples: ['blue'],
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not the enum option is a selectable value for the custom field.',
            examples: [true],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'The name of the enum option.', examples: ['Low'] }),
        ),
      },
      {
        description:
          'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
      },
    ),
  ],
  { ref: 'EnumOption' },
)

export type EnumOption = Static<typeof EnumOptionSchema>

export const CustomFieldCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        date_value: Type.Optional(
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
        enabled: Type.Optional(
          Type.Boolean({
            description: '*Conditional*. Determines if the custom field is enabled or not.',
            examples: [true],
          }),
        ),
        enum_options: Type.Optional(
          Type.Array(EnumOptionSchema, {
            description:
              '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
          }),
        ),
        enum_value: Type.Optional(
          Type.Intersect([
            EnumOptionSchema,
            Type.Object(
              {},
              {
                description:
                  '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
              },
            ),
          ]),
        ),
        multi_enum_values: Type.Optional(
          Type.Array(EnumOptionSchema, {
            description:
              '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'The name of the custom field.', examples: ['Status'] }),
        ),
        number_value: Type.Optional(
          Type.Number({
            description: '*Conditional*. This number is the value of a `number` custom field.',
            examples: [5.2],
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
            ],
            {
              description: 'The type of the custom field. Must be one of the given values.\n',
              examples: ['text'],
            },
          ),
        ),
        text_value: Type.Optional(
          Type.String({
            description: '*Conditional*. This string is the value of a `text` custom field.',
            examples: ['Some Value'],
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('text'),
              Type.Literal('enum'),
              Type.Literal('multi_enum'),
              Type.Literal('number'),
            ],
            {
              description:
                '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
              readOnly: true,
            },
          ),
        ),
      },
      {
        description:
          'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [Custom Fields](/docs/asana-custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
      },
    ),
  ],
  { ref: 'CustomFieldCompact' },
)

export type CustomFieldCompact = Static<typeof CustomFieldCompactSchema>

export const CustomFieldBaseSchema = Type.Intersect(
  [
    CustomFieldCompactSchema,
    Type.Object({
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
        Type.Union([Type.Literal('prefix'), Type.Literal('suffix')], {
          description:
            'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
          examples: ['suffix'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: '[Opt In](/docs/input-output-options). The description of the custom field.',
          examples: ['Development team priority'],
        }),
      ),
      enum_options: Type.Optional(
        Type.Array(EnumOptionSchema, {
          description:
            '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
        }),
      ),
      format: Type.Optional(
        Type.Union(
          [
            Type.Literal('currency'),
            Type.Literal('identifier'),
            Type.Literal('percentage'),
            Type.Literal('custom'),
            Type.Literal('none'),
          ],
          { description: 'The format of this custom field.', examples: ['custom'] },
        ),
      ),
      has_notifications_enabled: Type.Optional(
        Type.Boolean({
          description:
            '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
          examples: [true],
        }),
      ),
      is_global_to_workspace: Type.Optional(
        Type.Boolean({
          description:
            'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
          examples: [true],
          readOnly: true,
        }),
      ),
      precision: Type.Optional(
        Type.Integer({
          description:
            'Only relevant for custom fields of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
          examples: [2],
        }),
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
      people_value: Type.Optional(
        Type.Array(Type.String({ description: 'The GID of a user.' }), {
          description:
            '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
          examples: [['12345']],
        }),
      ),
      workspace: Type.String({
        description: '*Create-Only* The workspace to create a custom field in.',
        examples: ['1331'],
      }),
    }),
  ],
  { ref: 'CustomFieldRequest' },
)

export type CustomFieldRequest = Static<typeof CustomFieldRequestSchema>

export const UserCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description: '*Read-only except when same user as requester*. The user’s name.',
            examples: ['Greg Sanchez'],
          }),
        ),
      },
      {
        description:
          'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
      },
    ),
  ],
  { ref: 'UserCompact' },
)

export type UserCompact = Static<typeof UserCompactSchema>

export const CustomFieldResponseSchema = Type.Intersect(
  [
    CustomFieldBaseSchema,
    Type.Object({
      created_by: Type.Optional(Type.Union([UserCompactSchema, Type.Null()])),
      people_value: Type.Optional(
        Type.Array(UserCompactSchema, {
          description:
            '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/docs/user-compact) objects reflects the values of a `people` custom field.',
        }),
      ),
    }),
  ],
  { ref: 'CustomFieldResponse' },
)

export type CustomFieldResponse = Static<typeof CustomFieldResponseSchema>

export const CustomFieldSettingCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {},
      {
        description:
          'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
      },
    ),
  ],
  { ref: 'CustomFieldSettingCompact' },
)

export type CustomFieldSettingCompact = Static<typeof CustomFieldSettingCompactSchema>

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = Static<typeof CustomFieldSettingBaseSchema>

export const ProjectCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description:
              'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
            examples: ['Stuff to buy'],
          }),
        ),
      },
      {
        description:
          'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
      },
    ),
  ],
  { ref: 'ProjectCompact' },
)

export type ProjectCompact = Static<typeof ProjectCompactSchema>

export const CustomFieldSettingResponseSchema = Type.Intersect(
  [
    CustomFieldSettingCompactSchema,
    Type.Object({
      custom_field: Type.Optional(
        Type.Intersect([
          CustomFieldResponseSchema,
          Type.Object(
            {},
            { description: 'The custom field that is applied to the `parent`.', readOnly: true },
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
    }),
  ],
  { ref: 'CustomFieldSettingResponse' },
)

export type CustomFieldSettingResponse = Static<typeof CustomFieldSettingResponseSchema>

export const DateVariableCompactSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'The description of what the date variable is used for when instantiating a project.',
        examples: ['Choose a start date for your project.'],
        readOnly: true,
      }),
    ),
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
  },
  { ref: 'DateVariableCompact' },
)

export type DateVariableCompact = Static<typeof DateVariableCompactSchema>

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
    after_enum_option: Type.Optional(
      Type.String({
        description:
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
        examples: ['12345'],
      }),
    ),
    before_enum_option: Type.Optional(
      Type.String({
        description:
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
        examples: ['12345'],
      }),
    ),
    enum_option: Type.String({
      description: 'The gid of the enum option to relocate.',
      examples: ['97285'],
    }),
  },
  { ref: 'EnumOptionInsertRequest' },
)

export type EnumOptionInsertRequest = Static<typeof EnumOptionInsertRequestSchema>

export const EnumOptionRequestSchema = Type.Intersect(
  [
    EnumOptionSchema,
    Type.Object({
      insert_after: Type.Optional(
        Type.String({
          description:
            'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
          examples: ['12345'],
        }),
      ),
      insert_before: Type.Optional(
        Type.String({
          description:
            'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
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
    message: Type.Optional(
      Type.String({
        description: 'Message providing more detail about the error that occurred, if available.',
        examples: ['project: Missing input'],
        readOnly: true,
      }),
    ),
    phrase: Type.Optional(
      Type.String({
        description:
          '*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana’s logs.',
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
    action: Type.Optional(
      Type.String({
        description:
          'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
        examples: ['changed'],
        readOnly: true,
      }),
    ),
    change: Type.Optional(
      Type.Object(
        {
          action: Type.Optional(
            Type.String({
              description:
                'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
              examples: ['changed'],
              readOnly: true,
            }),
          ),
          added_value: Type.Optional(
            Type.Any({
              description:
                "*Conditional.* This property is only present when the **field's** `action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
              examples: [{ gid: '12345', resource_type: 'user' }],
            }),
          ),
          field: Type.Optional(
            Type.String({
              description: 'The name of the field that has changed in the resource.',
              examples: ['assignee'],
              readOnly: true,
            }),
          ),
          new_value: Type.Optional(
            Type.Any({
              description:
                "*Conditional.* This property is only present when the **field's** `action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
              examples: [{ gid: '12345', resource_type: 'user' }],
            }),
          ),
          removed_value: Type.Optional(
            Type.Any({
              description:
                "*Conditional.* This property is only present when the **field's** `action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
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
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the event occurred.',
        examples: ['2012-02-22T02:06:58.147Z'],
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
    user: Type.Optional(
      Type.Intersect([
        UserCompactSchema,
        Type.Any({ description: 'The user who triggered the event.' }),
      ]),
    ),
  },
  {
    ref: 'EventResponse',
    description:
      "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event’s user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
  },
)

export type EventResponse = Static<typeof EventResponseSchema>

export const GoalAddSubgoalRequestSchema = Type.Object(
  {
    insert_after: Type.Optional(
      Type.String({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    subgoal: Type.String({
      description: 'The goal gid to add as subgoal to a parent goal',
      examples: ['1331'],
    }),
  },
  { ref: 'GoalAddSubgoalRequest' },
)

export type GoalAddSubgoalRequest = Static<typeof GoalAddSubgoalRequestSchema>

export const GoalAddSupportingRelationshipRequestSchema = Type.Object(
  {
    contribution_weight: Type.Optional(
      Type.Number({
        description:
          "The weight that the supporting resource's progress will contribute to the supported goal's progress. This can only be 0 or 1.",
        examples: [1],
      }),
    ),
    insert_after: Type.Optional(
      Type.String({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
        examples: ['1331'],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
        examples: ['1331'],
      }),
    ),
    supporting_resource: Type.String({
      description:
        'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, or portfolio.',
      examples: ['12345'],
    }),
  },
  { ref: 'GoalAddSupportingRelationshipRequest' },
)

export type GoalAddSupportingRelationshipRequest = Static<
  typeof GoalAddSupportingRelationshipRequestSchema
>

export const GoalAddSupportingWorkRequestSchema = Type.Object(
  {
    supporting_work: Type.String({
      description: 'The project/portfolio gid to add as supporting work for a goal',
      examples: ['1331'],
    }),
  },
  { ref: 'GoalAddSupportingWorkRequest' },
)

export type GoalAddSupportingWorkRequest = Static<typeof GoalAddSupportingWorkRequestSchema>

export const GoalBaseSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object({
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
      html_notes: Type.Optional(
        Type.String({
          description: 'The notes of the goal with formatting as HTML.',
          examples: ['<body>Start building brand awareness.</body>'],
        }),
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
      name: Type.Optional(
        Type.String({
          description: 'The name of the goal.',
          examples: ['Grow web traffic by 30%'],
        }),
      ),
      notes: Type.Optional(
        Type.String({
          description:
            'Free-form textual information associated with the goal (i.e. its description).',
          examples: ['Start building brand awareness.'],
        }),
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
    }),
  ],
  { ref: 'GoalBase' },
)

export type GoalBase = Static<typeof GoalBaseSchema>

export const GoalCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          description: 'The name of the goal.',
          examples: ['Grow web traffic by 30%'],
        }),
      ),
      owner: Type.Optional(
        Type.Intersect([UserCompactSchema, Type.Union([Type.Object({}), Type.Null()])]),
      ),
    }),
  ],
  { ref: 'GoalCompact' },
)

export type GoalCompact = Static<typeof GoalCompactSchema>

export const GoalMembershipCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        is_commenter: Type.Optional(
          Type.Boolean({
            description: 'Describes if the user is comment only in goal.',
            examples: [false],
          }),
        ),
        is_editor: Type.Optional(
          Type.Boolean({
            description: 'Describes if the user is editor in goal.',
            examples: [false],
          }),
        ),
        member: Type.Optional(UserCompactSchema),
      },
      { description: "This object represents a user's connection to a goal." },
    ),
  ],
  { ref: 'GoalMembershipCompact' },
)

export type GoalMembershipCompact = Static<typeof GoalMembershipCompactSchema>

export const GoalMembershipBaseSchema = GoalMembershipCompactSchema

export type GoalMembershipBase = Static<typeof GoalMembershipBaseSchema>

export const GoalMembershipResponseSchema = GoalMembershipCompactSchema

export type GoalMembershipResponse = Static<typeof GoalMembershipResponseSchema>

export const GoalMetricBaseSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object({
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
      current_display_value: Type.Optional(
        Type.String({
          description: 'This string is the current value of a goal metric of type string.',
          examples: ['8.12'],
          readOnly: true,
        }),
      ),
      current_number_value: Type.Optional(
        Type.Number({
          description: 'This number is the current value of a goal metric of type number.',
          examples: [8.12],
        }),
      ),
      initial_number_value: Type.Optional(
        Type.Number({
          description: 'This number is the start value of a goal metric of type number.',
          examples: [5.2],
        }),
      ),
      precision: Type.Optional(
        Type.Integer({
          description:
            '*Conditional*. Only relevant for goal metrics of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
          examples: [2],
        }),
      ),
      progress_source: Type.Optional(
        Type.Union(
          [
            Type.Literal('manual'),
            Type.Literal('subgoal_progress'),
            Type.Literal('project_task_completion'),
            Type.Literal('project_milestone_completion'),
            Type.Literal('external'),
          ],
          {
            description:
              "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals or projects, or managed by an integration with an external data source, such as Salesforce.",
            examples: ['manual'],
          },
        ),
      ),
      resource_subtype: Type.Optional(
        Type.Literal('number', {
          description:
            'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
          examples: ['number'],
          readOnly: true,
        }),
      ),
      target_number_value: Type.Optional(
        Type.Number({
          description:
            'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
          examples: [10.2],
        }),
      ),
      unit: Type.Optional(
        Type.Union([Type.Literal('none'), Type.Literal('currency'), Type.Literal('percentage')], {
          description: 'A supported unit of measure for the goal metric, or none.',
        }),
      ),
    }),
  ],
  { ref: 'GoalMetricBase' },
)

export type GoalMetricBase = Static<typeof GoalMetricBaseSchema>

export const GoalMetricCurrentValueRequestSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object({
      current_number_value: Type.Optional(
        Type.Number({
          description:
            '*Conditional*. This number is the current value of a goal metric of type number.',
          examples: [8.12],
        }),
      ),
    }),
  ],
  { ref: 'GoalMetricCurrentValueRequest' },
)

export type GoalMetricCurrentValueRequest = Static<typeof GoalMetricCurrentValueRequestSchema>

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = Static<typeof GoalMetricRequestSchema>

export const GoalRelationshipCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        contribution_weight: Type.Optional(
          Type.Number({
            description:
              "The weight that the supporting resource's progress contributes to the supported goal's progress. This can only be 0 or 1.",
            examples: [1],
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
  ],
  { ref: 'GoalRelationshipCompact' },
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

export const GoalRemoveSupportingRelationshipRequestSchema = Type.Object(
  {
    supporting_resource: Type.String({
      description:
        'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, or portfolio.',
      examples: ['12345'],
    }),
  },
  { ref: 'GoalRemoveSupportingRelationshipRequest' },
)

export type GoalRemoveSupportingRelationshipRequest = Static<
  typeof GoalRemoveSupportingRelationshipRequestSchema
>

export const GoalRequestSchema = Type.Intersect(
  [
    GoalBaseSchema,
    Type.Object({
      followers: Type.Optional(
        Type.Array(Type.String({ description: 'The `gid` of a user.' }), { examples: [['12345']] }),
      ),
      owner: Type.Optional(
        Type.Union([
          Type.String({ description: 'The `gid` of a user.', examples: ['12345'] }),
          Type.Null(),
        ]),
      ),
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
      time_period: Type.Optional(
        Type.Union([
          Type.String({ description: 'The `gid` of a time period.', examples: ['12345'] }),
          Type.Null(),
        ]),
      ),
      workspace: Type.Optional(
        Type.String({ description: 'The `gid` of a workspace.', examples: ['12345'] }),
      ),
    }),
  ],
  { ref: 'GoalRequest' },
)

export type GoalRequest = Static<typeof GoalRequestSchema>

export const StatusUpdateCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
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
        title: Type.Optional(
          Type.String({
            description: 'The title of the status update.',
            examples: ['Status Update - Jun 15'],
          }),
        ),
      },
      {
        description:
          "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the project.",
      },
    ),
  ],
  { ref: 'StatusUpdateCompact' },
)

export type StatusUpdateCompact = Static<typeof StatusUpdateCompactSchema>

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

export const TeamCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The name of the team.', examples: ['Marketing'] }),
        ),
      },
      {
        description:
          'A *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
      },
    ),
  ],
  { ref: 'TeamCompact' },
)

export type TeamCompact = Static<typeof TeamCompactSchema>

export const TimePeriodCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object({
      display_name: Type.Optional(
        Type.String({
          description: 'A string representing the cadence code and the fiscal year.',
          examples: ['Q1 FY22'],
        }),
      ),
      end_on: Type.Optional(
        Type.String({
          description: 'The localized end date of the time period in `YYYY-MM-DD` format.',
          examples: ['2019-09-14'],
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
          {
            description:
              'The cadence and index of the time period. The value is one of: `FY`, `H1`, `H2`, `Q1`, `Q2`, `Q3`, or `Q4`.',
            examples: ['Q1'],
          },
        ),
      ),
      start_on: Type.Optional(
        Type.String({
          description: 'The localized start date of the time period in `YYYY-MM-DD` format.',
          examples: ['2019-09-13'],
        }),
      ),
    }),
  ],
  { ref: 'TimePeriodCompact' },
)

export type TimePeriodCompact = Static<typeof TimePeriodCompactSchema>

export const WorkspaceCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description: 'The name of the workspace.',
            examples: ['My Company Workspace'],
          }),
        ),
      },
      {
        description:
          'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
      },
    ),
  ],
  { ref: 'WorkspaceCompact' },
)

export type WorkspaceCompact = Static<typeof WorkspaceCompactSchema>

export const GoalResponseSchema = Type.Intersect(
  [
    GoalBaseSchema,
    Type.Object({
      current_status_update: Type.Optional(Type.Union([StatusUpdateCompactSchema, Type.Null()])),
      followers: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: 'Array of users who are members of this goal.',
        }),
      ),
      likes: Type.Optional(
        Type.Array(LikeSchema, {
          description: 'Array of likes for users who have liked this goal.',
          readOnly: true,
        }),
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
      num_likes: Type.Optional(
        Type.Integer({
          description: 'The number of users who have liked this goal.',
          examples: [5],
          readOnly: true,
        }),
      ),
      owner: Type.Optional(
        Type.Intersect([UserCompactSchema, Type.Union([Type.Object({}), Type.Null()])]),
      ),
      team: Type.Optional(
        Type.Intersect([TeamCompactSchema, Type.Union([Type.Object({}), Type.Null()])], {
          description:
            '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        }),
      ),
      time_period: Type.Optional(
        Type.Intersect([TimePeriodCompactSchema, Type.Union([Type.Object({}), Type.Null()])]),
      ),
      workspace: Type.Optional(Type.Intersect([WorkspaceCompactSchema, Type.Object({})])),
    }),
  ],
  { ref: 'GoalResponse' },
)

export type GoalResponse = Static<typeof GoalResponseSchema>

export const ProjectTemplateCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'Name of the project template.', examples: ['Packing list'] }),
        ),
      },
      {
        description:
          'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
      },
    ),
  ],
  { ref: 'ProjectTemplateCompact' },
)

export type ProjectTemplateCompact = Static<typeof ProjectTemplateCompactSchema>

export const JobCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        new_project: Type.Optional(ProjectCompactSchema),
        new_project_template: Type.Optional(ProjectTemplateCompactSchema),
        new_task: Type.Optional(TaskCompactSchema),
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
              description:
                'The current status of this job. The value is one of: `not_started`, `in_progress`, `succeeded`, or `failed`.',
              examples: ['in_progress'],
              readOnly: true,
            },
          ),
        ),
      },
      {
        description: 'A *job* is an object representing a process that handles asynchronous work.',
      },
    ),
  ],
  { ref: 'JobCompact' },
)

export type JobCompact = Static<typeof JobCompactSchema>

export const JobBaseSchema = JobCompactSchema

export type JobBase = Static<typeof JobBaseSchema>

export const JobResponseSchema = JobCompactSchema

export type JobResponse = Static<typeof JobResponseSchema>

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

export const OrganizationExportCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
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
                'Download this URL to retreive the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
              examples: [
                'https://asana-export.s3.amazonaws.com/export-4632784536274-20170127-43246.json.gz?AWSAccessKeyId=xxxxxxxx',
              ],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        organization: Type.Optional(WorkspaceCompactSchema),
        state: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('started'),
              Type.Literal('finished'),
              Type.Literal('error'),
            ],
            {
              description: 'The current state of the export.',
              examples: ['started'],
              readOnly: true,
            },
          ),
        ),
      },
      {
        description:
          'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
      },
    ),
  ],
  { ref: 'OrganizationExportCompact' },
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
    insert_after: Type.Optional(
      Type.String({
        description:
          'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
        examples: ['1331'],
      }),
    ),
    item: Type.String({ description: 'The item to add to the portfolio.', examples: ['1331'] }),
  },
  { ref: 'PortfolioAddItemRequest' },
)

export type PortfolioAddItemRequest = Static<typeof PortfolioAddItemRequestSchema>

export const PortfolioCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'The name of the portfolio.', examples: ['Bug Portfolio'] }),
        ),
      },
      {
        description:
          'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/docs/asana-project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 500 items and, like projects, a max of 20 custom fields.',
      },
    ),
  ],
  { ref: 'PortfolioCompact' },
)

export type PortfolioCompact = Static<typeof PortfolioCompactSchema>

export const PortfolioBaseSchema = Type.Intersect(
  [
    PortfolioCompactSchema,
    Type.Object({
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
    }),
  ],
  { ref: 'PortfolioBase' },
)

export type PortfolioBase = Static<typeof PortfolioBaseSchema>

export const PortfolioMembershipCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      { portfolio: Type.Optional(PortfolioCompactSchema), user: Type.Optional(UserCompactSchema) },
      { description: 'This object determines if a user is a member of a portfolio.' },
    ),
  ],
  { ref: 'PortfolioMembershipCompact' },
)

export type PortfolioMembershipCompact = Static<typeof PortfolioMembershipCompactSchema>

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = Static<typeof PortfolioMembershipBaseSchema>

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
      members: Type.Optional(
        Type.Array(Type.String({ description: 'Gid of an object.' }), {
          description:
            'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
          examples: [['52164', '15363']],
          readOnly: true,
        }),
      ),
      public: Type.Optional(
        Type.Boolean({
          description: 'True if the portfolio is public to its workspace members.',
          examples: [false],
        }),
      ),
      workspace: Type.Optional(
        Type.String({ description: 'Gid of an object.', examples: ['167589'] }),
      ),
    }),
  ],
  { ref: 'PortfolioRequest' },
)

export type PortfolioRequest = Static<typeof PortfolioRequestSchema>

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
      current_status_update: Type.Optional(Type.Union([StatusUpdateCompactSchema, Type.Null()])),
      custom_field_settings: Type.Optional(
        Type.Array(CustomFieldSettingResponseSchema, {
          description: 'Array of custom field settings applied to the portfolio.',
        }),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldCompactSchema, { description: 'Array of Custom Fields.' }),
      ),
      due_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The localized day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
            examples: ['2019-09-15'],
          }),
          Type.Null(),
        ]),
      ),
      members: Type.Optional(Type.Array(UserCompactSchema, { readOnly: true })),
      owner: Type.Optional(UserCompactSchema),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      public: Type.Optional(
        Type.Boolean({
          description: 'True if the portfolio is public to its workspace members.',
          examples: [false],
        }),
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
    }),
  ],
  { ref: 'PortfolioResponse' },
)

export type PortfolioResponse = Static<typeof PortfolioResponseSchema>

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
        description: 'HTML formatted text for the body of the preview.',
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

export const ProjectStatusCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        title: Type.Optional(
          Type.String({
            description: 'The title of the project status update.',
            examples: ['Status Update - Jun 15'],
          }),
        ),
      },
      {
        description:
          '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
      },
    ),
  ],
  { ref: 'ProjectStatusCompact' },
)

export type ProjectStatusCompact = Static<typeof ProjectStatusCompactSchema>

export const ProjectStatusBaseSchema = Type.Intersect(
  [
    ProjectStatusCompactSchema,
    Type.Object({
      color: Type.Union(
        [Type.Literal('green'), Type.Literal('yellow'), Type.Literal('red'), Type.Literal('blue')],
        { description: 'The color associated with the status update.' },
      ),
      html_text: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
          examples: [
            '<body>The project <strong>is</strong> moving forward according to plan...</body>',
          ],
        }),
      ),
      text: Type.String({
        description: 'The text content of the status update.',
        examples: ['The project is moving forward according to plan...'],
      }),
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
            ],
            { description: 'Color of the project.', examples: ['light-green'] },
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
      current_status: Type.Optional(Type.Union([ProjectStatusResponseSchema, Type.Null()])),
      current_status_update: Type.Optional(Type.Union([StatusUpdateCompactSchema, Type.Null()])),
      custom_field_settings: Type.Optional(
        Type.Array(CustomFieldSettingResponseSchema, {
          description: 'Array of Custom Field Settings (in compact form).',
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
            format: 'date-time',
            description: '*Deprecated: new integrations should prefer the `due_on` field.*',
            examples: ['2019-09-15'],
          }),
          Type.Null(),
        ]),
      ),
      due_on: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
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
            '[Opt In](/docs/input-output-options). The notes of the project with formatting as HTML.',
          examples: ['<body>These are things we need to purchase.</body>'],
        }),
      ),
      is_template: Type.Optional(
        Type.Boolean({
          description:
            '[Opt In](/docs/input-output-options). *Deprecated - please use a project template endpoint instead (more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432)).* Determines if the project is a template.',
          examples: [false],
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
          description: 'True if the project is public to its team.',
          examples: [false],
        }),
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
      workspace: Type.Optional(
        Type.Intersect([
          WorkspaceCompactSchema,
          Type.Object(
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
  ],
  { ref: 'ProjectBase' },
)

export type ProjectBase = Static<typeof ProjectBaseSchema>

export const ProjectBriefCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {},
      {
        description:
          'A *Project Brief* allows you to explain the what and why of the project to your team.',
      },
    ),
  ],
  { ref: 'ProjectBriefCompact' },
)

export type ProjectBriefCompact = Static<typeof ProjectBriefCompactSchema>

export const ProjectBriefBaseSchema = Type.Intersect(
  [
    ProjectBriefCompactSchema,
    Type.Object({
      html_text: Type.Optional(
        Type.String({
          description: 'HTML formatted text for the project brief.',
          examples: ['<body>This is a <strong>project brief</strong>.</body>'],
        }),
      ),
      title: Type.Optional(
        Type.String({
          description: 'The title of the project brief.',
          examples: ['Stuff to buy — Project Brief'],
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
      text: Type.Optional(
        Type.String({
          description: '[Opt In](/docs/input-output-options). The plain text of the project brief.',
          examples: ['This is a project brief.'],
        }),
      ),
    }),
  ],
  { ref: 'ProjectBriefResponse' },
)

export type ProjectBriefResponse = Static<typeof ProjectBriefResponseSchema>

export const ProjectDuplicateRequestSchema = Type.Object(
  {
    include: Type.Optional(
      Type.Union(
        [
          Type.Literal('members'),
          Type.Literal('notes'),
          Type.Literal('forms'),
          Type.Literal('task_notes'),
          Type.Literal('task_assignee'),
          Type.Literal('task_subtasks'),
          Type.Literal('task_attachments'),
          Type.Literal('task_dates'),
          Type.Literal('task_dependencies'),
          Type.Literal('task_followers'),
          Type.Literal('task_tags'),
          Type.Literal('task_projects'),
        ],
        {
          description:
            'The elements that will be duplicated to the new project. Tasks are always included.',
          examples: [['members', 'task_notes']],
        },
      ),
    ),
    name: Type.String({
      description: 'The name of the new project.',
      examples: ['New Project Name'],
    }),
    schedule_dates: Type.Optional(
      Type.Object(
        {
          due_on: Type.Optional(
            Type.String({
              description:
                'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
              examples: ['2019-05-21'],
            }),
          ),
          should_skip_weekends: Type.Boolean({
            description: 'Determines if the auto-shifted dates should skip weekends.',
            examples: [true],
          }),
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
            'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires either `start_on` or `due_on`, but not both.',
        },
      ),
    ),
    team: Type.Optional(
      Type.String({
        description:
          'Sets the team of the new project. If team is not defined, the new project will be in the same team as the the original project.',
        examples: ['12345'],
      }),
    ),
  },
  { ref: 'ProjectDuplicateRequest' },
)

export type ProjectDuplicateRequest = Static<typeof ProjectDuplicateRequestSchema>

export const ProjectMembershipCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      { user: Type.Optional(UserCompactSchema) },
      {
        description:
          'With the introduction of “comment-only” projects in Asana, a user’s membership in a project comes with associated permissions. These permissions (whether a user has full access to the project or comment-only access) are accessible through the project memberships endpoints described here.',
      },
    ),
  ],
  { ref: 'ProjectMembershipCompact' },
)

export type ProjectMembershipCompact = Static<typeof ProjectMembershipCompactSchema>

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = Static<typeof ProjectMembershipBaseSchema>

export const ProjectMembershipResponseSchema = Type.Intersect(
  [
    ProjectMembershipCompactSchema,
    Type.Object({
      project: Type.Optional(ProjectCompactSchema),
      write_access: Type.Optional(
        Type.Union([Type.Literal('full_write'), Type.Literal('comment_only')], {
          description:
            'Whether the user has full access to the project or has comment-only access.',
          examples: ['full_write'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'ProjectMembershipResponse' },
)

export type ProjectMembershipResponse = Static<typeof ProjectMembershipResponseSchema>

export const ProjectRequestSchema = Type.Intersect(
  [
    ProjectBaseSchema,
    Type.Object({
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({ description: '"{custom_field_gid}" => Value (Can be text, number, etc.)' }),
          {
            description:
              'An object where each key is a Custom Field GID and each value is an enum GID, string, number, or object.',
            examples: [{ '4578152156': 'Not Started', '5678904321': 'On Hold' }],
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
          description: 'The team that this project is shared with.',
          examples: ['12345'],
        }),
      ),
    }),
  ],
  { ref: 'ProjectRequest' },
)

export type ProjectRequest = Static<typeof ProjectRequestSchema>

export const ProjectResponseSchema = Type.Intersect(
  [
    ProjectBaseSchema,
    Type.Object({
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
      completed_by: Type.Optional(Type.Union([UserCompactSchema, Type.Null()])),
      created_from_template: Type.Optional(
        Type.Intersect([
          ProjectTemplateCompactSchema,
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  '[Opt In](/docs/input-output-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldCompactSchema, {
          description: 'Array of Custom Fields.',
          readOnly: true,
        }),
      ),
      followers: Type.Optional(
        Type.Array(UserCompactSchema, {
          description:
            'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
          readOnly: true,
        }),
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
      owner: Type.Optional(Type.Union([UserCompactSchema, Type.Null()])),
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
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
                  '[Opt In](/docs/input-output-options). The project brief associated with this project.',
              },
            ),
            Type.Null(),
          ]),
        ]),
      ),
      team: Type.Optional(
        Type.Intersect([
          TeamCompactSchema,
          Type.Object({}, { description: 'The team that this project is shared with.' }),
        ]),
      ),
    }),
  ],
  { ref: 'ProjectResponse' },
)

export type ProjectResponse = Static<typeof ProjectResponseSchema>

export const ProjectSaveAsTemplateRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the new project template.',
      examples: ['New Project Template'],
    }),
    public: Type.Boolean({
      description: 'Sets the project template to public to its team.',
      examples: [true],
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
  },
  { ref: 'ProjectSaveAsTemplateRequest' },
)

export type ProjectSaveAsTemplateRequest = Static<typeof ProjectSaveAsTemplateRequestSchema>

export const ProjectSectionInsertRequestSchema = Type.Object(
  {
    after_section: Type.Optional(
      Type.String({
        description:
          'Insert the given section immediately after the section specified by this parameter.',
        examples: ['987654'],
      }),
    ),
    before_section: Type.Optional(
      Type.String({
        description:
          'Insert the given section immediately before the section specified by this parameter.',
        examples: ['86420'],
      }),
    ),
    project: Type.String({
      description: 'The project in which to reorder the given section.',
      examples: ['123456'],
    }),
    section: Type.String({ description: 'The section to reorder.', examples: ['321654'] }),
  },
  { ref: 'ProjectSectionInsertRequest' },
)

export type ProjectSectionInsertRequest = Static<typeof ProjectSectionInsertRequestSchema>

export const ProjectStatusRequestSchema = ProjectStatusBaseSchema

export type ProjectStatusRequest = Static<typeof ProjectStatusRequestSchema>

export const ProjectTemplateBaseSchema = Type.Intersect(
  [
    ProjectTemplateCompactSchema,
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
            { description: 'Color of the project template.', examples: ['light-green'] },
          ),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.String({
          description: 'Free-form textual information associated with the project template',
          examples: ['These are things we need to pack for a trip.'],
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description: 'The description of the project template with formatting as HTML.',
          examples: ['<body>These are things we need to pack for a trip.</body>'],
        }),
      ),
      owner: Type.Optional(Type.Union([UserCompactSchema, Type.Null()])),
      public: Type.Optional(
        Type.Boolean({
          description: 'True if the project template is public to its team.',
          examples: [false],
        }),
      ),
      requested_dates: Type.Optional(
        Type.Array(DateVariableCompactSchema, {
          description:
            'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
          readOnly: true,
        }),
      ),
      team: Type.Optional(TeamCompactSchema),
    }),
  ],
  { ref: 'ProjectTemplateBase' },
)

export type ProjectTemplateBase = Static<typeof ProjectTemplateBaseSchema>

export const ProjectTemplateInstantiateProjectRequestSchema = Type.Object(
  {
    is_strict: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
        examples: [true],
      }),
    ),
    name: Type.String({
      description: 'The name of the new project.',
      examples: ['New Project Name'],
    }),
    public: Type.Boolean({
      description: 'Sets the project to public to its team.',
      examples: [true],
    }),
    requested_dates: Type.Optional(
      Type.Array(DateVariableRequestSchema, {
        description: 'Array of mappings of date variables to calendar dates.',
      }),
    ),
    team: Type.Optional(
      Type.String({
        description:
          '*Conditional*. Sets the team of the new project. If the project template exists in an _organization_, you must specify a value for `team` and not `workspace`.',
        examples: ['12345'],
      }),
    ),
    workspace: Type.Optional(
      Type.String({
        description:
          '*Conditional*. Sets the workspace of the new project. If the project template exists in a _workspace_, you must specify a value for `workspace` and not `team`.',
        examples: ['12345'],
      }),
    ),
  },
  { ref: 'ProjectTemplateInstantiateProjectRequest' },
)

export type ProjectTemplateInstantiateProjectRequest = Static<
  typeof ProjectTemplateInstantiateProjectRequestSchema
>

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = Static<typeof ProjectTemplateResponseSchema>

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

export const SectionCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description: 'The name of the section (i.e. the text displayed as the section header).',
            examples: ['Next Actions'],
          }),
        ),
      },
      {
        description:
          'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
      },
    ),
  ],
  { ref: 'SectionCompact' },
)

export type SectionCompact = Static<typeof SectionCompactSchema>

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = Static<typeof SectionBaseSchema>

export const SectionRequestSchema = Type.Object(
  {
    insert_after: Type.Optional(
      Type.String({
        description:
          'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
        examples: ['987654'],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
        examples: ['86420'],
      }),
    ),
    name: Type.String({
      description: 'The text to be displayed as the section name. This cannot be an empty string.',
      examples: ['Next Actions'],
    }),
    project: Type.Unknown(),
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
    insert_after: Type.Optional(
      Type.String({
        description:
          'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
        examples: ['987654'],
      }),
    ),
    insert_before: Type.Optional(
      Type.String({
        description:
          'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
        examples: ['86420'],
      }),
    ),
    task: Type.String({ description: 'The task to add to this section.', examples: ['123456'] }),
  },
  { ref: 'SectionTaskInsertRequest' },
)

export type SectionTaskInsertRequest = Static<typeof SectionTaskInsertRequestSchema>

export const StatusUpdateBaseSchema = Type.Intersect(
  [
    StatusUpdateCompactSchema,
    Type.Object({
      html_text: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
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
            'The type associated with the status update. This represents the current state of the object this object is on.',
        },
      ),
      text: Type.String({
        description: 'The text content of the status update.',
        examples: ['The project is moving forward according to plan...'],
      }),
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

export const StoryBaseSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time at which this resource was created.',
            examples: ['2012-02-22T02:06:58.147Z'],
            readOnly: true,
          }),
        ),
        html_text: Type.Optional(
          Type.String({
            description:
              '[Opt In](/docs/input-output-options). HTML formatted text for a comment. This will not include the name of the creator.',
            examples: ['<body>This is a comment.</body>'],
          }),
        ),
        is_pinned: Type.Optional(
          Type.Boolean({
            description: '*Conditional*. Whether the story should be pinned on the resource.',
            examples: [false],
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
        text: Type.Optional(
          Type.String({
            description: 'The plain text of the comment to add. Cannot be used with html_text.',
            examples: ['This is a comment.'],
          }),
        ),
      },
      {
        description:
          'A story represents an activity associated with an object in the Asana system.',
      },
    ),
  ],
  { ref: 'StoryBase' },
)

export type StoryBase = Static<typeof StoryBaseSchema>

export const StoryCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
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
        description:
          'A story represents an activity associated with an object in the Asana system.',
      },
    ),
  ],
  { ref: 'StoryCompact' },
)

export type StoryCompact = Static<typeof StoryCompactSchema>

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = Static<typeof StoryRequestSchema>

export const StoryResponseDatesSchema = Type.Object(
  {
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
  },
  { ref: 'StoryResponseDates', description: '*Conditional*', readOnly: true },
)

export type StoryResponseDates = Static<typeof StoryResponseDatesSchema>

export const TagCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description:
              'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
            examples: ['Stuff to buy'],
          }),
        ),
      },
      {
        description:
          'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
      },
    ),
  ],
  { ref: 'TagCompact' },
)

export type TagCompact = Static<typeof TagCompactSchema>

export const StoryResponseSchema = Type.Intersect(
  [
    StoryBaseSchema,
    Type.Object({
      assignee: Type.Optional(UserCompactSchema),
      created_by: Type.Optional(UserCompactSchema),
      custom_field: Type.Optional(CustomFieldCompactSchema),
      dependency: Type.Optional(TaskCompactSchema),
      duplicate_of: Type.Optional(TaskCompactSchema),
      duplicated_from: Type.Optional(TaskCompactSchema),
      follower: Type.Optional(UserCompactSchema),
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
      new_approval_status: Type.Optional(
        Type.String({
          description: '*Conditional*. The new value of approval status.',
          examples: ['approved'],
          readOnly: true,
        }),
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
      new_dates: Type.Optional(StoryResponseDatesSchema),
      new_enum_value: Type.Optional(EnumOptionSchema),
      new_multi_enum_values: Type.Optional(
        Type.Array(EnumOptionSchema, {
          description: '*Conditional*. The new value of a multi-enum custom field story.',
          readOnly: true,
        }),
      ),
      new_name: Type.Optional(
        Type.String({
          description: '*Conditional*',
          examples: ['This is the New Name'],
          readOnly: true,
        }),
      ),
      new_number_value: Type.Optional(
        Type.Integer({ description: '*Conditional*', examples: [2], readOnly: true }),
      ),
      new_people_value: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: '*Conditional*. The new value of a people custom field story.',
          readOnly: true,
        }),
      ),
      new_resource_subtype: Type.Optional(
        Type.String({ description: '*Conditional*', examples: ['milestone'], readOnly: true }),
      ),
      new_section: Type.Optional(SectionCompactSchema),
      new_text_value: Type.Optional(
        Type.String({
          description: '*Conditional*',
          examples: ['This is the New Text'],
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
      num_likes: Type.Optional(
        Type.Integer({
          description: '*Conditional*. The number of users who have liked this story.',
          examples: [5],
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
      old_date_value: Type.Optional(
        Type.Intersect(
          [
            StoryResponseDatesSchema,
            Type.Any({ description: '*Conditional*. The old value of a date custom field story.' }),
          ],
          { readOnly: true },
        ),
      ),
      old_dates: Type.Optional(StoryResponseDatesSchema),
      old_enum_value: Type.Optional(EnumOptionSchema),
      old_multi_enum_values: Type.Optional(
        Type.Array(EnumOptionSchema, {
          description: '*Conditional*. The old value of a multi-enum custom field story.',
          readOnly: true,
        }),
      ),
      old_name: Type.Optional(
        Type.String({ description: "*Conditional*'", examples: ['This was the Old Name'] }),
      ),
      old_number_value: Type.Optional(
        Type.Integer({ description: '*Conditional*', examples: [1], readOnly: true }),
      ),
      old_people_value: Type.Optional(
        Type.Array(UserCompactSchema, {
          description: '*Conditional*. The old value of a people custom field story.',
          readOnly: true,
        }),
      ),
      old_resource_subtype: Type.Optional(
        Type.String({ description: '*Conditional*', examples: ['default_task'], readOnly: true }),
      ),
      old_section: Type.Optional(SectionCompactSchema),
      old_text_value: Type.Optional(
        Type.String({
          description: '*Conditional*',
          examples: ['This was the Old Text'],
          readOnly: true,
        }),
      ),
      previews: Type.Optional(
        Type.Array(PreviewSchema, {
          description:
            '*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
          readOnly: true,
        }),
      ),
      project: Type.Optional(ProjectCompactSchema),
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
      story: Type.Optional(StoryCompactSchema),
      tag: Type.Optional(TagCompactSchema),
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
      task: Type.Optional(TaskCompactSchema),
      type: Type.Optional(
        Type.Union([Type.Literal('comment'), Type.Literal('system')], {
          examples: ['comment'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'StoryResponse' },
)

export type StoryResponse = Static<typeof StoryResponseSchema>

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

export const TagRequestSchema = Type.Intersect(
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
  { ref: 'TagRequest' },
)

export type TagRequest = Static<typeof TagRequestSchema>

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
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      workspace: Type.Optional(WorkspaceCompactSchema),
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
    insert_after: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A task in the project to insert the task after, or `null` to insert at the beginning of the list.',
          examples: ['124816'],
        }),
        Type.Null(),
      ]),
    ),
    insert_before: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A task in the project to insert the task before, or `null` to insert at the end of the list.',
          examples: ['432134'],
        }),
        Type.Null(),
      ]),
    ),
    project: Type.String({ description: 'The project to add the task to.', examples: ['13579'] }),
    section: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A section in the project to insert the task into. The task will be inserted at the bottom of the section.',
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
  { tag: Type.String({ description: 'The tag to add to the task.', examples: ['13579'] }) },
  { ref: 'TaskAddTagRequest' },
)

export type TaskAddTagRequest = Static<typeof TaskAddTagRequestSchema>

export const TaskBaseSchema = Type.Intersect(
  [
    TaskCompactSchema,
    Type.Object({
      actual_time_minutes: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'This value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
            examples: [200],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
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
      completed_by: Type.Optional(UserCompactSchema),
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
            '[Opt In](/docs/input-output-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
          readOnly: true,
        }),
      ),
      dependents: Type.Optional(
        Type.Array(AsanaResourceSchema, {
          description:
            '[Opt In](/docs/input-output-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
          readOnly: true,
        }),
      ),
      due_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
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
            data: Type.Optional(Type.String({ examples: ['A blob of information.'] })),
            gid: Type.Optional(Type.String({ examples: ['1234'] })),
          },
          {
            description:
              '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In] (/docs/input-output-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
            examples: [{ data: 'A blob of information', gid: 'my_gid' }],
          },
        ),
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
      html_notes: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/input-output-options). The notes of the text with formatting as HTML.',
          examples: ['<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>'],
        }),
      ),
      is_rendered_as_separator: Type.Optional(
        Type.Boolean({
          description:
            '[Opt In](/docs/input-output-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/docs/asana-sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`.',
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
        Type.Array(
          Type.Object({
            project: Type.Optional(ProjectCompactSchema),
            section: Type.Optional(SectionCompactSchema),
          }),
          {
            description:
              '*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
            readOnly: true,
          },
        ),
      ),
      modified_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time at which this task was last modified.\n\n*Note: This does not currently reflect any changes in\nassociations such as projects or comments that may have been\nadded or removed from the task.*',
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
            '[Opt In](/docs/input-output-options). The number of subtasks on this task.\n',
          examples: [3],
          readOnly: true,
        }),
      ),
      start_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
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
    }),
  ],
  { ref: 'TaskBase' },
)

export type TaskBase = Static<typeof TaskBaseSchema>

export const TaskCountResponseSchema = Type.Object(
  {
    num_completed_milestones: Type.Optional(
      Type.Integer({
        description: 'The number of completed milestones in a project.',
        examples: [3],
      }),
    ),
    num_completed_tasks: Type.Optional(
      Type.Integer({ description: 'The number of completed tasks in a project.', examples: [150] }),
    ),
    num_incomplete_milestones: Type.Optional(
      Type.Integer({
        description: 'The number of incomplete milestones in a project.',
        examples: [7],
      }),
    ),
    num_incomplete_tasks: Type.Optional(
      Type.Integer({ description: 'The number of incomplete tasks in a project.', examples: [50] }),
    ),
    num_milestones: Type.Optional(
      Type.Integer({ description: 'The number of milestones in a project.', examples: [10] }),
    ),
    num_tasks: Type.Optional(
      Type.Integer({ description: 'The number of tasks in a project.', examples: [200] }),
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
    include: Type.Optional(
      Type.Union(
        [
          Type.Literal('notes'),
          Type.Literal('assignee'),
          Type.Literal('subtasks'),
          Type.Literal('attachments'),
          Type.Literal('tags'),
          Type.Literal('followers'),
          Type.Literal('projects'),
          Type.Literal('dates'),
          Type.Literal('dependencies'),
          Type.Literal('parent'),
        ],
        {
          description: 'The fields that will be duplicated to the new task.',
          examples: [['notes', 'assignee']],
        },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the new task.', examples: ['New Task Name'] }),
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
  { tag: Type.String({ description: 'The tag to remove from the task.', examples: ['13579'] }) },
  { ref: 'TaskRemoveTagRequest' },
)

export type TaskRemoveTagRequest = Static<typeof TaskRemoveTagRequestSchema>

export const TaskRequestSchema = Type.Intersect(
  [
    TaskBaseSchema,
    Type.Object({
      assignee: Type.Optional(
        Type.Union([
          Type.String({ description: 'Gid of a user.', examples: ['12345'], readOnly: false }),
          Type.Null(),
        ]),
      ),
      assignee_section: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
            examples: ['12345'],
          }),
          Type.Null(),
        ]),
      ),
      custom_fields: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({ description: '"{custom_field_gid}" => Value (Can be text, number, etc.)' }),
          {
            description:
              'An object where each key is a Custom Field GID and each value is an enum GID, string, number, object, or array.',
            examples: [{ '4578152156': 'Not Started', '5678904321': 'On Hold' }],
          },
        ),
      ),
      followers: Type.Optional(
        Type.Array(Type.String({ description: 'Gid of a user.' }), {
          description:
            '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
          examples: [['12345']],
        }),
      ),
      parent: Type.Optional(
        Type.Union([
          Type.String({ description: 'Gid of a task.', examples: ['12345'], readOnly: false }),
          Type.Null(),
        ]),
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
  { ref: 'TaskRequest' },
)

export type TaskRequest = Static<typeof TaskRequestSchema>

export const TaskResponseSchema = Type.Intersect(
  [
    TaskBaseSchema,
    Type.Object({
      assignee: Type.Optional(Type.Union([UserCompactSchema, Type.Null()])),
      assignee_section: Type.Optional(
        Type.Union([
          Type.Intersect([
            SectionCompactSchema,
            Type.Any({
              description:
                'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
            }),
          ]),
          Type.Null(),
        ]),
      ),
      custom_fields: Type.Optional(
        Type.Array(CustomFieldResponseSchema, {
          description:
            'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field-gid` endpoint.',
          readOnly: true,
        }),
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
      permalink_url: Type.Optional(
        Type.String({
          description: 'A url that points directly to the object within Asana.',
          examples: ['https://app.asana.com/0/resource/123456789/list'],
          readOnly: true,
        }),
      ),
      projects: Type.Optional(
        Type.Array(ProjectCompactSchema, {
          description:
            '*Create-only.* Array of projects this task is associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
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
    }),
  ],
  { ref: 'TaskResponse' },
)

export type TaskResponse = Static<typeof TaskResponseSchema>

export const TaskSetParentRequestSchema = Type.Object(
  {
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
    parent: Type.String({
      description: 'The new parent of the task, or `null` for no parent.',
      examples: ['987654'],
    }),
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

export const TeamMembershipCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        is_guest: Type.Optional(
          Type.Boolean({
            description: 'Describes if the user is a guest in the team.',
            examples: [false],
          }),
        ),
        team: Type.Optional(TeamCompactSchema),
        user: Type.Optional(UserCompactSchema),
      },
      { description: "This object represents a user's connection to a team." },
    ),
  ],
  { ref: 'TeamMembershipCompact' },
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
          description: 'The description of the team with formatting as HTML.\n',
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
          description: '[Opt In](/docs/input-output-options). The description of the team.\n',
          examples: ['All developers should be members of this team.'],
        }),
      ),
      html_description: Type.Optional(
        Type.String({
          description:
            '[Opt In](/docs/input-output-options). The description of the team with formatting as HTML.\n',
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
    }),
  ],
  { ref: 'TeamResponse' },
)

export type TeamResponse = Static<typeof TeamResponseSchema>

export const TimePeriodBaseSchema = Type.Intersect(
  [TimePeriodCompactSchema, Type.Object({ parent: Type.Optional(TimePeriodCompactSchema) })],
  { ref: 'TimePeriodBase' },
)

export type TimePeriodBase = Static<typeof TimePeriodBaseSchema>

export const TimePeriodResponseSchema = Type.Intersect([TimePeriodBaseSchema, Type.Object({})], {
  ref: 'TimePeriodResponse',
})

export type TimePeriodResponse = Static<typeof TimePeriodResponseSchema>

export const UserBaseSchema = UserCompactSchema

export type UserBase = Static<typeof UserBaseSchema>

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
              image_1024x1024: Type.Optional(Type.String({ format: 'uri' })),
              image_128x128: Type.Optional(Type.String({ format: 'uri' })),
              image_21x21: Type.Optional(Type.String({ format: 'uri' })),
              image_27x27: Type.Optional(Type.String({ format: 'uri' })),
              image_36x36: Type.Optional(Type.String({ format: 'uri' })),
              image_60x60: Type.Optional(Type.String({ format: 'uri' })),
            },
            {
              description:
                'A map of the user’s profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).',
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

export const UserRequestSchema = UserCompactSchema

export type UserRequest = Static<typeof UserRequestSchema>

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
    }),
  ],
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const UserTaskListCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description: 'The name of the user task list.',
            examples: ['My Tasks in My Workspace'],
          }),
        ),
        owner: Type.Optional(UserCompactSchema),
        workspace: Type.Optional(WorkspaceCompactSchema),
      },
      {
        description:
          'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My Tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
      },
    ),
  ],
  { ref: 'UserTaskListCompact' },
)

export type UserTaskListCompact = Static<typeof UserTaskListCompactSchema>

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = Static<typeof UserTaskListBaseSchema>

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = Static<typeof UserTaskListRequestSchema>

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = Static<typeof UserTaskListResponseSchema>

export const WebhookCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      {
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
        description:
          'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [Event](/docs/tocS_Event) schema.',
      },
    ),
  ],
  { ref: 'WebhookCompact' },
)

export type WebhookCompact = Static<typeof WebhookCompactSchema>

export const WebhookFilterSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [Event](/docs/tocS_Event) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
        examples: ['changed'],
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`',
        examples: [['due_at', 'due_on', 'dependencies']],
      }),
    ),
    resource_subtype: Type.Optional(
      Type.String({
        description:
          'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
        examples: ['milestone'],
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description:
          'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
        examples: ['task'],
      }),
    ),
  },
  {
    ref: 'WebhookFilter',
    description:
      'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [Event](/docs/tocS_Event)',
  },
)

export type WebhookFilter = Static<typeof WebhookFilterSchema>

export const WebhookRequestSchema = Type.Object(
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

export const WorkspaceMembershipCompactSchema = Type.Intersect(
  [
    AsanaResourceSchema,
    Type.Object(
      { user: Type.Optional(UserCompactSchema), workspace: Type.Optional(WorkspaceCompactSchema) },
      { description: 'This object determines if a user is a member of a workspace.' },
    ),
  ],
  { ref: 'WorkspaceMembershipCompact' },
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
      is_active: Type.Optional(
        Type.Boolean({
          description: 'Reflects if this user still a member of the workspace.',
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
      user_task_list: Type.Optional(UserTaskListCompactSchema),
      vacation_dates: Type.Optional(
        Type.Union([
          Type.Object(
            {
              end_on: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
                    examples: ['2022-11-07'],
                  }),
                  Type.Null(),
                ]),
              ),
              start_on: Type.Optional(
                Type.String({
                  description:
                    "The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
                  examples: ['2022-11-05'],
                }),
              ),
            },
            {
              description:
                'Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
              readOnly: true,
            },
          ),
          Type.Null(),
        ]),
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
export const AttachmentPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuditLogActorGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const AuditLogEndAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const AuditLogEventTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuditLogResourceGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuditLogStartAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const CompletedSinceParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomFieldPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const GoalPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GoalRelationshipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JobPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MemberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MessagePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OffsetParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OrganizationExportPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ParentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PortfolioMembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PortfolioPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PortfolioQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const ProjectBriefPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectMembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectStatusPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectTemplatePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SectionPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StatusPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StoryPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TaskPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamMembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimePeriodPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserTaskListPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WebhookPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkspaceMembershipPathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkspacePathGidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkspaceQueryParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description: "There is an issue between the load balancers and Asana's API.",
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'This usually occurs because of a missing or malformed parameter. Check the documentation and the syntax of your request and try again.',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'The authentication and request syntax was valid but the server is refusing to complete the request. This can happen if you try to read or write to objects or properties that the user does not have access to.',
}
export const GatewayTimeoutResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description: 'This request took too long to complete.',
}
export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'Sadly, sometimes requests to the API are not successful. Failures can occur for a wide range of reasons. In all cases, the API should return an HTTP Status Code that indicates the nature of the failure, with a response body in JSON format containing additional information. In the event of a server error the response body will contain an error phrase. These phrases are automatically generated using the [node-asana-phrase library](https://github.com/Asana/node-asana-phrase) and can be used by Asana support to quickly look up the incident that caused the server error.',
}
export const InternalServerErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'There was a problem on Asana’s end. In the event of a server error the response body should contain an error phrase. These phrases can be used by Asana support to quickly look up the incident that caused the server error. Some errors are due to server load, and will not supply an error phrase.',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'Either the request method and path supplied do not specify a known action in the API, or the object specified by the request does not exist.',
}
export const PaymentRequiredResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'The request was valid, but the queried object or object mutation specified in the request is above your current premium level.',
}
export const ServiceUnavailableResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'Either the upstream service is unavailable to the API, or the API has been intentionally shut off.',
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'You have exceeded one of the enforced rate limits in the API. See the [documentation on rate limiting](https://developers.asana.com/docs/#rate-limits) for more information.',
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
  description:
    'A valid authentication token was not provided with the request, so the API could not associate a user with the request.',
}
