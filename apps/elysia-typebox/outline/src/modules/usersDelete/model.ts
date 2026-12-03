import { t, type UnwrapSchema } from 'elysia'

export const UsersDeleteModel = {
  usersDeleteBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the user.' }),
  }),
  usersDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  usersDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersDeleteModel = {
  [k in keyof typeof UsersDeleteModel]: UnwrapSchema<(typeof UsersDeleteModel)[k]>
}
