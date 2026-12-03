import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddCustomFieldSettingRequestSchema = Schema.Struct({
  custom_field: Schema.String.annotate({
    description: 'The custom field to associate with this container.',
    jsonSchemaExamples: ['14916'],
  }),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  is_important: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type AddCustomFieldSettingRequest = Schema.Schema.Type<
  typeof AddCustomFieldSettingRequestSchema
>

export const AddFollowersRequestSchema = Schema.Struct({
  followers: Schema.String.annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: ['521621,621373'],
  }),
})

export type AddFollowersRequest = Schema.Schema.Type<typeof AddFollowersRequestSchema>

export const AddMembersRequestSchema = Schema.Struct({
  members: Schema.String.annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: ['521621,621373'],
  }),
})

export type AddMembersRequest = Schema.Schema.Type<typeof AddMembersRequestSchema>

export const AsanaResourceSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })

export type AsanaResource = Schema.Schema.Type<typeof AsanaResourceSchema>

export const AsanaNamedResourceSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the object.',
        jsonSchemaExamples: ['Bug Task'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AsanaNamedResource = Schema.Schema.Type<typeof AsanaNamedResourceSchema>

export const AttachmentCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the file.',
        jsonSchemaExamples: ['Screenshot.png'],
        readOnly: true,
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
        jsonSchemaExamples: ['dropbox'],
      }),
    ),
  }).annotate({
    description:
      'An *attachment* object represents any file attached to a task in Asana, whether it’s an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AttachmentCompact = Schema.Schema.Type<typeof AttachmentCompactSchema>

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = Schema.Schema.Type<typeof AttachmentBaseSchema>

export const AttachmentRequestSchema = Schema.Struct({
  connect_to_app: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
    }),
  ),
  file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Required for `asana` attachments.\n' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the external resource being attached. Required for attachments of type `external`.\n',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.Literals([
      'asana',
      'dropbox',
      'gdrive',
      'onedrive',
      'box',
      'vimeo',
      'external',
    ]).annotate({
      description:
        'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
      jsonSchemaExamples: ['external'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the external resource being attached. Required for attachments of type `external`.\n',
    }),
  ),
})

export type AttachmentRequest = Schema.Schema.Type<typeof AttachmentRequestSchema>

export const TaskCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the task.',
        jsonSchemaExamples: ['Bug Task'],
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.Literals(['default_task', 'milestone', 'section', 'approval']).annotate({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
        jsonSchemaExamples: ['default_task'],
      }),
    ),
  }).annotate({
    description:
      'The *task* is the basic object around which many operations in Asana are centered.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TaskCompact = Schema.Schema.Type<typeof TaskCompactSchema>

export const AttachmentResponseSchema = (() => {
  const M0 = AttachmentCompactSchema
  const M1 = Schema.Struct({
    connected_to_app: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    download_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
        jsonSchemaExamples: ['https://s3.amazonaws.com/assets/123/Screenshot.png'],
        readOnly: true,
      }),
    ),
    host: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `box`, and `vimeo`.',
        jsonSchemaExamples: ['dropbox'],
        readOnly: true,
      }),
    ),
    parent: Schema.optionalKey(
      (() => {
        const M0 = TaskCompactSchema
        const M1 = Schema.Struct({
          resource_subtype: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The resource subtype of the parent resource that the filter applies to.',
              jsonSchemaExamples: ['default_task'],
            }),
          ),
        }).annotate({ description: 'The task this attachment is attached to.', readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    permanent_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description: '',
        jsonSchemaExamples: ['https://s3.amazonaws.com/assets/123/Screenshot.png'],
        readOnly: true,
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The size of the attachment in bytes. Only present when the `resource_subtype` is `asana`.',
        jsonSchemaExamples: [12345],
        readOnly: true,
      }),
    ),
    view_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'The URL where the attachment can be viewed, which may be friendlier to users in a browser than just directing them to a raw file. May be null if no view URL exists for the service.',
        jsonSchemaExamples: ['https://www.dropbox.com/s/123/Screenshot.png'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AttachmentResponse = Schema.Schema.Type<typeof AttachmentResponseSchema>

export const AuditLogEventActorSchema = Schema.Struct({
  actor_type: Schema.optionalKey(
    Schema.Literals([
      'user',
      'asana',
      'asana_support',
      'anonymous',
      'external_administrator',
    ]).annotate({
      description:
        'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, or `external_administrator`.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the actor, if it is a user.',
      jsonSchemaExamples: ['gregsanchez@example.com'],
    }),
  ),
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the actor, if it is a user.',
      jsonSchemaExamples: ['1111'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the actor, if it is a user.',
      jsonSchemaExamples: ['Greg Sanchez'],
    }),
  ),
}).annotate({ description: 'The entity that triggered the event. Will typically be a user.' })

export type AuditLogEventActor = Schema.Schema.Type<typeof AuditLogEventActorSchema>

export const AuditLogEventContextSchema = Schema.Struct({
  api_authentication_method: Schema.optionalKey(
    Schema.Literals(['cookie', 'oauth', 'personal_access_token', 'service_account']).annotate({
      description:
        'The authentication method used in the context of an API request.\nOnly present if the `context_type` is `api`. Can be one of `cookie`, `oauth`, `personal_access_token`, or `service_account`.',
    }),
  ),
  client_ip_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IP address of the client that initiated the event, if applicable.',
      jsonSchemaExamples: ['1.1.1.1'],
    }),
  ),
  context_type: Schema.optionalKey(
    Schema.Literals([
      'web',
      'desktop',
      'mobile',
      'asana_support',
      'asana',
      'email',
      'api',
    ]).annotate({
      description:
        'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
      jsonSchemaExamples: ['web'],
    }),
  ),
  oauth_app_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
    }),
  ),
  user_agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user agent of the client that initiated the event, if applicable.',
      jsonSchemaExamples: [
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
      ],
    }),
  ),
}).annotate({ description: 'The context from which this event originated.' })

export type AuditLogEventContext = Schema.Schema.Type<typeof AuditLogEventContextSchema>

export const AuditLogEventDetailsSchema = Schema.Struct({}).annotate({
  description: 'Event specific details. The schema will vary depending on the `event_type`.',
})

export type AuditLogEventDetails = Schema.Schema.Type<typeof AuditLogEventDetailsSchema>

export const AuditLogEventResourceSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email of the resource, if applicable.' }),
  ),
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource.',
      jsonSchemaExamples: ['1111'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the resource.',
      jsonSchemaExamples: ['Example Task'],
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subtype of resource. Most resources will not have a subtype.',
      jsonSchemaExamples: ['milestone'],
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of resource.', jsonSchemaExamples: ['task'] }),
  ),
}).annotate({ description: 'The primary object that was affected by this event.' })

export type AuditLogEventResource = Schema.Schema.Type<typeof AuditLogEventResourceSchema>

export const AuditLogEventSchema = Schema.Struct({
  actor: Schema.optionalKey(AuditLogEventActorSchema),
  context: Schema.optionalKey(AuditLogEventContextSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the event was created.',
      jsonSchemaExamples: ['2021-01-01T00:00:00.000Z'],
    }),
  ),
  details: Schema.optionalKey(AuditLogEventDetailsSchema),
  event_category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category that this `event_type` belongs to.',
      jsonSchemaExamples: ['deletion'],
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the event.',
      jsonSchemaExamples: ['task_deleted'],
    }),
  ),
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the `AuditLogEvent`, as a string.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  resource: Schema.optionalKey(AuditLogEventResourceSchema),
}).annotate({
  description:
    'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/supported-auditlogevents) for more details.',
})

export type AuditLogEvent = Schema.Schema.Type<typeof AuditLogEventSchema>

export const BatchRequestActionSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
      jsonSchemaExamples: [{ assignee: 'me', workspace: '1337' }],
    }),
  ),
  method: Schema.Literals(['get', 'post', 'put', 'delete', 'patch', 'head']).annotate({
    description: 'The HTTP method you wish to emulate for the action.',
    jsonSchemaExamples: ['get'],
  }),
  options: Schema.optionalKey(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The fields to retrieve in the request.',
          jsonSchemaExamples: [['name', 'gid', 'notes', 'completed']],
        }),
      ),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Pagination limit for the request.',
          jsonSchemaExamples: [50],
        }),
      ),
      offset: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Pagination offset for the request.',
          jsonSchemaExamples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
        }),
      ),
    }).annotate({
      description:
        'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
      jsonSchemaExamples: [{ fields: ['name', 'notes', 'completed'], limit: 3 }],
    }),
  ),
  relative_path: Schema.String.annotate({
    description:
      'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
    jsonSchemaExamples: ['/tasks/123'],
  }),
}).annotate({ description: 'An action object for use in a batch request.' })

export type BatchRequestAction = Schema.Schema.Type<typeof BatchRequestActionSchema>

export const BatchRequestSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(BatchRequestActionSchema)),
}).annotate({ description: 'A request object for use in a batch request.' })

export type BatchRequest = Schema.Schema.Type<typeof BatchRequestSchema>

export const BatchResponseSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The JSON body that the invoked endpoint returned.',
      jsonSchemaExamples: [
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
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
      jsonSchemaExamples: [{ location: '/tasks/1234' }],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code that the invoked endpoint returned.',
      jsonSchemaExamples: [200],
    }),
  ),
}).annotate({ description: 'A response object returned from a batch request.' })

export type BatchResponse = Schema.Schema.Type<typeof BatchResponseSchema>

export const EnumOptionSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    color: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The color of the enum option. Defaults to ‘none’.',
        jsonSchemaExamples: ['blue'],
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the enum option is a selectable value for the custom field.',
        jsonSchemaExamples: [true],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the enum option.',
        jsonSchemaExamples: ['Low'],
      }),
    ),
  }).annotate({
    description:
      'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EnumOption = Schema.Schema.Type<typeof EnumOptionSchema>

export const CustomFieldCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    date_value: Schema.optionalKey(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A string representing the date in YYYY-MM-DD format.',
            jsonSchemaExamples: ['2024-08-23'],
          }),
        ),
        date_time: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A string representing the date in ISO 8601 format. If no time value is selected, the value of `date-time` will be `null`.',
            jsonSchemaExamples: ['2024-08-23T22:00:00.000Z'],
          }),
        ),
      }).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
      }),
    ),
    display_value: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
        jsonSchemaExamples: ['blue'],
        readOnly: true,
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '*Conditional*. Determines if the custom field is enabled or not.',
        jsonSchemaExamples: [true],
      }),
    ),
    enum_options: Schema.optionalKey(
      Schema.Array(EnumOptionSchema).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
      }),
    ),
    enum_value: Schema.optionalKey(
      (() => {
        const M0 = EnumOptionSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    multi_enum_values: Schema.optionalKey(
      Schema.Array(EnumOptionSchema).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the custom field.',
        jsonSchemaExamples: ['Status'],
      }),
    ),
    number_value: Schema.optionalKey(
      Schema.Number.annotate({
        description: '*Conditional*. This number is the value of a `number` custom field.',
        jsonSchemaExamples: [5.2],
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.Literals(['text', 'enum', 'multi_enum', 'number', 'date', 'people']).annotate({
        description: 'The type of the custom field. Must be one of the given values.\n',
        jsonSchemaExamples: ['text'],
      }),
    ),
    text_value: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*. This string is the value of a `text` custom field.',
        jsonSchemaExamples: ['Some Value'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['text', 'enum', 'multi_enum', 'number']).annotate({
        description:
          '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [Custom Fields](/docs/asana-custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomFieldCompact = Schema.Schema.Type<typeof CustomFieldCompactSchema>

export const CustomFieldBaseSchema = (() => {
  const M0 = CustomFieldCompactSchema
  const M1 = Schema.Struct({
    asana_created_field: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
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
      ).annotate({
        description:
          '*Conditional*. A unique identifier to associate this field with the template source of truth.',
        jsonSchemaExamples: ['priority'],
        readOnly: true,
      }),
    ),
    currency_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'ISO 4217 currency code to format this custom field. This will be null if the `format` is not `currency`.',
        jsonSchemaExamples: ['EUR'],
      }),
    ),
    custom_label: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'This is the string that appears next to the custom field value. This will be null if the `format` is not `custom`.',
        jsonSchemaExamples: ['gold pieces'],
      }),
    ),
    custom_label_position: Schema.optionalKey(
      Schema.Literals(['prefix', 'suffix']).annotate({
        description:
          'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
        jsonSchemaExamples: ['suffix'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: '[Opt In](/docs/input-output-options). The description of the custom field.',
        jsonSchemaExamples: ['Development team priority'],
      }),
    ),
    enum_options: Schema.optionalKey(
      Schema.Array(EnumOptionSchema).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/docs/create-an-enum-option).',
      }),
    ),
    format: Schema.optionalKey(
      Schema.Literals(['currency', 'identifier', 'percentage', 'custom', 'none']).annotate({
        description: 'The format of this custom field.',
        jsonSchemaExamples: ['custom'],
      }),
    ),
    has_notifications_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
        jsonSchemaExamples: [true],
      }),
    ),
    is_global_to_workspace: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    precision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Only relevant for custom fields of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
        jsonSchemaExamples: [2],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomFieldBase = Schema.Schema.Type<typeof CustomFieldBaseSchema>

