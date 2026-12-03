import { t, type UnwrapSchema } from 'elysia'

export const CompaniesModel = {
  listAccountBalancesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listAccountBalancesQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  listAccountsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listAccountsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  getAccountParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
    accountId: t.String({ format: 'uuid', example: '8a210b68-6988-11ed-a1eb-0242ac120002' }),
  }),
  listTransactionCategoriesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listTransactionCategoriesQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  getTransactionCategoryParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
    transactionCategoryId: t.String(),
  }),
  listTransactionsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listTransactionsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  getTransactionParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
    transactionId: t.String(),
    connectionId: t.String({
      format: 'uuid',
      example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listBankTransactionsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      example: '8a210b68-6988-11ed-a1eb-0242ac120002',
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listBankTransactionsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
} as const

export type CompaniesModel = {
  [k in keyof typeof CompaniesModel]: UnwrapSchema<(typeof CompaniesModel)[k]>
}
