import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const UserModel = {
  userListQuery: t.Object({ limit: t.Optional(t.Integer({ minimum: 0, maximum: 500 })) }),
  userListResponse200: t.Array(UserSchema),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
