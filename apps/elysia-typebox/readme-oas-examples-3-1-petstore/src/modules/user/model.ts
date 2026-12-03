import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const UserModel = {
  createUsersWithArrayInputBody: t.Array(UserSchema),
  createUsersWithListInputBody: t.Array(UserSchema),
  loginUserQuery: t.Object({ username: t.String(), password: t.String() }),
  loginUserResponse200: t.String(),
  getUserByNameParams: t.Object({ username: t.String() }),
  updateUserParams: t.Object({ username: t.String() }),
  deleteUserParams: t.Object({ username: t.String() }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
