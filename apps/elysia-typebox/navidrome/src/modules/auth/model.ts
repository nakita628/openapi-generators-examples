import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  listGrantsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 2000, default: 100 })),
  }),
  revokeGrantParams: t.Object({ id: t.String({ maxLength: 64 }) }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
