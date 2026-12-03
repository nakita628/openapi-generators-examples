import { t, type UnwrapSchema } from 'elysia'
import { QueryMessageFlagsRequestSchema } from '../../components/schemas'

export const ModerationModel = {
  UnbanQuery: t.Object({
    target_user_id: t.Optional(t.String()),
    type: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  QueryMessageFlagsQuery: t.Object({ payload: t.Optional(QueryMessageFlagsRequestSchema) }),
} as const

export type ModerationModel = {
  [k in keyof typeof ModerationModel]: UnwrapSchema<(typeof ModerationModel)[k]>
}
