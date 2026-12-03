import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  getAccessTokensQuery: t.Object({ appIds: t.String() }),
  samlLoginQuery: t.Object({
    issuer: t.String(),
    samlResponse: t.String(),
    source: t.Optional(t.String()),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
