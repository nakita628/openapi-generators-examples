import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, UserSchema } from '../../components/schemas'

export const UsersActivateModel = {
  usersActivateBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the user.' }),
  }),
  usersActivateResponse200: t.Object({
    data: t.Optional(UserSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  usersActivateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersActivateModel = {
  [k in keyof typeof UsersActivateModel]: UnwrapSchema<(typeof UsersActivateModel)[k]>
}
