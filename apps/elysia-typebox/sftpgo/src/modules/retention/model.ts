import { t, type UnwrapSchema } from 'elysia'
import { RetentionCheckSchema } from '../../components/schemas'

export const RetentionModel = {
  get_users_retention_checksResponse200: t.Array(RetentionCheckSchema),
} as const

export type RetentionModel = {
  [k in keyof typeof RetentionModel]: UnwrapSchema<(typeof RetentionModel)[k]>
}
