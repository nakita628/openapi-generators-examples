import { t } from 'elysia'

export const NotificationSeveritySchema = t.UnionEnum(['critical', 'high', 'normal', 'low'], {
  default: undefined,
})

export const NotificationPayloadSchema = t.Object({
  title: t.String({ description: 'Notification title' }),
  description: t.Optional(
    t.String({ description: 'Optional longer description for the notification' }),
  ),
  link: t.Optional(
    t.String({ description: 'Optional link where the notification is pointing to' }),
  ),
  severity: t.Optional(NotificationSeveritySchema),
  topic: t.Optional(t.String({ description: 'Optional notification topic' })),
  scope: t.Optional(
    t.String({
      description:
        'Notification scope, can be used to re-send same notifications in case the scope and origin matches.',
    }),
  ),
  icon: t.Optional(t.String({ description: 'Optional notification icon' })),
  metadata: t.Optional(t.Object({}, { description: 'Optional additional customizable metadata.' })),
})

export const NotificationResponsePayloadSchema = t.Object(
  {
    title: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    link: t.Optional(t.Union([t.String(), t.Null()])),
    severity: t.Optional(NotificationSeveritySchema),
    topic: t.Optional(t.Union([t.String(), t.Null()])),
    scope: t.Optional(t.Union([t.String(), t.Null()])),
    icon: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Object({})),
  },
  {
    description:
      'Response variant of NotificationPayload. Optional string fields may be returned as null when unset.',
  },
)

export const NotificationSchema = t.Object({
  id: t.String({ description: 'Unique identifier for the notification.' }),
  user: t.Union([
    t.String({ description: 'User entity reference, or null for broadcast notifications.' }),
    t.Null(),
  ]),
  created: t.Date(),
  saved: t.Optional(t.Union([t.Date(), t.Null()])),
  read: t.Optional(t.Union([t.Date(), t.Null()])),
  updated: t.Optional(t.Union([t.Date(), t.Null()])),
  origin: t.String({ description: "Origin of the notification (the sender's reference)." }),
  payload: NotificationResponsePayloadSchema,
})

export const NotificationStatusSchema = t.Object({
  unread: t.Integer({ maximum: 9007199254740991 }),
  read: t.Integer({ maximum: 9007199254740991 }),
})

export const TopicSettingSchema = t.Object({ id: t.String(), enabled: t.Boolean() })

export const OriginSettingSchema = t.Object({
  id: t.String(),
  enabled: t.Boolean(),
  topics: t.Optional(t.Array(TopicSettingSchema)),
})

export const ChannelSettingSchema = t.Object({
  id: t.String(),
  enabled: t.Optional(t.Boolean()),
  origins: t.Array(OriginSettingSchema),
})

export const NotificationSettingsSchema = t.Object({ channels: t.Array(ChannelSettingSchema) })

export const EntityRefSchema = t.Union([t.String(), t.Array(t.String())], {
  description: 'A single entity ref, or a list of entity refs.',
})

export const OrderFieldSchema = t.Union([t.String(), t.Array(t.String())], {
  description:
    'One or more "field,direction" pairs, given as a single string or an array of strings.',
})

export const NotificationRecipientsSchema = t.Union([
  t.Object({
    type: t.Literal('entity'),
    entityRef: EntityRefSchema,
    excludeEntityRef: t.Optional(EntityRefSchema),
  }),
  t.Object({ type: t.Literal('broadcast') }),
])

export const NotificationSendOptionsSchema = t.Object({
  recipients: NotificationRecipientsSchema,
  payload: NotificationPayloadSchema,
})

export const UpdateNotificationsRequestSchema = t.Object({
  ids: t.Array(t.String()),
  read: t.Optional(t.Boolean()),
  saved: t.Optional(t.Boolean()),
})

export const ListNotificationsResponseSchema = t.Object({
  totalCount: t.Integer({ maximum: 9007199254740991 }),
  notifications: t.Array(NotificationSchema),
})

export const GetTopicsResponseSchema = t.Object({ topics: t.Array(t.String()) })

export const ErrorSchema = t.Object({
  error: t.Object({ name: t.String(), message: t.String() }),
  request: t.Object({ method: t.String(), url: t.String() }),
  response: t.Object({ statusCode: t.Number() }),
})
