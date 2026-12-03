import { t, type UnwrapSchema } from 'elysia'
import { NotificationChannelSchema, PaginationMetaSchema } from '../../components/schemas'

export const NotificationChannelsModel = {
  listNotificationChannelsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[channel_type_id][eq]': t.Optional(
      t.UnionEnum(['webhook', 'sms', 'email', 'voice'], { example: 'webhook', default: undefined }),
    ),
  }),
  listNotificationChannelsResponse200: t.Object({
    data: t.Optional(t.Array(NotificationChannelSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createNotificationChannelsResponse200: t.Object({ data: t.Optional(NotificationChannelSchema) }),
  retrieveNotificationChannelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveNotificationChannelResponse200: t.Object({ data: t.Optional(NotificationChannelSchema) }),
  deleteNotificationChannelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteNotificationChannelResponse200: t.Object({ data: t.Optional(NotificationChannelSchema) }),
  updateNotificationChannelParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateNotificationChannelResponse200: t.Object({ data: t.Optional(NotificationChannelSchema) }),
} as const

export type NotificationChannelsModel = {
  [k in keyof typeof NotificationChannelsModel]: UnwrapSchema<(typeof NotificationChannelsModel)[k]>
}
