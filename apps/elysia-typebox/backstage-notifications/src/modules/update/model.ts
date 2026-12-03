import { t, type UnwrapSchema } from 'elysia'
import { NotificationSchema } from '../../components/schemas'

export const UpdateModel = {
  UpdateNotificationsLegacyResponse200: t.Array(NotificationSchema),
} as const

export type UpdateModel = { [k in keyof typeof UpdateModel]: UnwrapSchema<(typeof UpdateModel)[k]> }
