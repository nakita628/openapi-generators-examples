import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  RegisterForLiveNotificationsQuery: t.Object({ accessToken: t.String() }),
  RegisterForLiveNotificationsBody: t.Object({
    channel: t.Optional(t.String({ description: 'Name of notification channel' })),
    destination: t.Optional(t.String({ description: 'Target of the notification in the channel' })),
  }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
