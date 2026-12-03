import { Type, Codec, type Static } from 'typebox'

export const NotificationSeveritySchema = Type.Union([
  Type.Literal('critical'),
  Type.Literal('high'),
  Type.Literal('normal'),
  Type.Literal('low'),
])

export type NotificationSeverity = Static<typeof NotificationSeveritySchema>

export const NotificationPayloadSchema = Type.Object({
  title: Type.String({ description: 'Notification title' }),
  description: Type.Optional(
    Type.String({ description: 'Optional longer description for the notification' }),
  ),
  link: Type.Optional(
    Type.String({ description: 'Optional link where the notification is pointing to' }),
  ),
  severity: Type.Optional(NotificationSeveritySchema),
  topic: Type.Optional(Type.String({ description: 'Optional notification topic' })),
  scope: Type.Optional(
    Type.String({
      description:
        'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
    }),
  ),
  icon: Type.Optional(Type.String({ description: 'Optional notification icon' })),
  metadata: Type.Optional(Type.Any({ description: 'Optional additional customizable metadata.' })),
})

export type NotificationPayload = Static<typeof NotificationPayloadSchema>

export const NotificationResponsePayloadSchema = Type.Object(
  {
    title: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    severity: Type.Optional(NotificationSeveritySchema),
    topic: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scope: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Any()),
  },
  {
    description:
      'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
  },
)

export type NotificationResponsePayload = Static<typeof NotificationResponsePayloadSchema>

export const NotificationSchema = Type.Object({
  id: Type.String({ description: 'Unique identifier for the notification.' }),
  user: Type.Union([
    Type.String({ description: 'User entity reference, or null for broadcast notifications.' }),
    Type.Null(),
  ]),
  created: Type.String({ format: 'date-time' }),
  saved: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  read: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  updated: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  origin: Type.String({ description: "Origin of the notification (the sender's reference)." }),
  payload: NotificationResponsePayloadSchema,
})

export type Notification = Static<typeof NotificationSchema>

export const NotificationStatusSchema = Type.Object({
  unread: Type.Integer(),
  read: Type.Integer(),
})

export type NotificationStatus = Static<typeof NotificationStatusSchema>

export const TopicSettingSchema = Type.Object({ id: Type.String(), enabled: Type.Boolean() })

export type TopicSetting = Static<typeof TopicSettingSchema>

export const OriginSettingSchema = Type.Object({
  id: Type.String(),
  enabled: Type.Boolean(),
  topics: Type.Optional(Type.Array(TopicSettingSchema)),
})

export type OriginSetting = Static<typeof OriginSettingSchema>

export const ChannelSettingSchema = Type.Object({
  id: Type.String(),
  enabled: Type.Optional(Type.Boolean()),
  origins: Type.Array(OriginSettingSchema),
})

export type ChannelSetting = Static<typeof ChannelSettingSchema>

export const NotificationSettingsSchema = Type.Object({
  channels: Type.Array(ChannelSettingSchema),
})

export type NotificationSettings = Static<typeof NotificationSettingsSchema>

export const EntityRefSchema = Type.Union([Type.String(), Type.Array(Type.String())], {
  description: 'A single entity ref, or a list of entity refs.',
})

export type EntityRef = Static<typeof EntityRefSchema>

export const OrderFieldSchema = Type.Union([Type.String(), Type.Array(Type.String())], {
  description:
    'One or more "field,direction" pairs, given as a single string or an array of strings.',
})

export type OrderField = Static<typeof OrderFieldSchema>

export const NotificationRecipientsSchema = Type.Union([
  Type.Object({
    type: Type.Literal('entity'),
    entityRef: EntityRefSchema,
    excludeEntityRef: Type.Optional(EntityRefSchema),
  }),
  Type.Object({ type: Type.Literal('broadcast') }),
])

export type NotificationRecipients = Static<typeof NotificationRecipientsSchema>

export const NotificationSendOptionsSchema = Type.Object({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export type NotificationSendOptions = Static<typeof NotificationSendOptionsSchema>

export const UpdateNotificationsRequestSchema = Type.Object({
  ids: Type.Array(Type.String()),
  read: Type.Optional(Type.Boolean()),
  saved: Type.Optional(Type.Boolean()),
})

export type UpdateNotificationsRequest = Static<typeof UpdateNotificationsRequestSchema>

export const ListNotificationsResponseSchema = Type.Object({
  totalCount: Type.Integer(),
  notifications: Type.Array(NotificationSchema),
})

export type ListNotificationsResponse = Static<typeof ListNotificationsResponseSchema>

export const GetTopicsResponseSchema = Type.Object({ topics: Type.Array(Type.String()) })

export type GetTopicsResponse = Static<typeof GetTopicsResponseSchema>

export const ErrorSchema = Type.Object({
  error: Type.Object({ name: Type.String(), message: Type.String() }),
  request: Type.Object({ method: Type.String(), url: Type.String() }),
  response: Type.Object({ statusCode: Type.Number() }),
})

export type Error = Static<typeof ErrorSchema>

export const NotificationIdParamsSchema = Type.String()
export const OffsetParamsSchema = Codec(
  Type.Refine(
    Type.Refine(
      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
      (value) => Number.isSafeInteger(Number(value)),
      () => 'must be a safe integer',
    ),
    (value) => Number(value) >= 0,
    () => 'must be >= 0',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const LimitParamsSchema = Codec(
  Type.Refine(
    Type.Refine(
      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
      (value) => Number.isSafeInteger(Number(value)),
      () => 'must be a safe integer',
    ),
    (value) => Number(value) >= 0,
    () => 'must be >= 0',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const OrderFieldParamsSchema = OrderFieldSchema
export const TopicParamsSchema = Type.String()
export const SearchParamsSchema = Type.String()
export const ReadParamsSchema = Type.Union([Type.Literal('true'), Type.Literal('false')])
export const SavedParamsSchema = Type.Union([Type.Literal('true'), Type.Literal('false')])
export const CreatedAfterParamsSchema = Type.String()
export const MinimumSeverityParamsSchema = NotificationSeveritySchema

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}
