import { t, type UnwrapSchema } from 'elysia'

export const PublicModel = {
  productsUsingGETQuery: t.Object({
    q: t.String(),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    budget: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type PublicModel = { [k in keyof typeof PublicModel]: UnwrapSchema<(typeof PublicModel)[k]> }
