import { t, type UnwrapSchema } from 'elysia'
import { UserCipherUseEntitySchema } from '../../components/schemas'

export const UserCipherUsesModel = {
  GetUserCipherUsesQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetUserCipherUsesResponse200: t.Array(UserCipherUseEntitySchema),
} as const

export type UserCipherUsesModel = {
  [k in keyof typeof UserCipherUsesModel]: UnwrapSchema<(typeof UserCipherUsesModel)[k]>
}