export const CustomFieldRequestSchema = (() => {
  const M0 = CustomFieldBaseSchema
  const M1 = Schema.Struct({
    people_value: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'The GID of a user.' })).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
    workspace: Schema.String.annotate({
      description: '*Create-Only* The workspace to create a custom field in.',
      jsonSchemaExamples: ['1331'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomFieldRequest = Schema.Schema.Type<typeof CustomFieldRequestSchema>

export const UserCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Read-only except when same user as requester*. The user’s name.',
        jsonSchemaExamples: ['Greg Sanchez'],
      }),
    ),
  }).annotate({
    description:
      'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UserCompact = Schema.Schema.Type<typeof UserCompactSchema>

export const CustomFieldResponseSchema = (() => {
  const M0 = CustomFieldBaseSchema
  const M1 = Schema.Struct({
    created_by: Schema.optionalKey(Schema.NullOr(UserCompactSchema)),
    people_value: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/docs/user-compact) objects reflects the values of a `people` custom field.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomFieldResponse = Schema.Schema.Type<typeof CustomFieldResponseSchema>

export const CustomFieldSettingCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({}).annotate({
    description:
      'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomFieldSettingCompact = Schema.Schema.Type<typeof CustomFieldSettingCompactSchema>

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = Schema.Schema.Type<typeof CustomFieldSettingBaseSchema>

export const ProjectCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        jsonSchemaExamples: ['Stuff to buy'],
      }),
    ),
  }).annotate({
    description:
      'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectCompact = Schema.Schema.Type<typeof ProjectCompactSchema>

export const CustomFieldSettingResponseSchema = (() => {
  const M0 = CustomFieldSettingCompactSchema
  const M1 = Schema.Struct({
    custom_field: Schema.optionalKey(
      (() => {
        const M0 = CustomFieldResponseSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The custom field that is applied to the `parent`.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    is_important: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a project or portfolio.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    parent: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            'The parent to which the custom field is applied. This can be a project or portfolio and indicates that the tasks or projects that the parent contains may be given custom field values for this custom field.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    project: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Deprecated: new integrations should prefer the `parent` field.* The id of the project that this custom field settings refers to.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomFieldSettingResponse = Schema.Schema.Type<typeof CustomFieldSettingResponseSchema>

export const DateVariableCompactSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of what the date variable is used for when instantiating a project.',
      jsonSchemaExamples: ['Choose a start date for your project.'],
      readOnly: true,
    }),
  ),
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
      jsonSchemaExamples: ['1'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the date variable.',
      jsonSchemaExamples: ['Start Date'],
      readOnly: true,
    }),
  ),
})

export type DateVariableCompact = Schema.Schema.Type<typeof DateVariableCompactSchema>

export const DateVariableRequestSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date with which the date variable should be replaced when instantiating a project. This takes a date with `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2022-01-01'],
    }),
  ),
})

export type DateVariableRequest = Schema.Schema.Type<typeof DateVariableRequestSchema>

export const EmptyResponseSchema = Schema.Struct({}).annotate({
  description:
    'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
})

export type EmptyResponse = Schema.Schema.Type<typeof EmptyResponseSchema>

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = Schema.Schema.Type<typeof EnumOptionBaseSchema>

export const EnumOptionInsertRequestSchema = Schema.Struct({
  after_enum_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  before_enum_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  enum_option: Schema.String.annotate({
    description: 'The gid of the enum option to relocate.',
    jsonSchemaExamples: ['97285'],
  }),
})

export type EnumOptionInsertRequest = Schema.Schema.Type<typeof EnumOptionInsertRequestSchema>

export const EnumOptionRequestSchema = (() => {
  const M0 = EnumOptionSchema
  const M1 = Schema.Struct({
    insert_after: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    insert_before: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EnumOptionRequest = Schema.Schema.Type<typeof EnumOptionRequestSchema>

export const ErrorSchema = Schema.Struct({
  help: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information directing developers to resources on how to address and fix the problem, if available.',
      jsonSchemaExamples: [
        "For more information on API status codes and how to handle them, read the docs on errors: https://asana.github.io/developer-docs/#errors'",
      ],
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message providing more detail about the error that occurred, if available.',
      jsonSchemaExamples: ['project: Missing input'],
      readOnly: true,
    }),
  ),
  phrase: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana’s logs.',
      jsonSchemaExamples: ['6 sad squid snuggle softly'],
      readOnly: true,
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
}).annotate({
  description:
    'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const EventResponseSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
      jsonSchemaExamples: ['changed'],
      readOnly: true,
    }),
  ),
  change: Schema.optionalKey(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
          jsonSchemaExamples: ['changed'],
          readOnly: true,
        }),
      ),
      added_value: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            "*Conditional.* This property is only present when the **field's** `action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
          jsonSchemaExamples: [{ gid: '12345', resource_type: 'user' }],
        }),
      ),
      field: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the field that has changed in the resource.',
          jsonSchemaExamples: ['assignee'],
          readOnly: true,
        }),
      ),
      new_value: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            "*Conditional.* This property is only present when the **field's** `action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
          jsonSchemaExamples: [{ gid: '12345', resource_type: 'user' }],
        }),
      ),
      removed_value: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            "*Conditional.* This property is only present when the **field's** `action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/input-output-options)) when using the [Events](/docs/asana-events) endpoint.",
          jsonSchemaExamples: [{ gid: '12345', resource_type: 'user' }],
        }),
      ),
    }).annotate({
      description:
        'Information about the type of change that has occurred. This field is only present when the value of the property `action`, describing the action taken on the **resource**, is `changed`.',
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the event occurred.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    (() => {
      const M0 = AsanaNamedResourceSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'For added/removed events, the parent object that resource was added to or removed from. The parent will be `null` for other event types.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  resource: Schema.optionalKey(
    (() => {
      const M0 = AsanaNamedResourceSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The resource which has triggered the event by being modified in some way.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(
    (() => {
      const M0 = UserCompactSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who triggered the event.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event’s user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
})

export type EventResponse = Schema.Schema.Type<typeof EventResponseSchema>

export const GoalAddSubgoalRequestSchema = Schema.Struct({
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  subgoal: Schema.String.annotate({
    description: 'The goal gid to add as subgoal to a parent goal',
    jsonSchemaExamples: ['1331'],
  }),
})

export type GoalAddSubgoalRequest = Schema.Schema.Type<typeof GoalAddSubgoalRequestSchema>

export const GoalAddSupportingRelationshipRequestSchema = Schema.Struct({
  contribution_weight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The weight that the supporting resource's progress will contribute to the supported goal's progress. This can only be 0 or 1.",
      jsonSchemaExamples: [1],
    }),
  ),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  supporting_resource: Schema.String.annotate({
    description:
      'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, or portfolio.',
    jsonSchemaExamples: ['12345'],
  }),
})

export type GoalAddSupportingRelationshipRequest = Schema.Schema.Type<
  typeof GoalAddSupportingRelationshipRequestSchema
>

export const GoalAddSupportingWorkRequestSchema = Schema.Struct({
  supporting_work: Schema.String.annotate({
    description: 'The project/portfolio gid to add as supporting work for a goal',
    jsonSchemaExamples: ['1331'],
  }),
})

export type GoalAddSupportingWorkRequest = Schema.Schema.Type<
  typeof GoalAddSupportingWorkRequestSchema
>

export const GoalBaseSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    due_on: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    html_notes: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The notes of the goal with formatting as HTML.',
        jsonSchemaExamples: ['<body>Start building brand awareness.</body>'],
      }),
    ),
    is_workspace_level: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization. Whether the goal belongs to the `workspace` (and is listed as part of the workspace’s goals) or not. If it isn’t a workspace-level goal, it is a team-level goal, and is associated with the goal’s team.',
        jsonSchemaExamples: [true],
      }),
    ),
    liked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the goal is liked by the authorized user, false if not.',
        jsonSchemaExamples: [false],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the goal.',
        jsonSchemaExamples: ['Grow web traffic by 30%'],
      }),
    ),
    notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Free-form textual information associated with the goal (i.e. its description).',
        jsonSchemaExamples: ['Start building brand awareness.'],
      }),
    ),
    start_on: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
        jsonSchemaExamples: ['2019-09-14'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
        jsonSchemaExamples: ['green'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalBase = Schema.Schema.Type<typeof GoalBaseSchema>

export const GoalCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the goal.',
        jsonSchemaExamples: ['Grow web traffic by 30%'],
      }),
    ),
    owner: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({}))
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalCompact = Schema.Schema.Type<typeof GoalCompactSchema>

export const GoalMembershipCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    is_commenter: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Describes if the user is comment only in goal.',
        jsonSchemaExamples: [false],
      }),
    ),
    is_editor: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Describes if the user is editor in goal.',
        jsonSchemaExamples: [false],
      }),
    ),
    member: Schema.optionalKey(UserCompactSchema),
  }).annotate({ description: "This object represents a user's connection to a goal." })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalMembershipCompact = Schema.Schema.Type<typeof GoalMembershipCompactSchema>

export const GoalMembershipBaseSchema = GoalMembershipCompactSchema

export type GoalMembershipBase = Schema.Schema.Type<typeof GoalMembershipBaseSchema>

export const GoalMembershipResponseSchema = GoalMembershipCompactSchema

export type GoalMembershipResponse = Schema.Schema.Type<typeof GoalMembershipResponseSchema>

