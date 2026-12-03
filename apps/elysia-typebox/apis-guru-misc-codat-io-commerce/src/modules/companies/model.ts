import { t, type UnwrapSchema } from 'elysia'

export const CompaniesModel = {
  listCustomersParams: t.Object({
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
  listCustomersQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  listDisputesParams: t.Object({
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
  listDisputesQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  getCompanyInfoParams: t.Object({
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
  listLocationsParams: t.Object({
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
  listOrdersParams: t.Object({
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
  listOrdersQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  listPaymentMethodsParams: t.Object({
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
  listPaymentMethodsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  listPaymentsParams: t.Object({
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
  listPaymentsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  listProductCategoriesParams: t.Object({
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
  listProductCategoriesQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  listProductsParams: t.Object({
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
  listProductsQuery: t.Object({
    page: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 1, default: 1 }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, example: 100, default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ example: '-modifiedDate' })),
  }),
  getTaxComponentsParams: t.Object({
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
} as const

export type CompaniesModel = {
  [k in keyof typeof CompaniesModel]: UnwrapSchema<(typeof CompaniesModel)[k]>
}
