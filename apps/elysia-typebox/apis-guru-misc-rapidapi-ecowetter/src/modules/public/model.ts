import { t, type UnwrapSchema } from 'elysia'

export const PublicModel = {
  getPublicHistoryQuery: t.Object({
    q: t.Optional(t.String()),
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
  }),
  getPublicHistoryResponse200: t.Object({}),
} as const

export type PublicModel = { [k in keyof typeof PublicModel]: UnwrapSchema<(typeof PublicModel)[k]> }
