import { t, type UnwrapSchema } from 'elysia'

export const BalanceModel = { BalanceGetResponse500: t.Unknown() } as const

export type BalanceModel = {
  [k in keyof typeof BalanceModel]: UnwrapSchema<(typeof BalanceModel)[k]>
}
