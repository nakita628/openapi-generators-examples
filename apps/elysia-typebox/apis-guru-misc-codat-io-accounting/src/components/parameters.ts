import { t } from 'elysia'
import { DateTimeSchema } from './schemas'

export const AccountIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const AllowSyncOnPushCompleteParamsSchema = t.Boolean({ default: true })

export const AttachmentIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const BankAccountIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const BillIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const CompanyIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
  description: 'Unique identifier for your SMB in Codat.',
})

export const ConnectionIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
  description: "Unique identifier for a company's data connection.",
})

export const DirectCostIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const DirectIncomeIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const ForceUpdateParamsSchema = t.Boolean({ default: false })

export const InvoiceIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const JournalEntryIdParamsSchema = t.String({
  format: 'uuid',
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const NumberOfPeriodsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  examples: [12],
})

export const OrderByParamsSchema = t.String({ examples: ['-modifiedDate'] })

export const PageParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  examples: [1],
  default: 1,
})

export const PageSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 5000,
  examples: [100],
  default: 100,
})

export const PeriodLengthParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const PeriodLengthDaysParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  examples: [30],
})

export const PeriodsToCompareParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const QueryParamsSchema = t.String()

export const ReportDateParamsSchema = t.Date({ examples: ['2022-12-31'] })

export const StartMonthParamsSchema = DateTimeSchema

export const SupplierIdParamsSchema = t.String({
  examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
})

export const TimeoutInMinutesParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})