export const GoalMetricBaseSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    currency_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
        jsonSchemaExamples: ['EUR'],
      }),
    ),
    current_display_value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'This string is the current value of a goal metric of type string.',
        jsonSchemaExamples: ['8.12'],
        readOnly: true,
      }),
    ),
    current_number_value: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'This number is the current value of a goal metric of type number.',
        jsonSchemaExamples: [8.12],
      }),
    ),
    initial_number_value: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'This number is the start value of a goal metric of type number.',
        jsonSchemaExamples: [5.2],
      }),
    ),
    precision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          '*Conditional*. Only relevant for goal metrics of type ‘Number’. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
        jsonSchemaExamples: [2],
      }),
    ),
    progress_source: Schema.optionalKey(
      Schema.Literals([
        'manual',
        'subgoal_progress',
        'project_task_completion',
        'project_milestone_completion',
        'external',
      ]).annotate({
        description:
          "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals or projects, or managed by an integration with an external data source, such as Salesforce.",
        jsonSchemaExamples: ['manual'],
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.Literal('number').annotate({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        jsonSchemaExamples: ['number'],
        readOnly: true,
      }),
    ),
    target_number_value: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
        jsonSchemaExamples: [10.2],
      }),
    ),
    unit: Schema.optionalKey(
      Schema.Literals(['none', 'currency', 'percentage']).annotate({
        description: 'A supported unit of measure for the goal metric, or none.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalMetricBase = Schema.Schema.Type<typeof GoalMetricBaseSchema>

export const GoalMetricCurrentValueRequestSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    current_number_value: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          '*Conditional*. This number is the current value of a goal metric of type number.',
        jsonSchemaExamples: [8.12],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalMetricCurrentValueRequest = Schema.Schema.Type<
  typeof GoalMetricCurrentValueRequestSchema
>

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = Schema.Schema.Type<typeof GoalMetricRequestSchema>

export const GoalRelationshipCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    contribution_weight: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The weight that the supporting resource's progress contributes to the supported goal's progress. This can only be 0 or 1.",
        jsonSchemaExamples: [1],
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.Literals(['subgoal', 'supporting_work']).annotate({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        jsonSchemaExamples: ['subgoal'],
        readOnly: true,
      }),
    ),
    supporting_resource: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            'The supporting resource that supports the goal. This can be either a project, portfolio, or goal.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  }).annotate({
    description:
      'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, or a portfolio.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalRelationshipCompact = Schema.Schema.Type<typeof GoalRelationshipCompactSchema>

export const GoalRelationshipBaseSchema = (() => {
  const M0 = GoalRelationshipCompactSchema
  const M1 = Schema.Struct({
    supported_goal: Schema.optionalKey(
      (() => {
        const M0 = GoalCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The goal that the supporting resource supports.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalRelationshipBase = Schema.Schema.Type<typeof GoalRelationshipBaseSchema>

export const GoalRelationshipRequestSchema = (() => {
  const M0 = GoalRelationshipBaseSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalRelationshipRequest = Schema.Schema.Type<typeof GoalRelationshipRequestSchema>

export const GoalRelationshipResponseSchema = (() => {
  const M0 = GoalRelationshipBaseSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalRelationshipResponse = Schema.Schema.Type<typeof GoalRelationshipResponseSchema>

export const GoalRemoveSubgoalRequestSchema = Schema.Struct({
  subgoal: Schema.String.annotate({
    description: 'The goal gid to remove as subgoal from the parent goal',
    jsonSchemaExamples: ['1331'],
  }),
})

export type GoalRemoveSubgoalRequest = Schema.Schema.Type<typeof GoalRemoveSubgoalRequestSchema>

export const GoalRemoveSupportingRelationshipRequestSchema = Schema.Struct({
  supporting_resource: Schema.String.annotate({
    description:
      'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, or portfolio.',
    jsonSchemaExamples: ['12345'],
  }),
})

export type GoalRemoveSupportingRelationshipRequest = Schema.Schema.Type<
  typeof GoalRemoveSupportingRelationshipRequestSchema
>

export const GoalRequestSchema = (() => {
  const M0 = GoalBaseSchema
  const M1 = Schema.Struct({
    followers: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'The `gid` of a user.' })).annotate({
        jsonSchemaExamples: [['12345']],
      }),
    ),
    owner: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The `gid` of a user.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    team: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    time_period: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The `gid` of a time period.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `gid` of a workspace.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalRequest = Schema.Schema.Type<typeof GoalRequestSchema>

export const StatusUpdateCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    resource_subtype: Schema.optionalKey(
      Schema.Literals([
        'project_status_update',
        'portfolio_status_update',
        'goal_status_update',
      ]).annotate({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
        jsonSchemaExamples: ['project_status_update'],
        readOnly: true,
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title of the status update.',
        jsonSchemaExamples: ['Status Update - Jun 15'],
      }),
    ),
  }).annotate({
    description:
      "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the project.",
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type StatusUpdateCompact = Schema.Schema.Type<typeof StatusUpdateCompactSchema>

export const LikeSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the object, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(UserCompactSchema),
}).annotate({ description: "An object to represent a user's like." })

export type Like = Schema.Schema.Type<typeof LikeSchema>

export const TeamCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the team.',
        jsonSchemaExamples: ['Marketing'],
      }),
    ),
  }).annotate({
    description:
      'A *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TeamCompact = Schema.Schema.Type<typeof TeamCompactSchema>

export const TimePeriodCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    display_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A string representing the cadence code and the fiscal year.',
        jsonSchemaExamples: ['Q1 FY22'],
      }),
    ),
    end_on: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The localized end date of the time period in `YYYY-MM-DD` format.',
        jsonSchemaExamples: ['2019-09-14'],
      }),
    ),
    period: Schema.optionalKey(
      Schema.Literals(['FY', 'H1', 'H2', 'Q1', 'Q2', 'Q3', 'Q4']).annotate({
        description:
          'The cadence and index of the time period. The value is one of: `FY`, `H1`, `H2`, `Q1`, `Q2`, `Q3`, or `Q4`.',
        jsonSchemaExamples: ['Q1'],
      }),
    ),
    start_on: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The localized start date of the time period in `YYYY-MM-DD` format.',
        jsonSchemaExamples: ['2019-09-13'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TimePeriodCompact = Schema.Schema.Type<typeof TimePeriodCompactSchema>

export const WorkspaceCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the workspace.',
        jsonSchemaExamples: ['My Company Workspace'],
      }),
    ),
  }).annotate({
    description:
      'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type WorkspaceCompact = Schema.Schema.Type<typeof WorkspaceCompactSchema>

export const GoalResponseSchema = (() => {
  const M0 = GoalBaseSchema
  const M1 = Schema.Struct({
    current_status_update: Schema.optionalKey(
      Schema.NullOr(StatusUpdateCompactSchema).annotate({
        description: 'The latest `status_update` posted to this goal.',
      }),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: 'Array of users who are members of this goal.',
      }),
    ),
    likes: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description: 'Array of likes for users who have liked this goal.',
        readOnly: true,
      }),
    ),
    metric: Schema.optionalKey(
      (() => {
        const M0 = GoalMetricBaseSchema
        const M1 = Schema.NullOr(
          Schema.Struct({
            can_manage: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  '*Conditional*. Only relevant for `progress_source` of type `external`. This boolean indicates whether the requester has the ability to update the current value of this metric. This returns `true` if the external metric was created by the requester, `false` otherwise.',
                jsonSchemaExamples: [true],
                readOnly: true,
              }),
            ),
          }),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    num_likes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of users who have liked this goal.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    owner: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({}))
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    team: Schema.optionalKey(
      (() => {
        const M0 = TeamCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({}))
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
      }),
    ),
    time_period: Schema.optionalKey(
      (() => {
        const M0 = TimePeriodCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({}))
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({})
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GoalResponse = Schema.Schema.Type<typeof GoalResponseSchema>

export const ProjectTemplateCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the project template.',
        jsonSchemaExamples: ['Packing list'],
      }),
    ),
  }).annotate({
    description:
      'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectTemplateCompact = Schema.Schema.Type<typeof ProjectTemplateCompactSchema>

export const JobCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    new_project: Schema.optionalKey(ProjectCompactSchema),
    new_project_template: Schema.optionalKey(ProjectTemplateCompactSchema),
    new_task: Schema.optionalKey(TaskCompactSchema),
    resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        jsonSchemaExamples: ['duplicate_task'],
        readOnly: true,
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['not_started', 'in_progress', 'succeeded', 'failed']).annotate({
        description:
          'The current status of this job. The value is one of: `not_started`, `in_progress`, `succeeded`, or `failed`.',
        jsonSchemaExamples: ['in_progress'],
        readOnly: true,
      }),
    ),
  }).annotate({
    description: 'A *job* is an object representing a process that handles asynchronous work.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type JobCompact = Schema.Schema.Type<typeof JobCompactSchema>

export const JobBaseSchema = JobCompactSchema

export type JobBase = Schema.Schema.Type<typeof JobBaseSchema>

export const JobResponseSchema = JobCompactSchema

export type JobResponse = Schema.Schema.Type<typeof JobResponseSchema>

export const ModifyDependenciesRequestSchema = Schema.Struct({
  dependencies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of task gids that a task depends on.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ dependencies: ['133713', '184253'] }] })

export type ModifyDependenciesRequest = Schema.Schema.Type<typeof ModifyDependenciesRequestSchema>

export const ModifyDependentsRequestSchema = Schema.Struct({
  dependents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of task gids that are dependents of the given task.',
    }),
  ),
}).annotate({
  description: 'A set of dependent tasks.',
  jsonSchemaExamples: [{ dependents: ['133713', '184253'] }],
})

export type ModifyDependentsRequest = Schema.Schema.Type<typeof ModifyDependentsRequestSchema>

export const OrganizationExportCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    download_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'Download this URL to retreive the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
        jsonSchemaExamples: [
          'https://asana-export.s3.amazonaws.com/export-4632784536274-20170127-43246.json.gz?AWSAccessKeyId=xxxxxxxx',
        ],
        readOnly: true,
      }),
    ),
    organization: Schema.optionalKey(WorkspaceCompactSchema),
    state: Schema.optionalKey(
      Schema.Literals(['pending', 'started', 'finished', 'error']).annotate({
        description: 'The current state of the export.',
        jsonSchemaExamples: ['started'],
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrganizationExportCompact = Schema.Schema.Type<typeof OrganizationExportCompactSchema>

export const OrganizationExportBaseSchema = OrganizationExportCompactSchema

export type OrganizationExportBase = Schema.Schema.Type<typeof OrganizationExportBaseSchema>

export const OrganizationExportRequestSchema = Schema.Struct({
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier for the workspace or organization.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
}).annotate({
  description:
    'An *organization_export* request starts a job to export the complete data of the given Organization.',
})

export type OrganizationExportRequest = Schema.Schema.Type<typeof OrganizationExportRequestSchema>

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export type OrganizationExportResponse = Schema.Schema.Type<typeof OrganizationExportResponseSchema>

export const PortfolioAddItemRequestSchema = Schema.Struct({
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  item: Schema.String.annotate({
    description: 'The item to add to the portfolio.',
    jsonSchemaExamples: ['1331'],
  }),
})

export type PortfolioAddItemRequest = Schema.Schema.Type<typeof PortfolioAddItemRequestSchema>

export const PortfolioCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the portfolio.',
        jsonSchemaExamples: ['Bug Portfolio'],
      }),
    ),
  }).annotate({
    description:
      'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/docs/asana-project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 500 items and, like projects, a max of 20 custom fields.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PortfolioCompact = Schema.Schema.Type<typeof PortfolioCompactSchema>

export const PortfolioBaseSchema = (() => {
  const M0 = PortfolioCompactSchema
  const M1 = Schema.Struct({
    color: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'Color of the portfolio.', jsonSchemaExamples: ['light-green'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PortfolioBase = Schema.Schema.Type<typeof PortfolioBaseSchema>

export const PortfolioMembershipCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    portfolio: Schema.optionalKey(
      PortfolioCompactSchema.annotate({
        description: '[Opt In](/docs/input-output-options). The portfolio the user is a member of.',
      }),
    ),
    user: Schema.optionalKey(UserCompactSchema),
  }).annotate({ description: 'This object determines if a user is a member of a portfolio.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PortfolioMembershipCompact = Schema.Schema.Type<typeof PortfolioMembershipCompactSchema>

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = Schema.Schema.Type<typeof PortfolioMembershipBaseSchema>

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = Schema.Schema.Type<
  typeof PortfolioMembershipResponseSchema
>

export const PortfolioRemoveItemRequestSchema = Schema.Struct({
  item: Schema.String.annotate({
    description: 'The item to remove from the portfolio.',
    jsonSchemaExamples: ['1331'],
  }),
})

export type PortfolioRemoveItemRequest = Schema.Schema.Type<typeof PortfolioRemoveItemRequestSchema>

export const PortfolioRequestSchema = (() => {
  const M0 = PortfolioBaseSchema
  const M1 = Schema.Struct({
    members: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Gid of an object.' })).annotate({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        jsonSchemaExamples: [['52164', '15363']],
        readOnly: true,
      }),
    ),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the portfolio is public to its workspace members.',
        jsonSchemaExamples: [false],
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gid of an object.', jsonSchemaExamples: ['167589'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PortfolioRequest = Schema.Schema.Type<typeof PortfolioRequestSchema>

export const PortfolioResponseSchema = (() => {
  const M0 = PortfolioBaseSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    current_status_update: Schema.optionalKey(
      Schema.NullOr(StatusUpdateCompactSchema).annotate({
        description: 'The latest `status_update` posted to this portfolio.',
      }),
    ),
    custom_field_settings: Schema.optionalKey(
      Schema.Array(CustomFieldSettingResponseSchema).annotate({
        description: 'Array of custom field settings applied to the portfolio.',
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldCompactSchema).annotate({ description: 'Array of Custom Fields.' }),
    ),
    due_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The localized day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    members: Schema.optionalKey(Schema.Array(UserCompactSchema).annotate({ readOnly: true })),
    owner: Schema.optionalKey(UserCompactSchema),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      }),
    ),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the portfolio is public to its workspace members.',
        jsonSchemaExamples: [false],
      }),
    ),
    start_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which work for this portfolio begins, or null if the portfolio has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
        jsonSchemaExamples: ['2019-09-14'],
      }),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Create-only*. The workspace or organization that the portfolio belongs to.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PortfolioResponse = Schema.Schema.Type<typeof PortfolioResponseSchema>

export const PreviewSchema = Schema.Struct({
  fallback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Some fallback text to display if unable to display the full preview.',
      jsonSchemaExamples: [
        'Greg: Great! I like this idea.\\n\\nhttps//a_company.slack.com/archives/ABCDEFG/12345678',
      ],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text to display in the footer.',
      jsonSchemaExamples: ['Mar 17, 2019 1:25 PM'],
    }),
  ),
  header: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text to display in the header.',
      jsonSchemaExamples: ['Asana for Slack'],
    }),
  ),
  header_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Where the header will link to.',
      jsonSchemaExamples: ['https://asana.comn/apps/slack'],
    }),
  ),
  html_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HTML formatted text for the body of the preview.',
      jsonSchemaExamples: ['<body>Great! I like this idea.</body>'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text for the body of the preview.',
      jsonSchemaExamples: ['Great! I like this idea.'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text to display as the title.',
      jsonSchemaExamples: ['Greg'],
    }),
  ),
  title_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Where to title will link to.',
      jsonSchemaExamples: ['https://asana.slack.com/archives/ABCDEFG/12345678'],
    }),
  ),
}).annotate({
  description:
    'A collection of rich text that will be displayed as a preview to another app.\n\nThis is read-only except for a small group of whitelisted apps.',
  readOnly: true,
})

export type Preview = Schema.Schema.Type<typeof PreviewSchema>

export const ProjectStatusCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title of the project status update.',
        jsonSchemaExamples: ['Status Update - Jun 15'],
      }),
    ),
  }).annotate({
    description:
      '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectStatusCompact = Schema.Schema.Type<typeof ProjectStatusCompactSchema>

export const ProjectStatusBaseSchema = (() => {
  const M0 = ProjectStatusCompactSchema
  const M1 = Schema.Struct({
    color: Schema.Literals(['green', 'yellow', 'red', 'blue']).annotate({
      description: 'The color associated with the status update.',
    }),
    html_text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
        jsonSchemaExamples: [
          '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        ],
      }),
    ),
    text: Schema.String.annotate({
      description: 'The text content of the status update.',
      jsonSchemaExamples: ['The project is moving forward according to plan...'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectStatusBase = Schema.Schema.Type<typeof ProjectStatusBaseSchema>

export const ProjectStatusResponseSchema = (() => {
  const M0 = ProjectStatusBaseSchema
  const M1 = Schema.Struct({
    author: Schema.optionalKey(UserCompactSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the project status.*',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectStatusResponse = Schema.Schema.Type<typeof ProjectStatusResponseSchema>

export const ProjectBaseSchema = (() => {
  const M0 = ProjectCompactSchema
  const M1 = Schema.Struct({
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if the project is archived, false if not. Archived projects do not show in the UI by default and may be treated differently for queries.',
        jsonSchemaExamples: [false],
      }),
    ),
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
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
      ).annotate({ description: 'Color of the project.', jsonSchemaExamples: ['light-green'] }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    current_status: Schema.optionalKey(
      Schema.NullOr(ProjectStatusResponseSchema).annotate({
        description:
          '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
      }),
    ),
    current_status_update: Schema.optionalKey(
      Schema.NullOr(StatusUpdateCompactSchema).annotate({
        description: 'The latest `status_update` posted to this project.',
      }),
    ),
    custom_field_settings: Schema.optionalKey(
      Schema.Array(CustomFieldSettingResponseSchema).annotate({
        description: 'Array of Custom Field Settings (in compact form).',
        readOnly: true,
      }),
    ),
    default_view: Schema.optionalKey(
      Schema.Literals(['list', 'board', 'calendar', 'timeline']).annotate({
        description: 'The default view (list, board, calendar, or timeline) of a project.',
        jsonSchemaExamples: ['calendar'],
      }),
    ),
    due_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: '*Deprecated: new integrations should prefer the `due_on` field.*',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    due_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which this project is due. This takes a date with format YYYY-MM-DD.',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    html_notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/input-output-options). The notes of the project with formatting as HTML.',
        jsonSchemaExamples: ['<body>These are things we need to purchase.</body>'],
      }),
    ),
    is_template: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '[Opt In](/docs/input-output-options). *Deprecated - please use a project template endpoint instead (more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432)).* Determines if the project is a template.',
        jsonSchemaExamples: [false],
      }),
    ),
    members: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: 'Array of users who are members of this project.',
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time at which this project was last modified.\n*Note: This does not currently reflect any changes in associations such as tasks or comments that may have been added or removed from the project.*',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Free-form textual information associated with the project (ie., its description).',
        jsonSchemaExamples: ['These are things we need to purchase.'],
      }),
    ),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the project is public to its team.',
        jsonSchemaExamples: [false],
      }),
    ),
    start_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which work for this project begins, or null if the project has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
        jsonSchemaExamples: ['2019-09-14'],
      }),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectBase = Schema.Schema.Type<typeof ProjectBaseSchema>

