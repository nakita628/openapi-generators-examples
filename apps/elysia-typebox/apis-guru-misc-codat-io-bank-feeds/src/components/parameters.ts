import { t } from 'elysia'

export const AccountIdParamsSchema = t.String({
  format: 'uuid',
  example: '8a210b68-6988-11ed-a1eb-0242ac120002',
})

export const CompanyIdParamsSchema = t.String({
  format: 'uuid',
  example: '8a210b68-6988-11ed-a1eb-0242ac120002',
  description: 'Unique identifier for your SMB in Codat.',
})

export const ConnectionIdParamsSchema = t.String({
  format: 'uuid',
  example: '2e9d2c44-f675-40ba-8049-353bfcb5e171',
  description: "Unique identifier for a company's data connection.",
})

export const OrderByParamsSchema = t.String({ example: '-modifiedDate' })

export const PageParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  example: 1,
  default: 1,
})

export const PageSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 5000,
  example: 100,
  default: 100,
})

export const QueryParamsSchema = t.String()
