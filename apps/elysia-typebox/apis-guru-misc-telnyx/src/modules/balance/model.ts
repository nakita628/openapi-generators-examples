import { t, type UnwrapSchema } from 'elysia'
import { UserBalanceSchema } from '../../components/schemas'

export const BalanceModel = {
  getUserBalanceResponse200: t.Object({ data: t.Optional(UserBalanceSchema) }),
} as const

export type BalanceModel = {
  [k in keyof typeof BalanceModel]: UnwrapSchema<(typeof BalanceModel)[k]>
}