export const ProjectBriefCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({}).annotate({
    description:
      'A *Project Brief* allows you to explain the what and why of the project to your team.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectBriefCompact = Schema.Schema.Type<typeof ProjectBriefCompactSchema>

export const ProjectBriefBaseSchema = (() => {
  const M0 = ProjectBriefCompactSchema
  const M1 = Schema.Struct({
    html_text: Schema.optionalKey(
      Schema.String.annotate({
        description: 'HTML formatted text for the project brief.',
        jsonSchemaExamples: ['<body>This is a <strong>project brief</strong>.</body>'],
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title of the project brief.',
        jsonSchemaExamples: ['Stuff to buy — Project Brief'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectBriefBase = Schema.Schema.Type<typeof ProjectBriefBaseSchema>

export const ProjectBriefRequestSchema = (() => {
  const M0 = ProjectBriefBaseSchema
  const M1 = Schema.Struct({
    text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The plain text of the project brief. When writing to a project brief, you can specify either `html_text` (preferred) or `text`, but not both.',
        jsonSchemaExamples: ['This is a project brief.'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectBriefRequest = Schema.Schema.Type<typeof ProjectBriefRequestSchema>

export const ProjectBriefResponseSchema = (() => {
  const M0 = ProjectBriefBaseSchema
  const M1 = Schema.Struct({
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/11111111/22222222'],
        readOnly: true,
      }),
    ),
    project: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The project with which this project brief is associated.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({
        description: '[Opt In](/docs/input-output-options). The plain text of the project brief.',
        jsonSchemaExamples: ['This is a project brief.'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectBriefResponse = Schema.Schema.Type<typeof ProjectBriefResponseSchema>

export const ProjectDuplicateRequestSchema = Schema.Struct({
  include: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The elements that will be duplicated to the new project. Tasks are always included.',
      jsonSchemaExamples: [['members', 'task_notes']],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the new project.',
    jsonSchemaExamples: ['New Project Name'],
  }),
  schedule_dates: Schema.optionalKey(
    Schema.Struct({
      due_on: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
          jsonSchemaExamples: ['2019-05-21'],
        }),
      ),
      should_skip_weekends: Schema.Boolean.annotate({
        description: 'Determines if the auto-shifted dates should skip weekends.',
        jsonSchemaExamples: [true],
      }),
      start_on: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
          jsonSchemaExamples: ['2019-05-21'],
        }),
      ),
    }).annotate({
      description:
        'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires either `start_on` or `due_on`, but not both.',
    }),
  ),
  team: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sets the team of the new project. If team is not defined, the new project will be in the same team as the the original project.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})

export type ProjectDuplicateRequest = Schema.Schema.Type<typeof ProjectDuplicateRequestSchema>

export const ProjectMembershipCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({ user: Schema.optionalKey(UserCompactSchema) }).annotate({
    description:
      'With the introduction of “comment-only” projects in Asana, a user’s membership in a project comes with associated permissions. These permissions (whether a user has full access to the project or comment-only access) are accessible through the project memberships endpoints described here.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectMembershipCompact = Schema.Schema.Type<typeof ProjectMembershipCompactSchema>

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = Schema.Schema.Type<typeof ProjectMembershipBaseSchema>

export const ProjectMembershipResponseSchema = (() => {
  const M0 = ProjectMembershipCompactSchema
  const M1 = Schema.Struct({
    project: Schema.optionalKey(
      ProjectCompactSchema.annotate({
        description: '[Opt In](/docs/input-output-options). The project the user is a member of.',
      }),
    ),
    write_access: Schema.optionalKey(
      Schema.Literals(['full_write', 'comment_only']).annotate({
        description: 'Whether the user has full access to the project or has comment-only access.',
        jsonSchemaExamples: ['full_write'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectMembershipResponse = Schema.Schema.Type<typeof ProjectMembershipResponseSchema>

export const ProjectRequestSchema = (() => {
  const M0 = ProjectBaseSchema
  const M1 = Schema.Struct({
    custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: '"{custom_field_gid}" => Value (Can be text, number, etc.)',
        }),
      ).annotate({
        description:
          'An object where each key is a Custom Field GID and each value is an enum GID, string, number, or object.',
        jsonSchemaExamples: [{ '4578152156': 'Not Started', '5678904321': 'On Hold' }],
      }),
    ),
    followers: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        jsonSchemaExamples: ['12345,23456'],
      }),
    ),
    owner: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The current owner of the project, may be null.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    team: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The team that this project is shared with.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectRequest = Schema.Schema.Type<typeof ProjectRequestSchema>

export const ProjectResponseSchema = (() => {
  const M0 = ProjectBaseSchema
  const M1 = Schema.Struct({
    completed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the project is currently marked complete, false if not.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The time at which this project was completed, or null if the project is not completed.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    completed_by: Schema.optionalKey(
      Schema.NullOr(UserCompactSchema).annotate({
        description:
          'The user that marked this project complete, or null if the project is not completed.',
        readOnly: true,
      }),
    ),
    created_from_template: Schema.optionalKey(
      (() => {
        const M0 = ProjectTemplateCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            '[Opt In](/docs/input-output-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldCompactSchema).annotate({
        description: 'Array of Custom Fields.',
        readOnly: true,
      }),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description:
          'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        readOnly: true,
      }),
    ),
    icon: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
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
      ).annotate({ description: 'The icon for a project.', jsonSchemaExamples: ['chat_bubbles'] }),
    ),
    owner: Schema.optionalKey(
      Schema.NullOr(UserCompactSchema).annotate({
        description: 'The current owner of the project, may be null.',
      }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      }),
    ),
    project_brief: Schema.optionalKey(
      (() => {
        const M0 = ProjectBriefCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            '[Opt In](/docs/input-output-options). The project brief associated with this project.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    team: Schema.optionalKey(
      (() => {
        const M0 = TeamCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The team that this project is shared with.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectResponse = Schema.Schema.Type<typeof ProjectResponseSchema>

export const ProjectSaveAsTemplateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the new project template.',
    jsonSchemaExamples: ['New Project Template'],
  }),
  public: Schema.Boolean.annotate({
    description: 'Sets the project template to public to its team.',
    jsonSchemaExamples: [true],
  }),
  team: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sets the team of the new project template. If the project exists in an organization, specify team and not workspace.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  workspace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sets the workspace of the new project template. Only specify workspace if the project exists in a workspace.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})

export type ProjectSaveAsTemplateRequest = Schema.Schema.Type<
  typeof ProjectSaveAsTemplateRequestSchema
>

export const ProjectSectionInsertRequestSchema = Schema.Struct({
  after_section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Insert the given section immediately after the section specified by this parameter.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
  before_section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Insert the given section immediately before the section specified by this parameter.',
      jsonSchemaExamples: ['86420'],
    }),
  ),
  project: Schema.String.annotate({
    description: 'The project in which to reorder the given section.',
    jsonSchemaExamples: ['123456'],
  }),
  section: Schema.String.annotate({
    description: 'The section to reorder.',
    jsonSchemaExamples: ['321654'],
  }),
})

export type ProjectSectionInsertRequest = Schema.Schema.Type<
  typeof ProjectSectionInsertRequestSchema
>

export const ProjectStatusRequestSchema = ProjectStatusBaseSchema

export type ProjectStatusRequest = Schema.Schema.Type<typeof ProjectStatusRequestSchema>

export const ProjectTemplateBaseSchema = (() => {
  const M0 = ProjectTemplateCompactSchema
  const M1 = Schema.Struct({
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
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
      ).annotate({
        description: 'Color of the project template.',
        jsonSchemaExamples: ['light-green'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Free-form textual information associated with the project template',
        jsonSchemaExamples: ['These are things we need to pack for a trip.'],
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the project template with formatting as HTML.',
        jsonSchemaExamples: ['<body>These are things we need to pack for a trip.</body>'],
      }),
    ),
    owner: Schema.optionalKey(
      Schema.NullOr(UserCompactSchema).annotate({
        description: 'The current owner of the project template, may be null.',
      }),
    ),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the project template is public to its team.',
        jsonSchemaExamples: [false],
      }),
    ),
    requested_dates: Schema.optionalKey(
      Schema.Array(DateVariableCompactSchema).annotate({
        description:
          'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
        readOnly: true,
      }),
    ),
    team: Schema.optionalKey(TeamCompactSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProjectTemplateBase = Schema.Schema.Type<typeof ProjectTemplateBaseSchema>

export const ProjectTemplateInstantiateProjectRequestSchema = Schema.Struct({
  is_strict: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the new project.',
    jsonSchemaExamples: ['New Project Name'],
  }),
  public: Schema.Boolean.annotate({
    description: 'Sets the project to public to its team.',
    jsonSchemaExamples: [true],
  }),
  requested_dates: Schema.optionalKey(
    Schema.Array(DateVariableRequestSchema).annotate({
      description: 'Array of mappings of date variables to calendar dates.',
    }),
  ),
  team: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Conditional*. Sets the team of the new project. If the project template exists in an _organization_, you must specify a value for `team` and not `workspace`.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  workspace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Conditional*. Sets the workspace of the new project. If the project template exists in a _workspace_, you must specify a value for `workspace` and not `team`.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})

export type ProjectTemplateInstantiateProjectRequest = Schema.Schema.Type<
  typeof ProjectTemplateInstantiateProjectRequestSchema
>

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = Schema.Schema.Type<typeof ProjectTemplateResponseSchema>

export const RemoveCustomFieldSettingRequestSchema = Schema.Struct({
  custom_field: Schema.String.annotate({
    description: 'The custom field to remove from this portfolio.',
    jsonSchemaExamples: ['14916'],
  }),
})

export type RemoveCustomFieldSettingRequest = Schema.Schema.Type<
  typeof RemoveCustomFieldSettingRequestSchema
>

export const RemoveFollowersRequestSchema = Schema.Struct({
  followers: Schema.String.annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: ['521621,621373'],
  }),
})

export type RemoveFollowersRequest = Schema.Schema.Type<typeof RemoveFollowersRequestSchema>

export const RemoveMembersRequestSchema = Schema.Struct({
  members: Schema.String.annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: ['521621,621373'],
  }),
})

export type RemoveMembersRequest = Schema.Schema.Type<typeof RemoveMembersRequestSchema>

export const SectionCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the section (i.e. the text displayed as the section header).',
        jsonSchemaExamples: ['Next Actions'],
      }),
    ),
  }).annotate({
    description:
      'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SectionCompact = Schema.Schema.Type<typeof SectionCompactSchema>

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = Schema.Schema.Type<typeof SectionBaseSchema>

export const SectionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    insert_after: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
        jsonSchemaExamples: ['987654'],
      }),
    ),
    insert_before: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
        jsonSchemaExamples: ['86420'],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The text to be displayed as the section name. This cannot be an empty string.',
      jsonSchemaExamples: ['Next Actions'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['project'].every((key) => key in input)))

export type SectionRequest = Schema.Schema.Type<typeof SectionRequestSchema>

export const SectionResponseSchema = (() => {
  const M0 = SectionCompactSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    project: Schema.optionalKey(ProjectCompactSchema),
    projects: Schema.optionalKey(
      Schema.Array(ProjectCompactSchema).annotate({
        description: '*Deprecated - please use project instead*',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SectionResponse = Schema.Schema.Type<typeof SectionResponseSchema>

export const SectionTaskInsertRequestSchema = Schema.Struct({
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
      jsonSchemaExamples: ['86420'],
    }),
  ),
  task: Schema.String.annotate({
    description: 'The task to add to this section.',
    jsonSchemaExamples: ['123456'],
  }),
})

export type SectionTaskInsertRequest = Schema.Schema.Type<typeof SectionTaskInsertRequestSchema>

export const StatusUpdateBaseSchema = (() => {
  const M0 = StatusUpdateCompactSchema
  const M1 = Schema.Struct({
    html_text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/input-output-options). The text content of the status update with formatting as HTML.',
        jsonSchemaExamples: [
          '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        ],
      }),
    ),
    status_type: Schema.Literals([
      'on_track',
      'at_risk',
      'off_track',
      'on_hold',
      'complete',
      'achieved',
      'partial',
      'missed',
      'dropped',
    ]).annotate({
      description:
        'The type associated with the status update. This represents the current state of the object this object is on.',
    }),
    text: Schema.String.annotate({
      description: 'The text content of the status update.',
      jsonSchemaExamples: ['The project is moving forward according to plan...'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type StatusUpdateBase = Schema.Schema.Type<typeof StatusUpdateBaseSchema>

export const StatusUpdateRequestSchema = (() => {
  const M0 = StatusUpdateBaseSchema
  const M1 = Schema.Struct({
    parent: Schema.String.annotate({
      description:
        'The id of parent to send this status update to. This can be a project, goal or portfolio.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type StatusUpdateRequest = Schema.Schema.Type<typeof StatusUpdateRequestSchema>

export const StatusUpdateResponseSchema = (() => {
  const M0 = StatusUpdateBaseSchema
  const M1 = Schema.Struct({
    author: Schema.optionalKey(UserCompactSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    hearted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Deprecated - please use liked instead* True if the status is hearted by the authorized user, false if not.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    hearts: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description:
          '*Deprecated - please use likes instead* Array of likes for users who have hearted this status.',
        readOnly: true,
      }),
    ),
    liked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the status is liked by the authorized user, false if not.',
        jsonSchemaExamples: [true],
      }),
    ),
    likes: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description: 'Array of likes for users who have liked this status.',
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the status.*',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    num_hearts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          '*Deprecated - please use likes instead* The number of users who have hearted this status.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    num_likes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of users who have liked this status.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    parent: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            'The parent of the status update. This can be a project, goal or portfolio, and indicates that this status was sent on that object.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type StatusUpdateResponse = Schema.Schema.Type<typeof StatusUpdateResponseSchema>

export const StoryBaseSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    html_text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/input-output-options). HTML formatted text for a comment. This will not include the name of the creator.',
        jsonSchemaExamples: ['<body>This is a comment.</body>'],
      }),
    ),
    is_pinned: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '*Conditional*. Whether the story should be pinned on the resource.',
        jsonSchemaExamples: [false],
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        jsonSchemaExamples: ['comment_added'],
        readOnly: true,
      }),
    ),
    sticker_name: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description: 'The name of the sticker in this story. `null` if there is no sticker.',
        jsonSchemaExamples: ['dancing_unicorn'],
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The plain text of the comment to add. Cannot be used with html_text.',
        jsonSchemaExamples: ['This is a comment.'],
      }),
    ),
  }).annotate({
    description: 'A story represents an activity associated with an object in the Asana system.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type StoryBase = Schema.Schema.Type<typeof StoryBaseSchema>

export const StoryCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
        jsonSchemaExamples: ['comment_added'],
        readOnly: true,
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '*Create-only*. Human-readable text for the story or comment.\nThis will not include the name of the creator.\n*Note: This is not guaranteed to be stable for a given type of story. For example, text for a reassignment may not always say “assigned to …” as the text for a story can both be edited and change based on the language settings of the user making the request.*\nUse the `resource_subtype` property to discover the action that created the story.',
        jsonSchemaExamples: ['marked today'],
      }),
    ),
  }).annotate({
    description: 'A story represents an activity associated with an object in the Asana system.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type StoryCompact = Schema.Schema.Type<typeof StoryCompactSchema>

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = Schema.Schema.Type<typeof StoryRequestSchema>

export const StoryResponseDatesSchema = Schema.Struct({
  due_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
      jsonSchemaExamples: ['2019-09-15T02:06:58.158Z'],
    }),
  ),
  due_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
      jsonSchemaExamples: ['2019-09-15'],
    }),
  ),
  start_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
      jsonSchemaExamples: ['2019-09-14'],
    }),
  ),
}).annotate({ description: '*Conditional*', readOnly: true })

