import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const UsersModel = {
  getUsersQuery: t.Object({ userId: t.Optional(t.String()) }),
  getUsersResponse200: t.Array(UserSchema),
  putUsersByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteUsersByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
