import { t, type UnwrapSchema } from 'elysia'

export const UpdateNotificationsModel = { postUpdate_notificationsBody: t.Object({}) } as const

export type UpdateNotificationsModel = {
  [k in keyof typeof UpdateNotificationsModel]: UnwrapSchema<(typeof UpdateNotificationsModel)[k]>
}
