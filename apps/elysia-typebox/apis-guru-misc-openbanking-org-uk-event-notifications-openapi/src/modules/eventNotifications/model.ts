import { t, type UnwrapSchema } from 'elysia'

export const EventNotificationsModel = {
  CreateEventNotificationHeaders: t.Object({
    'x-fapi-financial-id': t.String(),
    'x-fapi-interaction-id': t.Optional(t.String()),
  }),
} as const

export type EventNotificationsModel = {
  [k in keyof typeof EventNotificationsModel]: UnwrapSchema<(typeof EventNotificationsModel)[k]>
}
