import { t, type UnwrapSchema } from 'elysia'

export const CompaniesModel = {
  getBankFeedsParams: t.Object({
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
  createBankFeedParams: t.Object({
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
  updateBankFeedParams: t.Object({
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
  listBankAccountTransactionsParams: t.Object({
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
  listBankAccountTransactionsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  getCreateBankAccountModelParams: t.Object({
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
  createBankTransactionsParams: t.Object({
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
  createBankTransactionsQuery: t.Object({
    allowSyncOnPushComplete: t.Optional(t.Boolean({ default: true })),
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
} as const

export type CompaniesModel = {
  [k in keyof typeof CompaniesModel]: UnwrapSchema<(typeof CompaniesModel)[k]>
}
