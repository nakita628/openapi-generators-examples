import { t, type UnwrapSchema } from 'elysia'

export const TransactionsModel = {
  getTransactionsQuery: t.Object({
    accountId: t.Optional(t.String()),
    baseType: t.Optional(t.String()),
    categoryId: t.Optional(t.String()),
    categoryType: t.Optional(t.String()),
    container: t.Optional(t.String()),
    detailCategoryId: t.Optional(t.String()),
    fromDate: t.Optional(t.String()),
    highLevelCategoryId: t.Optional(t.String()),
    keyword: t.Optional(t.String()),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    toDate: t.Optional(t.String()),
    top: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.String()),
  }),
  createOrRunTransactionCategorizationRulesQuery: t.Object({
    action: t.Optional(t.String()),
    ruleParam: t.Optional(t.String()),
  }),
  updateTransactionCategorizationRuleParams: t.Object({
    ruleId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  runTransactionCategorizationRuleParams: t.Object({
    ruleId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  runTransactionCategorizationRuleQuery: t.Object({ action: t.Literal('run', { default: 'run' }) }),
  deleteTransactionCategorizationRuleParams: t.Object({
    ruleId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteTransactionCategoryParams: t.Object({
    categoryId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getTransactionsCountQuery: t.Object({
    accountId: t.Optional(t.String()),
    baseType: t.Optional(t.String()),
    categoryId: t.Optional(t.String()),
    categoryType: t.Optional(t.String()),
    container: t.Optional(t.String()),
    detailCategoryId: t.Optional(t.String()),
    fromDate: t.Optional(t.String()),
    highLevelCategoryId: t.Optional(t.String()),
    keyword: t.Optional(t.String()),
    toDate: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  updateTransactionParams: t.Object({
    transactionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}
