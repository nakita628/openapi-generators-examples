import { t, type UnwrapSchema } from 'elysia'

export const TransactionrulesModel = {
  getTransactionRulesTransactionRuleIdParams: t.Object({ transactionRuleId: t.String() }),
  deleteTransactionRulesTransactionRuleIdParams: t.Object({ transactionRuleId: t.String() }),
  patchTransactionRulesTransactionRuleIdParams: t.Object({ transactionRuleId: t.String() }),
} as const

export type TransactionrulesModel = {
  [k in keyof typeof TransactionrulesModel]: UnwrapSchema<(typeof TransactionrulesModel)[k]>
}
