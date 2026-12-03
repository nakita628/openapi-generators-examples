import { t, type UnwrapSchema } from 'elysia'

export const CashinModel = {
  cashinParams: t.Object({ betId: t.String() }),
  cashinQuery: t.Object({
    cashInValue: t.Number({ format: 'double' }),
    cashinBetDelayId: t.String(),
  }),
  cashinHeaders: t.Object({
    apikey: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apisecret: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apiticket: t.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
  }),
} as const

export type CashinModel = { [k in keyof typeof CashinModel]: UnwrapSchema<(typeof CashinModel)[k]> }
