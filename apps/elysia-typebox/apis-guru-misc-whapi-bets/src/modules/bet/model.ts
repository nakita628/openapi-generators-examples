import { t, type UnwrapSchema } from 'elysia'

export const BetModel = {
  placeComplexBetQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  placeComplexBetHeaders: t.Object({
    apikey: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apisecret: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apiticket: t.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
  }),
  placeSingleBetQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  placeSingleBetHeaders: t.Object({
    apikey: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apisecret: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apiticket: t.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
  }),
} as const

export type BetModel = { [k in keyof typeof BetModel]: UnwrapSchema<(typeof BetModel)[k]> }
