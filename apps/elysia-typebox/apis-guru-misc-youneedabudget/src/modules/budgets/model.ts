import { t, type UnwrapSchema } from 'elysia'

export const BudgetsModel = {
  getBudgetsQuery: t.Object({ include_accounts: t.Optional(t.Boolean()) }),
  getBudgetByIdParams: t.Object({ budget_id: t.String() }),
  getBudgetByIdQuery: t.Object({
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getAccountsParams: t.Object({ budget_id: t.String() }),
  getAccountsQuery: t.Object({
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  createAccountParams: t.Object({ budget_id: t.String() }),
  getAccountByIdParams: t.Object({
    budget_id: t.String(),
    account_id: t.String({ format: 'uuid' }),
  }),
  getTransactionsByAccountParams: t.Object({ budget_id: t.String(), account_id: t.String() }),
  getTransactionsByAccountQuery: t.Object({
    since_date: t.Optional(t.Date()),
    type: t.Optional(t.UnionEnum(['uncategorized', 'unapproved'], { default: undefined })),
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getCategoriesParams: t.Object({ budget_id: t.String() }),
  getCategoriesQuery: t.Object({
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getCategoryByIdParams: t.Object({ budget_id: t.String(), category_id: t.String() }),
  getTransactionsByCategoryParams: t.Object({ budget_id: t.String(), category_id: t.String() }),
  getTransactionsByCategoryQuery: t.Object({
    since_date: t.Optional(t.Date()),
    type: t.Optional(t.UnionEnum(['uncategorized', 'unapproved'], { default: undefined })),
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getBudgetMonthsParams: t.Object({ budget_id: t.String() }),
  getBudgetMonthsQuery: t.Object({
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getBudgetMonthParams: t.Object({ budget_id: t.String(), month: t.Date() }),
  getMonthCategoryByIdParams: t.Object({
    budget_id: t.String(),
    month: t.Date(),
    category_id: t.String(),
  }),
  updateMonthCategoryParams: t.Object({
    budget_id: t.String(),
    month: t.Date(),
    category_id: t.String(),
  }),
  getPayeeLocationsParams: t.Object({ budget_id: t.String() }),
  getPayeeLocationByIdParams: t.Object({ budget_id: t.String(), payee_location_id: t.String() }),
  getPayeesParams: t.Object({ budget_id: t.String() }),
  getPayeesQuery: t.Object({
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getPayeeByIdParams: t.Object({ budget_id: t.String(), payee_id: t.String() }),
  getPayeeLocationsByPayeeParams: t.Object({ budget_id: t.String(), payee_id: t.String() }),
  getTransactionsByPayeeParams: t.Object({ budget_id: t.String(), payee_id: t.String() }),
  getTransactionsByPayeeQuery: t.Object({
    since_date: t.Optional(t.Date()),
    type: t.Optional(t.UnionEnum(['uncategorized', 'unapproved'], { default: undefined })),
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getScheduledTransactionsParams: t.Object({ budget_id: t.String() }),
  getScheduledTransactionsQuery: t.Object({
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getScheduledTransactionByIdParams: t.Object({
    budget_id: t.String(),
    scheduled_transaction_id: t.String(),
  }),
  getBudgetSettingsByIdParams: t.Object({ budget_id: t.String() }),
  getTransactionsParams: t.Object({ budget_id: t.String() }),
  getTransactionsQuery: t.Object({
    since_date: t.Optional(t.Date()),
    type: t.Optional(t.UnionEnum(['uncategorized', 'unapproved'], { default: undefined })),
    last_knowledge_of_server: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  createTransactionParams: t.Object({ budget_id: t.String() }),
  updateTransactionsParams: t.Object({ budget_id: t.String() }),
  bulkCreateTransactionsParams: t.Object({ budget_id: t.String() }),
  importTransactionsParams: t.Object({ budget_id: t.String() }),
  getTransactionByIdParams: t.Object({ budget_id: t.String(), transaction_id: t.String() }),
  updateTransactionParams: t.Object({ budget_id: t.String(), transaction_id: t.String() }),
  deleteTransactionParams: t.Object({ budget_id: t.String(), transaction_id: t.String() }),
} as const

export type BudgetsModel = {
  [k in keyof typeof BudgetsModel]: UnwrapSchema<(typeof BudgetsModel)[k]>
}
