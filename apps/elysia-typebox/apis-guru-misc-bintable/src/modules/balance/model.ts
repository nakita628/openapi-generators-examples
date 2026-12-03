import { t, type UnwrapSchema } from 'elysia'

export const BalanceModel = { balanceLookupQuery: t.Object({ api_key: t.String() }) } as const

export type BalanceModel = {
  [k in keyof typeof BalanceModel]: UnwrapSchema<(typeof BalanceModel)[k]>
}
