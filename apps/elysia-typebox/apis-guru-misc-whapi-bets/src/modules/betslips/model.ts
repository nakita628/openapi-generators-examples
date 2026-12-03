import { t, type UnwrapSchema } from 'elysia'

export const BetslipsModel = {
  validateBetslipQuery: t.Object({ expanded: t.Optional(t.String()) }),
  validateBetslipHeaders: t.Object({
    apikey: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apisecret: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
  }),
} as const

export type BetslipsModel = {
  [k in keyof typeof BetslipsModel]: UnwrapSchema<(typeof BetslipsModel)[k]>
}