export type StoryResponseDates = Schema.Schema.Type<typeof StoryResponseDatesSchema>

export const TagCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        jsonSchemaExamples: ['Stuff to buy'],
      }),
    ),
  }).annotate({
    description:
      'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TagCompact = Schema.Schema.Type<typeof TagCompactSchema>

export const StoryResponseSchema = (() => {
  const M0 = StoryBaseSchema
  const M1 = Schema.Struct({
    assignee: Schema.optionalKey(
      UserCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    custom_field: Schema.optionalKey(
      CustomFieldCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    dependency: Schema.optionalKey(
      TaskCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    duplicate_of: Schema.optionalKey(
      TaskCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    duplicated_from: Schema.optionalKey(
      TaskCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    follower: Schema.optionalKey(
      UserCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    hearted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Deprecated - please use likes instead*\n*Conditional*. True if the story is hearted by the authorized user, false if not.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    hearts: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description:
          '*Deprecated - please use likes instead*\n\n*Conditional*. Array of likes for users who have hearted this story.',
        readOnly: true,
      }),
    ),
    is_editable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '*Conditional*. Whether the text of the story can be edited after creation.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    is_edited: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '*Conditional*. Whether the text of the story has been edited after creation.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    liked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Conditional*. True if the story is liked by the authorized user, false if not.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    likes: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description: '*Conditional*. Array of likes for users who have liked this story.',
        readOnly: true,
      }),
    ),
    new_approval_status: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*. The new value of approval status.',
        jsonSchemaExamples: ['approved'],
        readOnly: true,
      }),
    ),
    new_date_value: Schema.optionalKey(
      (() => {
        const M0 = StoryResponseDatesSchema
        const M1 = Schema.Unknown.annotate({
          description: '*Conditional* The new value of a date custom field story.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ readOnly: true }),
    ),
    new_dates: Schema.optionalKey(StoryResponseDatesSchema),
    new_enum_value: Schema.optionalKey(
      EnumOptionSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    new_multi_enum_values: Schema.optionalKey(
      Schema.Array(EnumOptionSchema).annotate({
        description: '*Conditional*. The new value of a multi-enum custom field story.',
        readOnly: true,
      }),
    ),
    new_name: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*',
        jsonSchemaExamples: ['This is the New Name'],
        readOnly: true,
      }),
    ),
    new_number_value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '*Conditional*',
        jsonSchemaExamples: [2],
        readOnly: true,
      }),
    ),
    new_people_value: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: '*Conditional*. The new value of a people custom field story.',
        readOnly: true,
      }),
    ),
    new_resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*',
        jsonSchemaExamples: ['milestone'],
        readOnly: true,
      }),
    ),
    new_section: Schema.optionalKey(
      SectionCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    new_text_value: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*',
        jsonSchemaExamples: ['This is the New Text'],
        readOnly: true,
      }),
    ),
    num_hearts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    num_likes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '*Conditional*. The number of users who have liked this story.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    old_approval_status: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*. The old value of approval status.',
        jsonSchemaExamples: ['pending'],
        readOnly: true,
      }),
    ),
    old_date_value: Schema.optionalKey(
      (() => {
        const M0 = StoryResponseDatesSchema
        const M1 = Schema.Unknown.annotate({
          description: '*Conditional*. The old value of a date custom field story.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ readOnly: true }),
    ),
    old_dates: Schema.optionalKey(StoryResponseDatesSchema),
    old_enum_value: Schema.optionalKey(
      EnumOptionSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    old_multi_enum_values: Schema.optionalKey(
      Schema.Array(EnumOptionSchema).annotate({
        description: '*Conditional*. The old value of a multi-enum custom field story.',
        readOnly: true,
      }),
    ),
    old_name: Schema.optionalKey(
      Schema.String.annotate({
        description: "*Conditional*'",
        jsonSchemaExamples: ['This was the Old Name'],
      }),
    ),
    old_number_value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '*Conditional*',
        jsonSchemaExamples: [1],
        readOnly: true,
      }),
    ),
    old_people_value: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: '*Conditional*. The old value of a people custom field story.',
        readOnly: true,
      }),
    ),
    old_resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*',
        jsonSchemaExamples: ['default_task'],
        readOnly: true,
      }),
    ),
    old_section: Schema.optionalKey(
      SectionCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    old_text_value: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*',
        jsonSchemaExamples: ['This was the Old Text'],
        readOnly: true,
      }),
    ),
    previews: Schema.optionalKey(
      Schema.Array(PreviewSchema).annotate({
        description:
          '*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
        readOnly: true,
      }),
    ),
    project: Schema.optionalKey(
      ProjectCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    source: Schema.optionalKey(
      Schema.Literals(['web', 'email', 'mobile', 'api', 'unknown']).annotate({
        description: 'The component of the Asana product the user used to trigger the story.',
        jsonSchemaExamples: ['web'],
        readOnly: true,
      }),
    ),
    story: Schema.optionalKey(
      StoryCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    tag: Schema.optionalKey(
      TagCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    target: Schema.optionalKey(
      (() => {
        const M0 = TaskCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The object this story is associated with. Currently may only be a task.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    task: Schema.optionalKey(
      TaskCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['comment', 'system']).annotate({
        jsonSchemaExamples: ['comment'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type StoryResponse = Schema.Schema.Type<typeof StoryResponseSchema>

export const TagBaseSchema = (() => {
  const M0 = TagCompactSchema
  const M1 = Schema.Struct({
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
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
      ).annotate({ description: 'Color of the tag.', jsonSchemaExamples: ['light-green'] }),
    ),
    notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Free-form textual information associated with the tag (i.e. its description).',
        jsonSchemaExamples: ['Mittens really likes the stuff from Humboldt.'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TagBase = Schema.Schema.Type<typeof TagBaseSchema>

export const TagRequestSchema = (() => {
  const M0 = TagBaseSchema
  const M1 = Schema.Struct({
    followers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        jsonSchemaExamples: [['12345', '42563']],
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gid of an object.', jsonSchemaExamples: ['12345'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TagRequest = Schema.Schema.Type<typeof TagRequestSchema>

export const TagResponseSchema = (() => {
  const M0 = TagBaseSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: 'Array of users following this tag.',
        readOnly: true,
      }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      }),
    ),
    workspace: Schema.optionalKey(WorkspaceCompactSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TagResponse = Schema.Schema.Type<typeof TagResponseSchema>

export const TaskAddFollowersRequestSchema = Schema.Struct({
  followers: Schema.Array(Schema.String).annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: [['13579', '321654']],
  }),
})

export type TaskAddFollowersRequest = Schema.Schema.Type<typeof TaskAddFollowersRequestSchema>

export const TaskAddProjectRequestSchema = Schema.Struct({
  insert_after: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A task in the project to insert the task after, or `null` to insert at the beginning of the list.',
      jsonSchemaExamples: ['124816'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A task in the project to insert the task before, or `null` to insert at the end of the list.',
      jsonSchemaExamples: ['432134'],
    }),
  ),
  project: Schema.String.annotate({
    description: 'The project to add the task to.',
    jsonSchemaExamples: ['13579'],
  }),
  section: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A section in the project to insert the task into. The task will be inserted at the bottom of the section.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
})

export type TaskAddProjectRequest = Schema.Schema.Type<typeof TaskAddProjectRequestSchema>

export const TaskAddTagRequestSchema = Schema.Struct({
  tag: Schema.String.annotate({
    description: 'The tag to add to the task.',
    jsonSchemaExamples: ['13579'],
  }),
})

export type TaskAddTagRequest = Schema.Schema.Type<typeof TaskAddTagRequestSchema>

export const TaskBaseSchema = (() => {
  const M0 = TaskCompactSchema
  const M1 = Schema.Struct({
    actual_time_minutes: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'This value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
        jsonSchemaExamples: [200],
        readOnly: true,
      }),
    ),
    approval_status: Schema.optionalKey(
      Schema.Literals(['pending', 'approved', 'rejected', 'changes_requested']).annotate({
        description:
          '*Conditional* Reflects the approval status of this task. This field is kept in sync with `completed`, meaning `pending` translates to false while `approved`, `rejected`, and `changes_requested` translate to true. If you set completed to true, this field will be set to `approved`.',
        jsonSchemaExamples: ['pending'],
      }),
    ),
    assignee_status: Schema.optionalKey(
      Schema.Literals(['today', 'upcoming', 'later', 'new', 'inbox']).annotate({
        description:
          '*Deprecated* Scheduling status of this task for the user it is assigned to. This field can only be set if the assignee is non-null. Setting this field to "inbox" or "upcoming" inserts it at the top of the section, while the other options will insert at the bottom.',
        jsonSchemaExamples: ['upcoming'],
      }),
    ),
    completed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the task is currently marked complete, false if not.',
        jsonSchemaExamples: [false],
      }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The time at which this task was completed, or null if the task is incomplete.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    completed_by: Schema.optionalKey(UserCompactSchema.annotate({ readOnly: true })),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    dependencies: Schema.optionalKey(
      Schema.Array(AsanaResourceSchema).annotate({
        description:
          '[Opt In](/docs/input-output-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
        readOnly: true,
      }),
    ),
    dependents: Schema.optionalKey(
      Schema.Array(AsanaResourceSchema).annotate({
        description:
          '[Opt In](/docs/input-output-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
        readOnly: true,
      }),
    ),
    due_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
        jsonSchemaExamples: ['2019-09-15T02:06:58.147Z'],
      }),
    ),
    due_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The localized date on which this task is due, or null if the task has no due date. This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`.',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    external: Schema.optionalKey(
      Schema.Struct({
        data: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['A blob of information.'] }),
        ),
        gid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1234'] })),
      }).annotate({
        description:
          '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In] (/docs/input-output-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
        jsonSchemaExamples: [{ data: 'A blob of information', gid: 'my_gid' }],
      }),
    ),
    hearted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Deprecated - please use liked instead* True if the task is hearted by the authorized user, false if not.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    hearts: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description:
          '*Deprecated - please use likes instead* Array of likes for users who have hearted this task.',
        readOnly: true,
      }),
    ),
    html_notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/input-output-options). The notes of the text with formatting as HTML.',
        jsonSchemaExamples: ['<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>'],
      }),
    ),
    is_rendered_as_separator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '[Opt In](/docs/input-output-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/docs/asana-sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    liked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the task is liked by the authorized user, false if not.',
        jsonSchemaExamples: [true],
      }),
    ),
    likes: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description: 'Array of likes for users who have liked this task.',
        readOnly: true,
      }),
    ),
    memberships: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          project: Schema.optionalKey(ProjectCompactSchema),
          section: Schema.optionalKey(SectionCompactSchema),
        }),
      ).annotate({
        description:
          '*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time at which this task was last modified.\n\n*Note: This does not currently reflect any changes in\nassociations such as projects or comments that may have been\nadded or removed from the task.*',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the task. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        jsonSchemaExamples: ['Buy catnip'],
      }),
    ),
    notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Free-form textual information associated with the task (i.e. its description).',
        jsonSchemaExamples: ['Mittens really likes the stuff from Humboldt.'],
      }),
    ),
    num_hearts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          '*Deprecated - please use likes instead* The number of users who have hearted this task.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    num_likes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of users who have liked this task.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    num_subtasks: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '[Opt In](/docs/input-output-options). The number of subtasks on this task.\n',
        jsonSchemaExamples: [3],
        readOnly: true,
      }),
    ),
    start_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'Date and time on which work begins for the task, or null if the task has no start time. This takes an ISO 8601 date string in UTC and should not be used together with `start_on`.\n*Note: `due_at` must be present in the request when setting or unsetting the `start_at` parameter.*',
        jsonSchemaExamples: ['2019-09-14T02:06:58.147Z'],
      }),
    ),
    start_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which work begins for the task , or null if the task has no start date. This takes a date with `YYYY-MM-DD` format and should not be used together with `start_at`.\n*Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter.*',
        jsonSchemaExamples: ['2019-09-14'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TaskBase = Schema.Schema.Type<typeof TaskBaseSchema>

export const TaskCountResponseSchema = Schema.Struct({
  num_completed_milestones: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of completed milestones in a project.',
      jsonSchemaExamples: [3],
    }),
  ),
  num_completed_tasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of completed tasks in a project.',
      jsonSchemaExamples: [150],
    }),
  ),
  num_incomplete_milestones: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of incomplete milestones in a project.',
      jsonSchemaExamples: [7],
    }),
  ),
  num_incomplete_tasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of incomplete tasks in a project.',
      jsonSchemaExamples: [50],
    }),
  ),
  num_milestones: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of milestones in a project.',
      jsonSchemaExamples: [10],
    }),
  ),
  num_tasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of tasks in a project.',
      jsonSchemaExamples: [200],
    }),
  ),
}).annotate({ description: 'A response object returned from the task count endpoint.' })

export type TaskCountResponse = Schema.Schema.Type<typeof TaskCountResponseSchema>

export const TaskDuplicateRequestSchema = Schema.Struct({
  include: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'The fields that will be duplicated to the new task.',
      jsonSchemaExamples: [['notes', 'assignee']],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the new task.',
      jsonSchemaExamples: ['New Task Name'],
    }),
  ),
})

export type TaskDuplicateRequest = Schema.Schema.Type<typeof TaskDuplicateRequestSchema>

export const TaskRemoveFollowersRequestSchema = Schema.Struct({
  followers: Schema.Array(Schema.String).annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: [['13579', '321654']],
  }),
})

export type TaskRemoveFollowersRequest = Schema.Schema.Type<typeof TaskRemoveFollowersRequestSchema>

export const TaskRemoveProjectRequestSchema = Schema.Struct({
  project: Schema.String.annotate({
    description: 'The project to remove the task from.',
    jsonSchemaExamples: ['13579'],
  }),
})

export type TaskRemoveProjectRequest = Schema.Schema.Type<typeof TaskRemoveProjectRequestSchema>

export const TaskRemoveTagRequestSchema = Schema.Struct({
  tag: Schema.String.annotate({
    description: 'The tag to remove from the task.',
    jsonSchemaExamples: ['13579'],
  }),
})

export type TaskRemoveTagRequest = Schema.Schema.Type<typeof TaskRemoveTagRequestSchema>

export const TaskRequestSchema = (() => {
  const M0 = TaskBaseSchema
  const M1 = Schema.Struct({
    assignee: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gid of a user.',
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
    assignee_section: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: '"{custom_field_gid}" => Value (Can be text, number, etc.)',
        }),
      ).annotate({
        description:
          'An object where each key is a Custom Field GID and each value is an enum GID, string, number, object, or array.',
        jsonSchemaExamples: [{ '4578152156': 'Not Started', '5678904321': 'On Hold' }],
      }),
    ),
    followers: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Gid of a user.' })).annotate({
        description:
          '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
    parent: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gid of a task.',
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Gid of a project.' })).annotate({
        description:
          '*Create-Only* Array of project gids. In order to change projects on an existing task use `addProject` and `removeProject`.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Gid of a tag.' })).annotate({
        description:
          '*Create-Only* Array of tag gids. In order to change tags on an existing task use `addTag` and `removeTag`.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Gid of a workspace.',
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TaskRequest = Schema.Schema.Type<typeof TaskRequestSchema>

export const TaskResponseSchema = (() => {
  const M0 = TaskBaseSchema
  const M1 = Schema.Struct({
    assignee: Schema.optionalKey(Schema.NullOr(UserCompactSchema)),
    assignee_section: Schema.optionalKey(
      Schema.NullOr(
        (() => {
          const M0 = SectionCompactSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My Tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My Tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My Tasks" list.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldResponseSchema).annotate({
        description:
          'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field-gid` endpoint.',
        readOnly: true,
      }),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: 'Array of users following this task.',
        readOnly: true,
      }),
    ),
    parent: Schema.optionalKey(
      (() => {
        const M0 = TaskCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'The parent of this task, or `null` if this is not a subtask. This property cannot be modified using a PUT request but you can change it with the `setParent` endpoint. You can create subtasks by using the subtasks endpoint.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(ProjectCompactSchema).annotate({
        description:
          '*Create-only.* Array of projects this task is associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
        readOnly: true,
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(TagCompactSchema).annotate({
        description:
          'Array of tags associated with this task. In order to change tags on an existing task use `addTag` and `removeTag`.',
        jsonSchemaExamples: [[{ gid: '59746', name: 'Grade A' }]],
        readOnly: true,
      }),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Create-only*. The workspace this task is associated with. Once created, task cannot be moved to a different workspace. This attribute can only be specified at creation time.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TaskResponse = Schema.Schema.Type<typeof TaskResponseSchema>

export const TaskSetParentRequestSchema = Schema.Struct({
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A subtask of the parent to insert the task after, or `null` to insert at the beginning of the list.',
      jsonSchemaExamples: ['null'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A subtask of the parent to insert the task before, or `null` to insert at the end of the list.',
      jsonSchemaExamples: ['124816'],
    }),
  ),
  parent: Schema.String.annotate({
    description: 'The new parent of the task, or `null` for no parent.',
    jsonSchemaExamples: ['987654'],
  }),
})

export type TaskSetParentRequest = Schema.Schema.Type<typeof TaskSetParentRequestSchema>

export const TeamAddUserRequestSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
}).annotate({
  description:
    'A user identification object for specification with the addUser/removeUser endpoints.',
})

export type TeamAddUserRequest = Schema.Schema.Type<typeof TeamAddUserRequestSchema>

export const TeamBaseSchema = TeamCompactSchema

export type TeamBase = Schema.Schema.Type<typeof TeamBaseSchema>

export const TeamMembershipCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    is_guest: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Describes if the user is a guest in the team.',
        jsonSchemaExamples: [false],
      }),
    ),
    team: Schema.optionalKey(TeamCompactSchema),
    user: Schema.optionalKey(UserCompactSchema),
  }).annotate({ description: "This object represents a user's connection to a team." })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TeamMembershipCompact = Schema.Schema.Type<typeof TeamMembershipCompactSchema>

