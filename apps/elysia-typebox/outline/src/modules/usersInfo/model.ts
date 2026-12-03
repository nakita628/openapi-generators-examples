import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, UserSchema } from '../../components/schemas'

export const UsersInfoModel = {
  usersInfoBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the user.' }),
  }),
  usersInfoResponse200: t.Object({
    data: t.Optional(UserSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  usersInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersInfoModel = {
  [k in keyof typeof UsersInfoModel]: UnwrapSchema<(typeof UsersInfoModel)[k]>
}
