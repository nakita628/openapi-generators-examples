import { t, type UnwrapSchema } from 'elysia'
import { PrepaidTransactionInfoSchema } from '../../components/schemas'

export const PrepaidModel = {
  getPrepaidTransactionsResponse200: t.Array(PrepaidTransactionInfoSchema),
} as const

export type PrepaidModel = {
  [k in keyof typeof PrepaidModel]: UnwrapSchema<(typeof PrepaidModel)[k]>
}