export const TeamMembershipBaseSchema = TeamMembershipCompactSchema

export type TeamMembershipBase = Schema.Schema.Type<typeof TeamMembershipBaseSchema>

export const TeamMembershipResponseSchema = TeamMembershipCompactSchema

export type TeamMembershipResponse = Schema.Schema.Type<typeof TeamMembershipResponseSchema>

export const TeamRemoveUserRequestSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
}).annotate({
  description:
    'A user identification object for specification with the addUser/removeUser endpoints.',
})

export type TeamRemoveUserRequest = Schema.Schema.Type<typeof TeamRemoveUserRequestSchema>

export const TeamRequestSchema = (() => {
  const M0 = TeamCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the team.\n',
        jsonSchemaExamples: ['All developers should be members of this team.'],
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the team with formatting as HTML.\n',
        jsonSchemaExamples: [
          '<body><em>All</em> developers should be members of this team.</body>',
        ],
      }),
    ),
    organization: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The organization/workspace the team belongs to. This must be the same organization you are in and cannot be changed once set.\n',
        jsonSchemaExamples: ['123456789'],
      }),
    ),
    visibility: Schema.optionalKey(
      Schema.Literals(['secret', 'request_to_join', 'public']).annotate({
        description: 'The visibility of the team to users in the same organization\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TeamRequest = Schema.Schema.Type<typeof TeamRequestSchema>

export const TeamResponseSchema = (() => {
  const M0 = TeamCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: '[Opt In](/docs/input-output-options). The description of the team.\n',
        jsonSchemaExamples: ['All developers should be members of this team.'],
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/input-output-options). The description of the team with formatting as HTML.\n',
        jsonSchemaExamples: [
          '<body><em>All</em> developers should be members of this team.</body>',
        ],
      }),
    ),
    organization: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The organization/workspace the team belongs to.\n',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      }),
    ),
    visibility: Schema.optionalKey(
      Schema.Literals(['secret', 'request_to_join', 'public']).annotate({
        description: 'The visibility of the team to users in the same organization\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TeamResponse = Schema.Schema.Type<typeof TeamResponseSchema>

export const TimePeriodBaseSchema = (() => {
  const M0 = TimePeriodCompactSchema
  const M1 = Schema.Struct({ parent: Schema.optionalKey(TimePeriodCompactSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TimePeriodBase = Schema.Schema.Type<typeof TimePeriodBaseSchema>

export const TimePeriodResponseSchema = (() => {
  const M0 = TimePeriodBaseSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TimePeriodResponse = Schema.Schema.Type<typeof TimePeriodResponseSchema>

export const UserBaseSchema = UserCompactSchema

export type UserBase = Schema.Schema.Type<typeof UserBaseSchema>

export const UserBaseResponseSchema = (() => {
  const M0 = UserCompactSchema
  const M1 = Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: "The user's email address.",
        jsonSchemaExamples: ['gsanchez@example.com'],
        readOnly: true,
      }),
    ),
    photo: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          image_1024x1024: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          image_128x128: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          image_21x21: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          image_27x27: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          image_36x36: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          image_60x60: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ).annotate({
        description:
          'A map of the user’s profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).',
        jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UserBaseResponse = Schema.Schema.Type<typeof UserBaseResponseSchema>

export const UserRequestSchema = UserCompactSchema

export type UserRequest = Schema.Schema.Type<typeof UserRequestSchema>

export const UserResponseSchema = (() => {
  const M0 = UserBaseResponseSchema
  const M1 = Schema.Struct({
    workspaces: Schema.optionalKey(
      Schema.Array(WorkspaceCompactSchema).annotate({
        description:
          'Workspaces and organizations this user may access.\nNote\\: The API will only return workspaces and organizations that also contain the authenticated user.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const UserTaskListCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the user task list.',
        jsonSchemaExamples: ['My Tasks in My Workspace'],
      }),
    ),
    owner: Schema.optionalKey(
      UserCompactSchema.annotate({
        description:
          'The owner of the user task list, i.e. the person whose My Tasks is represented by this resource.',
        readOnly: true,
      }),
    ),
    workspace: Schema.optionalKey(
      WorkspaceCompactSchema.annotate({
        description: 'The workspace in which the user task list is located.',
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My Tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UserTaskListCompact = Schema.Schema.Type<typeof UserTaskListCompactSchema>

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = Schema.Schema.Type<typeof UserTaskListBaseSchema>

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = Schema.Schema.Type<typeof UserTaskListRequestSchema>

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = Schema.Schema.Type<typeof UserTaskListResponseSchema>

export const WebhookCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, the webhook will send events - if false it is considered inactive and will not generate events.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    resource: Schema.optionalKey(AsanaNamedResourceSchema),
    target: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL to receive the HTTP POST.',
        jsonSchemaExamples: ['https://example.com/receive-webhook/7654'],
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [Event](/docs/tocS_Event) schema.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type WebhookCompact = Schema.Schema.Type<typeof WebhookCompactSchema>

export const WebhookFilterSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [Event](/docs/tocS_Event) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
      jsonSchemaExamples: ['changed'],
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`',
      jsonSchemaExamples: [['due_at', 'due_on', 'dependencies']],
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
      jsonSchemaExamples: ['milestone'],
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
      jsonSchemaExamples: ['task'],
    }),
  ),
}).annotate({
  description:
    'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [Event](/docs/tocS_Event)',
})

export type WebhookFilter = Schema.Schema.Type<typeof WebhookFilterSchema>

export const WebhookRequestSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = WebhookFilterSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A set of filters to specify a whitelist for what types of events will be delivered.',
        })
        const M2 = Schema.Struct({})
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({
      description:
        'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    }),
  ),
  resource: Schema.String.annotate({
    description:
      'A resource ID to subscribe to. Many Asana resources are valid to create webhooks on, but higher-level resources require filters.',
    jsonSchemaExamples: ['12345'],
  }),
  target: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The URL to receive the HTTP POST. The full URL will be used to deliver events from this webhook (including parameters) which allows encoding of application-specific state when the webhook is created.',
    jsonSchemaExamples: [
      'https://example.com/receive-webhook/7654?app_specific_param=app_specific_value',
    ],
  }),
})

export type WebhookRequest = Schema.Schema.Type<typeof WebhookRequestSchema>

export const WebhookResponseSchema = (() => {
  const M0 = WebhookCompactSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    filters: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = WebhookFilterSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'A set of filters to specify a whitelist for what types of events will be delivered.',
          })
          const M2 = Schema.Struct({})
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ).annotate({
        description:
          'Whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
      }),
    ),
    last_failure_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp when the webhook last received an error when sending an event to the target.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    last_failure_content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The contents of the last error response sent to the webhook when attempting to deliver events to the target.',
        jsonSchemaExamples: ['500 Server Error\\n\\nCould not complete the request'],
        readOnly: true,
      }),
    ),
    last_success_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp when the webhook last successfully sent an event to the target.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type WebhookResponse = Schema.Schema.Type<typeof WebhookResponseSchema>

export const WebhookUpdateRequestSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = WebhookFilterSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A set of filters to specify a whitelist for what types of events will be delivered.',
        })
        const M2 = Schema.Struct({})
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({
      description:
        'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    }),
  ),
})

export type WebhookUpdateRequest = Schema.Schema.Type<typeof WebhookUpdateRequestSchema>

export const WorkspaceAddUserRequestSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
}).annotate({
  description:
    'A user identification object for specification with the addUser/removeUser endpoints.',
})

export type WorkspaceAddUserRequest = Schema.Schema.Type<typeof WorkspaceAddUserRequestSchema>

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export type WorkspaceBase = Schema.Schema.Type<typeof WorkspaceBaseSchema>

export const WorkspaceMembershipCompactSchema = (() => {
  const M0 = AsanaResourceSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(UserCompactSchema),
    workspace: Schema.optionalKey(WorkspaceCompactSchema),
  }).annotate({ description: 'This object determines if a user is a member of a workspace.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type WorkspaceMembershipCompact = Schema.Schema.Type<typeof WorkspaceMembershipCompactSchema>

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = Schema.Schema.Type<typeof WorkspaceMembershipBaseSchema>

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = Schema.Schema.Type<typeof WorkspaceMembershipRequestSchema>

export const WorkspaceMembershipResponseSchema = (() => {
  const M0 = WorkspaceMembershipCompactSchema
  const M1 = Schema.Struct({
    is_active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Reflects if this user still a member of the workspace.',
        readOnly: true,
      }),
    ),
    is_admin: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Reflects if this user is an admin of the workspace.',
        readOnly: true,
      }),
    ),
    is_guest: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Reflects if this user is a guest of the workspace.',
        readOnly: true,
      }),
    ),
    user_task_list: Schema.optionalKey(
      UserTaskListCompactSchema.annotate({
        description: 'The user\'s "My Tasks" in the workspace.',
        readOnly: true,
      }),
    ),
    vacation_dates: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          end_on: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
              jsonSchemaExamples: ['2022-11-07'],
            }),
          ),
          start_on: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
              jsonSchemaExamples: ['2022-11-05'],
            }),
          ),
        }),
      ).annotate({
        description:
          'Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type WorkspaceMembershipResponse = Schema.Schema.Type<
  typeof WorkspaceMembershipResponseSchema
>

export const WorkspaceRemoveUserRequestSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
}).annotate({
  description:
    'A user identification object for specification with the addUser/removeUser endpoints.',
})

export type WorkspaceRemoveUserRequest = Schema.Schema.Type<typeof WorkspaceRemoveUserRequestSchema>

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export type WorkspaceRequest = Schema.Schema.Type<typeof WorkspaceRequestSchema>

export const WorkspaceResponseSchema = (() => {
  const M0 = WorkspaceCompactSchema
  const M1 = Schema.Struct({
    email_domains: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate(
        {
          description: 'The email domains that are associated with this workspace.',
          jsonSchemaExamples: [['asana.com']],
        },
      ),
    ),
    is_organization: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the workspace is an *organization*.',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type WorkspaceResponse = Schema.Schema.Type<typeof WorkspaceResponseSchema>

export const ArchivedQueryParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const AttachmentPathGidParamsSchema = Schema.String
export const AuditLogActorGidParamsSchema = Schema.String
export const AuditLogActorTypeParamsSchema = Schema.Literals([
  'user',
  'asana',
  'asana_support',
  'anonymous',
  'external_administrator',
])
export const AuditLogEndAtParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const AuditLogEventTypeParamsSchema = Schema.String
export const AuditLogResourceGidParamsSchema = Schema.String
export const AuditLogStartAtParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CompletedSinceParamsSchema = Schema.String
export const CustomFieldPathGidParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const GoalPathGidParamsSchema = Schema.String
export const GoalRelationshipPathGidParamsSchema = Schema.String
export const JobPathGidParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const MemberParamsSchema = Schema.String
export const MessagePathGidParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.String
export const OrganizationExportPathGidParamsSchema = Schema.String
export const ParentParamsSchema = Schema.String
export const PortfolioMembershipPathGidParamsSchema = Schema.String
export const PortfolioPathGidParamsSchema = Schema.String
export const PortfolioQueryParamParamsSchema = Schema.String
export const PrettyParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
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
)
export const ProjectBriefPathGidParamsSchema = Schema.String
export const ProjectMembershipPathGidParamsSchema = Schema.String
export const ProjectPathGidParamsSchema = Schema.String
export const ProjectStatusPathGidParamsSchema = Schema.String
export const ProjectTemplatePathGidParamsSchema = Schema.String
export const SectionPathGidParamsSchema = Schema.String
export const StatusPathGidParamsSchema = Schema.String
export const StoryPathGidParamsSchema = Schema.String
export const TagPathGidParamsSchema = Schema.String
export const TaskPathGidParamsSchema = Schema.String
export const TeamMembershipPathGidParamsSchema = Schema.String
export const TeamPathGidParamsSchema = Schema.String
export const TeamQueryParamParamsSchema = Schema.String
export const TimePeriodPathGidParamsSchema = Schema.String
export const UserPathGidParamsSchema = Schema.String
export const UserQueryParamParamsSchema = Schema.String
export const UserTaskListPathGidParamsSchema = Schema.String
export const WebhookPathGidParamsSchema = Schema.String
export const WorkspaceMembershipPathGidParamsSchema = Schema.String
export const WorkspacePathGidParamsSchema = Schema.String
export const WorkspaceQueryParamParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      parent: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(AttachmentCompactSchema)) }),
  ),
})

export const postAttachmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      connect_to_app: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
          }),
      ),
      file: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'Required for `asana` attachments.\n' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name of the external resource being attached. Required for attachments of type `external`.\n',
        }),
      ),
      parent: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Required identifier of the parent task, project, or project_brief, as a string.\n',
        }),
      ),
      resource_subtype: Schema.optionalKey(
        Schema.Literals([
          'asana',
          'dropbox',
          'gdrive',
          'onedrive',
          'box',
          'vimeo',
          'external',
        ]).annotate({
          description:
            'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
          jsonSchemaExamples: ['external'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The URL of the external resource being attached. Required for attachments of type `external`.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AttachmentResponseSchema) }),
  ),
})

export const getAttachmentsAttachmentGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ attachment_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AttachmentResponseSchema) }),
  ),
})

export const deleteAttachmentsAttachmentGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ attachment_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BatchRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(BatchResponseSchema)) }),
  ),
})

export const postCustomFieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CustomFieldRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
  ),
})

export const getCustomFieldsCustomFieldGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
  ),
})

export const putCustomFieldsCustomFieldGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CustomFieldRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
  ),
})

export const deleteCustomFieldsCustomFieldGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postCustomFieldsCustomFieldGidEnumOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EnumOptionRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) }),
  ),
})

export const postCustomFieldsCustomFieldGidEnumOptionsInsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ custom_field_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EnumOptionInsertRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) }),
  ),
})

export const putEnumOptionsEnumOptionGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enum_option_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EnumOptionRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) }),
  ),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource: Schema.String,
      sync: Schema.optionalKey(Schema.String),
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(EventResponseSchema)),
      has_more: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether there are more events to pull.',
          jsonSchemaExamples: [true],
        }),
      ),
      sync: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A sync token to be used with the next call to the /events endpoint.',
          jsonSchemaExamples: ['de4774f6915eae04714ca93bb2f5ee81'],
        }),
      ),
    }).annotate({
      description:
        'The full record for all events that have occurred since the sync token was created.',
    }),
  ),
})

export const getGoalRelationshipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      supported_goal: Schema.String,
      resource_subtype: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(GoalRelationshipCompactSchema)) }),
  ),
})

export const getGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_relationship_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalRelationshipResponseSchema) }),
  ),
})

export const putGoalRelationshipsGoalRelationshipGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_relationship_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalRelationshipRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalRelationshipResponseSchema) }),
  ),
})

export const getGoalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      portfolio: Schema.optionalKey(Schema.String),
      project: Schema.optionalKey(Schema.String),
      is_workspace_level: Schema.optionalKey(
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
      team: Schema.optionalKey(Schema.String),
      workspace: Schema.optionalKey(Schema.String),
      time_periods: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(GoalCompactSchema)) }),
  ),
})

export const postGoalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GoalRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalResponseSchema) }),
  ),
})

export const getGoalsGoalGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalResponseSchema) }),
  ),
})

export const putGoalsGoalGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GoalRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalResponseSchema) }),
  ),
})

export const deleteGoalsGoalGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postGoalsGoalGidAddFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskAddFollowersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalResponseSchema) }),
  ),
})

export const postGoalsGoalGidAddSupportingRelationshipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalAddSupportingRelationshipRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalRelationshipResponseSchema) }),
  ),
})

export const getGoalsGoalGidParentGoalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(GoalCompactSchema)) }),
  ),
})

export const postGoalsGoalGidRemoveFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskAddFollowersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalResponseSchema) }),
  ),
})

export const postGoalsGoalGidRemoveSupportingRelationshipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalRemoveSupportingRelationshipRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postGoalsGoalGidSetMetricHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalMetricBaseSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalResponseSchema) }),
  ),
})

export const postGoalsGoalGidSetMetricCurrentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ goal_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalMetricCurrentValueRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GoalResponseSchema) }),
  ),
})

export const getJobsJobGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) }),
  ),
})

export const postOrganizationExportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(OrganizationExportRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(OrganizationExportCompactSchema) }),
  ),
})

export const getOrganizationExportsOrganizationExportGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organization_export_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(OrganizationExportCompactSchema) }),
  ),
})

export const getPortfolioMembershipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      portfolio: Schema.optionalKey(Schema.String),
      workspace: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PortfolioMembershipCompactSchema)) }),
  ),
})

export const getPortfolioMembershipsPortfolioMembershipGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_membership_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioMembershipCompactSchema) }),
  ),
})

export const getPortfoliosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      workspace: Schema.String,
      owner: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PortfolioCompactSchema)) }),
  ),
})

export const postPortfoliosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioResponseSchema) }),
  ),
})

export const getPortfoliosPortfolioGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioResponseSchema) }),
  ),
})

export const putPortfoliosPortfolioGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioResponseSchema) }),
  ),
})

export const deletePortfoliosPortfolioGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postPortfoliosPortfolioGidAddCustomFieldSettingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AddCustomFieldSettingRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CustomFieldSettingResponseSchema) }),
  ),
})

export const postPortfoliosPortfolioGidAddItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioAddItemRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postPortfoliosPortfolioGidAddMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AddMembersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioResponseSchema) }),
  ),
})

export const getPortfoliosPortfolioGidCustomFieldSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CustomFieldSettingResponseSchema)) }),
  ),
})

export const getPortfoliosPortfolioGidItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectCompactSchema)) }),
  ),
})

export const getPortfoliosPortfolioGidPortfolioMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(Schema.String),
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PortfolioMembershipCompactSchema)) }),
  ),
})

export const postPortfoliosPortfolioGidRemoveCustomFieldSettingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RemoveCustomFieldSettingRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postPortfoliosPortfolioGidRemoveItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioRemoveItemRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postPortfoliosPortfolioGidRemoveMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RemoveMembersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PortfolioResponseSchema) }),
  ),
})

export const getProjectBriefsProjectBriefGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_brief_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectBriefResponseSchema) }),
  ),
})

export const putProjectBriefsProjectBriefGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_brief_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectBriefRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectBriefResponseSchema) }),
  ),
})

export const deleteProjectBriefsProjectBriefGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_brief_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getProjectMembershipsProjectMembershipGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_membership_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectMembershipResponseSchema) }),
  ),
})

export const getProjectStatusesProjectStatusGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_status_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectStatusResponseSchema) }),
  ),
})

export const deleteProjectStatusesProjectStatusGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_status_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getProjectTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workspace: Schema.optionalKey(Schema.String),
      team: Schema.optionalKey(Schema.String),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectTemplateCompactSchema)) }),
  ),
})

export const getProjectTemplatesProjectTemplateGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_template_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectTemplateResponseSchema) }),
  ),
})

export const postProjectTemplatesProjectTemplateGidInstantiateProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_template_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectTemplateInstantiateProjectRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) }),
  ),
})

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      workspace: Schema.optionalKey(Schema.String),
      team: Schema.optionalKey(Schema.String),
      archived: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectCompactSchema)) }),
  ),
})

export const postProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const getProjectsProjectGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const putProjectsProjectGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const deleteProjectsProjectGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postProjectsProjectGidAddCustomFieldSettingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AddCustomFieldSettingRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CustomFieldSettingResponseSchema) }),
  ),
})

export const postProjectsProjectGidAddFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AddFollowersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const postProjectsProjectGidAddMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AddMembersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const getProjectsProjectGidCustomFieldSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CustomFieldSettingResponseSchema)) }),
  ),
})

export const postProjectsProjectGidDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectDuplicateRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) }),
  ),
})

export const postProjectsProjectGidProjectBriefsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectBriefRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectBriefResponseSchema) }),
  ),
})

export const getProjectsProjectGidProjectMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(Schema.String),
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectMembershipCompactSchema)) }),
  ),
})

export const getProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectStatusCompactSchema)) }),
  ),
})

export const postProjectsProjectGidProjectStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectStatusBaseSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectStatusResponseSchema) }),
  ),
})

export const postProjectsProjectGidRemoveCustomFieldSettingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RemoveCustomFieldSettingRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postProjectsProjectGidRemoveFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RemoveFollowersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const postProjectsProjectGidRemoveMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RemoveMembersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const postProjectsProjectGidSaveAsTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectSaveAsTemplateRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) }),
  ),
})

export const getProjectsProjectGidSectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(SectionCompactSchema)) }),
  ),
})

export const postProjectsProjectGidSectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SectionRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SectionResponseSchema) }),
  ),
})

export const postProjectsProjectGidSectionsInsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectSectionInsertRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getProjectsProjectGidTaskCountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskCountResponseSchema) }),
  ),
})

export const getProjectsProjectGidTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      completed_since: Schema.optionalKey(Schema.String),
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const getSectionsSectionGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ section_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SectionResponseSchema) }),
  ),
})

export const putSectionsSectionGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ section_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SectionRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SectionResponseSchema) }),
  ),
})

export const deleteSectionsSectionGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ section_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postSectionsSectionGidAddTaskHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ section_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SectionTaskInsertRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getSectionsSectionGidTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ section_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const getStatusUpdatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      parent: Schema.String,
      created_since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(StatusUpdateCompactSchema)) }),
  ),
})

export const postStatusUpdatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(StatusUpdateRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(StatusUpdateResponseSchema) }),
  ),
})

export const getStatusUpdatesStatusGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ status_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(StatusUpdateResponseSchema) }),
  ),
})

export const deleteStatusUpdatesStatusGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ status_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getStoriesStoryGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ story_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(StoryResponseSchema) }),
  ),
})

export const putStoriesStoryGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ story_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(StoryBaseSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(StoryResponseSchema) }),
  ),
})

export const deleteStoriesStoryGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ story_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      workspace: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TagCompactSchema)) }),
  ),
})

export const postTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TagResponseSchema) }),
  ),
})

export const getTagsTagGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TagResponseSchema) }),
  ),
})

export const putTagsTagGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TagResponseSchema) }),
  ),
})

export const deleteTagsTagGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getTagsTagGidTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const getTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      assignee: Schema.optionalKey(Schema.String),
      project: Schema.optionalKey(Schema.String),
      section: Schema.optionalKey(Schema.String),
      workspace: Schema.optionalKey(Schema.String),
      completed_since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2012-02-22T02:06:58.158Z'] }),
      ),
      modified_since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const postTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskResponseSchema) }),
  ),
})

export const getTasksTaskGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskResponseSchema) }),
  ),
})

export const putTasksTaskGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskResponseSchema) }),
  ),
})

export const deleteTasksTaskGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postTasksTaskGidAddDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ModifyDependenciesRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postTasksTaskGidAddDependentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ModifyDependentsRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postTasksTaskGidAddFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskAddFollowersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskResponseSchema) }),
  ),
})

export const postTasksTaskGidAddProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskAddProjectRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postTasksTaskGidAddTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskAddTagRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getTasksTaskGidDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const getTasksTaskGidDependentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const postTasksTaskGidDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskDuplicateRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) }),
  ),
})

export const getTasksTaskGidProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectCompactSchema)) }),
  ),
})

export const postTasksTaskGidRemoveDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ModifyDependenciesRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postTasksTaskGidRemoveDependentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ModifyDependentsRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postTasksTaskGidRemoveFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskRemoveFollowersRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskResponseSchema) }),
  ),
})

export const postTasksTaskGidRemoveProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskRemoveProjectRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postTasksTaskGidRemoveTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskRemoveTagRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const postTasksTaskGidSetParentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskSetParentRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskResponseSchema) }),
  ),
})

export const getTasksTaskGidStoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Unknown) })),
})

export const postTasksTaskGidStoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(StoryBaseSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(StoryResponseSchema) }),
  ),
})

export const getTasksTaskGidSubtasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const postTasksTaskGidSubtasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskResponseSchema) }),
  ),
})

export const getTasksTaskGidTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TagCompactSchema)) }),
  ),
})

export const getTeamMembershipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      team: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      workspace: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TeamMembershipCompactSchema)) }),
  ),
})

export const getTeamMembershipsTeamMembershipGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_membership_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TeamMembershipCompactSchema) }),
  ),
})

export const putTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TeamRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TeamResponseSchema) }),
  ),
})

export const postTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TeamRequestSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TeamResponseSchema) }),
  ),
})

export const getTeamsTeamGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TeamResponseSchema) }),
  ),
})

export const postTeamsTeamGidAddUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TeamAddUserRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TeamMembershipCompactSchema) }),
  ),
})

export const getTeamsTeamGidProjectTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectTemplateCompactSchema)) }),
  ),
})

export const getTeamsTeamGidProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      archived: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectCompactSchema)) }),
  ),
})

export const postTeamsTeamGidProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const postTeamsTeamGidRemoveUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TeamRemoveUserRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getTeamsTeamGidTeamMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TeamMembershipCompactSchema)) }),
  ),
})

export const getTeamsTeamGidUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(UserCompactSchema)) }),
  ),
})

export const getTimePeriodsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      start_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      workspace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TimePeriodCompactSchema)) }),
  ),
})

export const getTimePeriodsTimePeriodGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ time_period_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TimePeriodResponseSchema) }),
  ),
})

export const getUserTaskListsUserTaskListGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_task_list_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(UserTaskListCompactSchema) }),
  ),
})

export const getUserTaskListsUserTaskListGidTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_task_list_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      completed_since: Schema.optionalKey(Schema.String),
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(Schema.String),
      team: Schema.optionalKey(Schema.String),
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(UserCompactSchema)) }),
  ),
})

export const getUsersUserGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(UserResponseSchema) }),
  ),
})

export const getUsersUserGidFavoritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      resource_type: Schema.Literals([
        'portfolio',
        'project',
        'tag',
        'task',
        'user',
        'project_template',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('project'))),
      workspace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(AsanaNamedResourceSchema)) }),
  ),
})

export const getUsersUserGidTeamMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      workspace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TeamMembershipCompactSchema)) }),
  ),
})

export const getUsersUserGidTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      organization: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TeamCompactSchema)) }),
  ),
})

export const getUsersUserGidUserTaskListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workspace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(UserTaskListCompactSchema) }),
  ),
})

export const getUsersUserGidWorkspaceMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(WorkspaceMembershipCompactSchema)) }),
  ),
})

export const getWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      workspace: Schema.String,
      resource: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(WebhookResponseSchema)) }),
  ),
})

export const postWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WebhookRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WebhookResponseSchema) }),
  ),
})

export const getWebhooksWebhookGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WebhookResponseSchema) }),
  ),
})

export const putWebhooksWebhookGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WebhookUpdateRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WebhookResponseSchema) }),
  ),
})

export const deleteWebhooksWebhookGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getWorkspaceMembershipsWorkspaceMembershipGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_membership_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WorkspaceMembershipResponseSchema) }),
  ),
})

export const getWorkspacesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(WorkspaceCompactSchema)) }),
  ),
})

export const getWorkspacesWorkspaceGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WorkspaceResponseSchema) }),
  ),
})

export const putWorkspacesWorkspaceGidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WorkspaceCompactSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WorkspaceResponseSchema) }),
  ),
})

export const postWorkspacesWorkspaceGidAddUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WorkspaceAddUserRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(UserBaseResponseSchema) }),
  ),
})

export const getWorkspacesWorkspaceGidAuditLogEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      event_type: Schema.optionalKey(Schema.String),
      actor_type: Schema.optionalKey(
        Schema.Literals(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator']),
      ),
      actor_gid: Schema.optionalKey(Schema.String),
      resource_gid: Schema.optionalKey(Schema.String),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(AuditLogEventSchema)) }),
  ),
})

export const getWorkspacesWorkspaceGidCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CustomFieldResponseSchema)) }),
  ),
})

export const getWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
      archived: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectCompactSchema)) }),
  ),
})

export const postWorkspacesWorkspaceGidProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ProjectResponseSchema) }),
  ),
})

export const postWorkspacesWorkspaceGidRemoveUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(WorkspaceRemoveUserRequestSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
  ),
})

export const getWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TagCompactSchema)) }),
  ),
})

export const postWorkspacesWorkspaceGidTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagResponseSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TagResponseSchema) }),
  ),
})

export const getWorkspacesWorkspaceGidTasksSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      text: Schema.optionalKey(Schema.String),
      resource_subtype: Schema.Literals(['default_task', 'milestone']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('milestone')),
      ),
      'assignee.any': Schema.optionalKey(Schema.String),
      'assignee.not': Schema.optionalKey(Schema.String),
      'portfolios.any': Schema.optionalKey(Schema.String),
      'projects.any': Schema.optionalKey(Schema.String),
      'projects.not': Schema.optionalKey(Schema.String),
      'projects.all': Schema.optionalKey(Schema.String),
      'sections.any': Schema.optionalKey(Schema.String),
      'sections.not': Schema.optionalKey(Schema.String),
      'sections.all': Schema.optionalKey(Schema.String),
      'tags.any': Schema.optionalKey(Schema.String),
      'tags.not': Schema.optionalKey(Schema.String),
      'tags.all': Schema.optionalKey(Schema.String),
      'teams.any': Schema.optionalKey(Schema.String),
      'followers.not': Schema.optionalKey(Schema.String),
      'created_by.any': Schema.optionalKey(Schema.String),
      'created_by.not': Schema.optionalKey(Schema.String),
      'assigned_by.any': Schema.optionalKey(Schema.String),
      'assigned_by.not': Schema.optionalKey(Schema.String),
      'liked_by.not': Schema.optionalKey(Schema.String),
      'commented_on_by.not': Schema.optionalKey(Schema.String),
      'due_on.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'due_on.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      due_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      'due_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'due_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'start_on.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'start_on.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      start_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      'created_on.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'created_on.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      'created_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'created_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'completed_on.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'completed_on.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      completed_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      'completed_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'completed_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'modified_on.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'modified_on.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      modified_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      'modified_at.before': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'modified_at.after': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      is_blocking: Schema.optionalKey(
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
      is_blocked: Schema.optionalKey(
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
      has_attachment: Schema.optionalKey(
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
      completed: Schema.optionalKey(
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
      is_subtask: Schema.optionalKey(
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
      sort_by: Schema.Literals([
        'due_date',
        'created_at',
        'completed_at',
        'likes',
        'modified_at',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('modified_at'))),
      sort_ascending: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
  ),
})

export const getWorkspacesWorkspaceGidTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TeamCompactSchema)) }),
  ),
})

export const getWorkspacesWorkspaceGidTypeaheadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: Schema.Literals([
        'custom_field',
        'project',
        'project_template',
        'portfolio',
        'tag',
        'task',
        'user',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('user'))),
      type: Schema.Literals(['custom_field', 'portfolio', 'project', 'tag', 'task', 'user']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('user')),
      ),
      query: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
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
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(AsanaNamedResourceSchema)) }).annotate({
      description:
        'A generic list of objects, such as those returned by the typeahead search endpoint.',
    }),
  ),
})

export const getWorkspacesWorkspaceGidUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(UserCompactSchema)) }),
  ),
})

export const getWorkspacesWorkspaceGidWorkspaceMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_gid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(Schema.String),
      opt_pretty: Schema.optionalKey(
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
      opt_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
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
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(WorkspaceMembershipCompactSchema)) }),
  ),
})
