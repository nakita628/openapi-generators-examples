import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, UserSchema, UserRoleSchema } from '../../components/schemas'

export const UsersUpdateRoleModel = {
  usersUpdateRoleBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the user.' }),
    role: UserRoleSchema,
  }),
  usersUpdateRoleResponse200: t.Object({
    data: t.Optional(UserSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  usersUpdateRoleResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersUpdateRoleModel = {
  [k in keyof typeof UsersUpdateRoleModel]: UnwrapSchema<(typeof UsersUpdateRoleModel)[k]>
}
