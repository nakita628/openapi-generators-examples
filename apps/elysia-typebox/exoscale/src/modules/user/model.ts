import { t, type UnwrapSchema } from 'elysia'
import { IamRoleSchema, UserSchema } from '../../components/schemas'

export const UserModel = {
  updateUserRoleParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateUserRoleBody: t.Object({ role: t.Optional(IamRoleSchema) }),
  deleteUserParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listUsersResponse200: t.Object({ users: t.Optional(t.Array(UserSchema)) }),
  createUserBody: t.Object({
    email: t.String({ description: 'User Email' }),
    role: t.Optional(IamRoleSchema),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
