import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const NotificationSeveritySchema = Schema.Literals(['critical', 'high', 'normal', 'low'])

export type NotificationSeverity = Schema.Schema.Type<typeof NotificationSeveritySchema>

export const NotificationPayloadSchema = Schema.Struct({
  title: Schema.String.annotate({ description: 'Notification title' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional longer description for the notification' }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional link where the notification is pointing to' }),
  ),
  severity: Schema.optionalKey(NotificationSeveritySchema),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Optional notification topic' })),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
    }),
  ),
  icon: Schema.optionalKey(Schema.String.annotate({ description: 'Optional notification icon' })),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Optional additional customizable metadata.' }),
  ),
})

export type NotificationPayload = Schema.Schema.Type<typeof NotificationPayloadSchema>

export const NotificationResponsePayloadSchema = Schema.Struct({
  title: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  link: Schema.optionalKey(Schema.NullOr(Schema.String)),
  severity: Schema.optionalKey(NotificationSeveritySchema),
  topic: Schema.optionalKey(Schema.NullOr(Schema.String)),
  scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
  icon: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.optionalKey(Schema.Unknown),
}).annotate({
  description:
    'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
})

export type NotificationResponsePayload = Schema.Schema.Type<
  typeof NotificationResponsePayloadSchema
>

export const NotificationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the notification.' }),
  user: Schema.NullOr(Schema.String).annotate({
    description: 'User entity reference, or null for broadcast notifications.',
  }),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  saved: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  read: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  origin: Schema.String.annotate({
    description: "Origin of the notification (the sender's reference).",
  }),
  payload: NotificationResponsePayloadSchema,
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationStatusSchema = Schema.Struct({
  unread: Schema.Number.check(Schema.isInt()),
  read: Schema.Number.check(Schema.isInt()),
})

export type NotificationStatus = Schema.Schema.Type<typeof NotificationStatusSchema>

export const TopicSettingSchema = Schema.Struct({ id: Schema.String, enabled: Schema.Boolean })

export type TopicSetting = Schema.Schema.Type<typeof TopicSettingSchema>

export const OriginSettingSchema = Schema.Struct({
  id: Schema.String,
  enabled: Schema.Boolean,
  topics: Schema.optionalKey(Schema.Array(TopicSettingSchema)),
})

export type OriginSetting = Schema.Schema.Type<typeof OriginSettingSchema>

export const ChannelSettingSchema = Schema.Struct({
  id: Schema.String,
  enabled: Schema.optionalKey(Schema.Boolean),
  origins: Schema.Array(OriginSettingSchema),
})

export type ChannelSetting = Schema.Schema.Type<typeof ChannelSettingSchema>

export const NotificationSettingsSchema = Schema.Struct({
  channels: Schema.Array(ChannelSettingSchema),
})

export type NotificationSettings = Schema.Schema.Type<typeof NotificationSettingsSchema>

export const EntityRefSchema = Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
  description: 'A single entity ref, or a list of entity refs.',
})

export type EntityRef = Schema.Schema.Type<typeof EntityRefSchema>

export const OrderFieldSchema = Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate(
  {
    description:
      'One or more "field,direction" pairs, given as a single string or an array of strings.',
  },
)

export type OrderField = Schema.Schema.Type<typeof OrderFieldSchema>

export const NotificationRecipientsSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('entity'),
    entityRef: EntityRefSchema,
    excludeEntityRef: Schema.optionalKey(EntityRefSchema),
  }),
  Schema.Struct({ type: Schema.Literal('broadcast') }),
])

export type NotificationRecipients = Schema.Schema.Type<typeof NotificationRecipientsSchema>

export const NotificationSendOptionsSchema = Schema.Struct({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export type NotificationSendOptions = Schema.Schema.Type<typeof NotificationSendOptionsSchema>

export const UpdateNotificationsRequestSchema = Schema.Struct({
  ids: Schema.Array(Schema.String),
  read: Schema.optionalKey(Schema.Boolean),
  saved: Schema.optionalKey(Schema.Boolean),
})

export type UpdateNotificationsRequest = Schema.Schema.Type<typeof UpdateNotificationsRequestSchema>

export const ListNotificationsResponseSchema = Schema.Struct({
  totalCount: Schema.Number.check(Schema.isInt()),
  notifications: Schema.Array(NotificationSchema),
})

export type ListNotificationsResponse = Schema.Schema.Type<typeof ListNotificationsResponseSchema>

export const GetTopicsResponseSchema = Schema.Struct({ topics: Schema.Array(Schema.String) })

export type GetTopicsResponse = Schema.Schema.Type<typeof GetTopicsResponseSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.Struct({ name: Schema.String, message: Schema.String }),
  request: Schema.Struct({ method: Schema.String, url: Schema.String }),
  response: Schema.Struct({ statusCode: Schema.Number }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const NotificationIdParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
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
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const OrderFieldParamsSchema = OrderFieldSchema
export const TopicParamsSchema = Schema.String
export const SearchParamsSchema = Schema.String
export const ReadParamsSchema = Schema.Literals(['true', 'false'])
export const SavedParamsSchema = Schema.Literals(['true', 'false'])
export const CreatedAfterParamsSchema = Schema.String
export const MinimumSeverityParamsSchema = NotificationSeveritySchema

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      orderField: Schema.optionalKey(
        Schema.Union([
          Schema.String,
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
        ]).annotate({
          description:
            'One or more "field,direction" pairs, given as a single string or an array of strings.',
        }),
      ),
      topic: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      read: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      saved: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      createdAfter: Schema.optionalKey(Schema.String),
      minimumSeverity: Schema.optionalKey(NotificationSeveritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNotificationsResponseSchema),
})

export const postHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationSendOptionsSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)),
})

export const getNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      orderField: Schema.optionalKey(
        Schema.Union([
          Schema.String,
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
        ]).annotate({
          description:
            'One or more "field,direction" pairs, given as a single string or an array of strings.',
        }),
      ),
      topic: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      read: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      saved: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      createdAfter: Schema.optionalKey(Schema.String),
      minimumSeverity: Schema.optionalKey(NotificationSeveritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNotificationsResponseSchema),
})

export const postNotificationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationSendOptionsSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)),
})

export const postNotificationsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateNotificationsRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)),
})

export const getNotificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NotificationSchema),
})

export const postUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateNotificationsRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)),
})

export const getStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NotificationStatusSchema),
})

export const getSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NotificationSettingsSchema),
})

export const postSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationSettingsSchema),
  response: Schema.toStandardSchemaV1(NotificationSettingsSchema),
})

export const getTopicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      read: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      saved: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      createdAfter: Schema.optionalKey(Schema.String),
      minimumSeverity: Schema.optionalKey(NotificationSeveritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTopicsResponseSchema),
})

export const getIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NotificationSchema),
})
