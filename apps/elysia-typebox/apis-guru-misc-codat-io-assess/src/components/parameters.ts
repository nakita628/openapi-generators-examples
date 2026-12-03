import { t } from 'elysia'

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

export const DataIntegrityDataTypeParamsSchema = t.UnionEnum(
  ['banking-accounts', 'banking-transactions', 'bankAccounts', 'accountTransactions'],
  { example: 'banking-accounts', default: undefined },
)

export const ExcelReportTypeParamsSchema = t.UnionEnum(['audit', 'enhancedFinancials'], {
  default: undefined,
})

export const IncludeDisplayNamesParamsSchema = t.Boolean()

export const NumberOfPeriodsParamsSchema = t.Integer({ maximum: 9007199254740991 })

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

export const PeriodLengthParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PeriodUnitParamsSchema = t.UnionEnum(['Day', 'Week', 'Month', 'Year'], {
  default: undefined,
})

export const QueryParamsSchema = t.String()

export const ReportDateParamsSchema = t.String({ example: '29-09-2020' })
