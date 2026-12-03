import { t, type UnwrapSchema } from 'elysia'

export const PubModel = {
  CalculatediscountsandtaxesBundlesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type PubModel = { [k in keyof typeof PubModel]: UnwrapSchema<(typeof PubModel)[k]> }
