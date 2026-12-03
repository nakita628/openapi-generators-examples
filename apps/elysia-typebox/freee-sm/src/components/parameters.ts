import { t } from 'elysia'
import { ReportingSectionIdsSchema } from './schemas'

export const CompanyIdParamsSchema = t.Integer({
  format: 'int64',
  minimum: 1,
  maximum: 9223372036854776000,
  example: 1,
})

export const StartBusinessDateParamsSchema = t.Date()

export const EndBusinessDateParamsSchema = t.Date()

export const StartLastUpdatedDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndLastUpdatedDateParamsSchema = t.Date({ example: '2025-05-01' })

export const SalesProgressionIdsParamsSchema = t.Array(
  t.String({ minLength: 26, maxLength: 26, example: '01K35WX4YTCRD5KG58GGWEV8JT' }),
)

export const BusinessPhaseIdsParamsSchema = t.Array(
  t.String({ minLength: 26, maxLength: 26, example: '01K35WX4YTCRD5KG58GGWEV8JT' }),
)

export const ChargeEmployeeIdsParamsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1001 }),
)

export const ChargeMemberIdsParamsSchema = t.Array(
  t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
)

export const CustomerIdsParamsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
)

export const CodeParamsSchema = t.String({ example: 'B-0000000003' })

export const CanceledParamsSchema = t.Boolean({ default: false })

export const LimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  default: 20,
})

export const OffsetParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  default: 0,
})

export const TypeParamsSchema = t.UnionEnum(['procurement', 'external_procurement', 'other_cost'], {
  example: 'procurement',
  default: undefined,
})

export const StartAmountExcludingTaxParamsSchema = t.Integer({
  format: 'int64',
  minimum: -999999999999,
  maximum: 999999999999,
  example: 100,
})

export const EndAmountExcludingTaxParamsSchema = t.Integer({
  format: 'int64',
  minimum: -999999999999,
  maximum: 999999999999,
  example: 1000,
})

export const StartDatePeriodParamsSchema = t.Date({ example: '2025-04-01' })

export const EndDatePeriodParamsSchema = t.Date({ example: '2025-06-30' })

export const MasterItemIdsParamsSchema = t.Array(
  t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
)

export const StartQuantityParamsSchema = t.Integer({
  format: 'int64',
  minimum: -99999999,
  maximum: 99999999,
  example: 1,
})

export const EndQuantityParamsSchema = t.Integer({
  format: 'int64',
  minimum: -99999999,
  maximum: 99999999,
  example: 100,
})

export const StartUnitPriceParamsSchema = t.Integer({
  format: 'int64',
  minimum: -999999999999,
  maximum: 999999999999,
  example: 100,
})

export const EndUnitPriceParamsSchema = t.Integer({
  format: 'int64',
  minimum: -999999999999,
  maximum: 999999999999,
  example: 10000,
})

export const ReportingSectionIdsParamsSchema = ReportingSectionIdsSchema

export const SupplierIdsParamsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1001 }),
)

export const PaymentPartnerIdsParamsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1002 }),
)

export const AccountingReportingSectionIdsParamsSchema = ReportingSectionIdsSchema

export const ItemTagIdsParamsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 2001 }),
)

export const SegmentTag1IdsParamsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
)

export const SegmentTag2IdsParamsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
)

export const SegmentTag3IdsParamsSchema = t.Array(
  t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
)

export const BusinessIdsParamsSchema = t.Array(
  t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
)

export const CostBudgetNoParamsSchema = t.String({ example: 'CB-2024-0001' })

export const StartLastUpdatedDate2ParamsSchema = t.Date({ example: '2025-01-01' })

export const EndLastUpdatedDate2ParamsSchema = t.Date({ example: '2025-05-01' })

export const PurchaseOrderStartRegisteredDateParamsSchema = t.Date({ example: '2025-01-01' })

export const PurchaseOrderEndRegisteredDateParamsSchema = t.Date({ example: '2025-05-01' })

export const PurchaseOrderStartLastUpdatedDateParamsSchema = t.Date({ example: '2025-01-01' })

export const PurchaseOrderEndLastUpdatedDateParamsSchema = t.Date({ example: '2025-05-01' })

export const StartPurchaseOrderDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndPurchaseOrderDateParamsSchema = t.Date({ example: '2025-05-01' })

export const PurchaseOrderNoParamsSchema = t.String({ example: 'PO-2024-0001' })

export const PaymentStatusParamsSchema = t.UnionEnum(
  ['none', 'not_settled', 'partially_settled', 'settled'],
  { example: 'not_settled', default: undefined },
)

export const IssuedParamsSchema = t.Boolean()

export const ProcurementStatusParamsSchema = t.UnionEnum(['not_sold', 'partially_sold', 'sold'], {
  example: 'not_sold',
  default: undefined,
})

export const StartRegisteredDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndRegisteredDateParamsSchema = t.Date({ example: '2025-05-01' })

export const StartLastUpdatedDate3ParamsSchema = t.Date({ example: '2025-01-01' })

export const EndLastUpdatedDate3ParamsSchema = t.Date({ example: '2025-05-01' })

export const StartQuotationDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndQuotationDateParamsSchema = t.Date({ example: '2025-05-01' })

export const QuotationNoParamsSchema = t.String({ example: 'Q-2024-0001' })

export const StartGrossProfitAmountExcludingTaxParamsSchema = t.Number({
  format: 'double',
  minimum: -999999999999,
  maximum: 999999999999,
  example: 10000,
})

export const EndGrossProfitAmountExcludingTaxParamsSchema = t.Number({
  format: 'double',
  minimum: -999999999999,
  maximum: 999999999999,
  example: 500000,
})

export const StartGrossProfitRateParamsSchema = t.Number({
  format: 'double',
  minimum: -99999.999,
  maximum: 99999.999,
  example: 10,
})

export const EndGrossProfitRateParamsSchema = t.Number({
  format: 'double',
  minimum: -99999.999,
  maximum: 99999.999,
  example: 50,
})

export const QuotationStatusParamsSchema = t.UnionEnum(
  ['unanswered', 'order_received', 'order_lost'],
  { example: 'unanswered', default: undefined },
)

export const BillingStatusParamsSchema = t.UnionEnum(
  ['not_billed', 'partially_billed', 'billed', 'none'],
  { example: 'not_billed', default: undefined },
)

export const StartSalesOrderDateParamsSchema = t.Date({ example: '2024-01-01' })

export const EndSalesOrderDateParamsSchema = t.Date({ example: '2024-12-31' })

export const SalesOrderNoParamsSchema = t.String({ example: 'SO-2024-0001' })

export const StartRegisteredDate2ParamsSchema = t.Date({ example: '2025-01-01' })

export const EndRegisteredDate2ParamsSchema = t.Date({ example: '2025-05-01' })

export const StartDeliveryDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndDeliveryDateParamsSchema = t.Date({ example: '2025-05-01' })

export const StartAcceptanceDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndAcceptanceDateParamsSchema = t.Date({ example: '2025-05-01' })

export const DeliveryNoParamsSchema = t.String({ example: 'D-2024-0001' })

export const DeliveryStatusParamsSchema = t.UnionEnum(['not_delivered', 'delivered'], {
  example: 'not_delivered',
  default: undefined,
})

export const StartRegisteredDate3ParamsSchema = t.Date({ example: '2024-01-01' })

export const EndRegisteredDate3ParamsSchema = t.Date({ example: '2024-12-31' })

export const StartLastUpdatedDate4ParamsSchema = t.Date({ example: '2024-01-01' })

export const EndLastUpdatedDate4ParamsSchema = t.Date({ example: '2024-12-31' })

export const StartRevenueRecognitionDateParamsSchema = t.Date({ example: '2024-01-01' })

export const EndRevenueRecognitionDateParamsSchema = t.Date({ example: '2024-12-31' })

export const SalesNoParamsSchema = t.String({ example: 'S-2024-0001' })

export const BillingStatus2ParamsSchema = t.UnionEnum(['not_billed', 'billed', 'none'], {
  example: 'not_billed',
  default: undefined,
})

export const CollectionStatusParamsSchema = t.UnionEnum(
  ['not_settled', 'partially_settled', 'settled', 'none'],
  { example: 'not_settled', default: undefined },
)

export const StartRecurrencePeriodParamsSchema = t.Date({ example: '2024-01-01' })

export const EndRecurrencePeriodParamsSchema = t.Date({ example: '2024-12-31' })

export const StartRecordedCountParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  example: 0,
})

export const EndRecordedCountParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  example: 12,
})

export const StartTotalScheduleCountParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  example: 0,
})

export const EndTotalScheduleCountParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  example: 12,
})

export const StartNextSalesOnParamsSchema = t.Date({ example: '2024-01-01' })

export const EndNextSalesOnParamsSchema = t.Date({ example: '2024-12-31' })

export const StartLastRevenueRecognitionDateParamsSchema = t.Date({ example: '2024-01-01' })

export const EndLastRevenueRecognitionDateParamsSchema = t.Date({ example: '2024-12-31' })

export const PeriodicSalesNoParamsSchema = t.String({ example: 'PS-2024-0001' })

export const PeriodicSalesIdParamsSchema = t.String({
  minLength: 26,
  maxLength: 26,
  example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
})

export const StartScheduledDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndScheduledDateParamsSchema = t.Date({ example: '2025-12-31' })

export const StartBillsOnParamsSchema = t.Date({ example: '2025-01-01' })

export const EndBillsOnParamsSchema = t.Date({ example: '2025-12-31' })

export const StartCollectsOnParamsSchema = t.Date({ example: '2025-01-01' })

export const EndCollectsOnParamsSchema = t.Date({ example: '2025-12-31' })

export const StartLastUpdatedDate5ParamsSchema = t.Date({ example: '2025-01-01' })

export const EndLastUpdatedDate5ParamsSchema = t.Date({ example: '2025-12-31' })

export const OtherCostNoParamsSchema = t.String({ example: 'OC-2024-0001' })

export const StartRegisteredDate4ParamsSchema = t.Date({ example: '2025-01-01' })

export const EndRegisteredDate4ParamsSchema = t.Date({ example: '2025-05-01' })

export const StartLastUpdatedDate6ParamsSchema = t.Date({ example: '2025-01-01' })

export const EndLastUpdatedDate6ParamsSchema = t.Date({ example: '2025-05-01' })

export const StartProcurementDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndProcurementDateParamsSchema = t.Date({ example: '2025-05-01' })

export const BusinessIds2ParamsSchema = t.Array(
  t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
)

export const ProcurementNoParamsSchema = t.String({ example: 'PR-2024-0001' })

export const PaymentStatus2ParamsSchema = t.UnionEnum(
  ['not_settled', 'partially_settled', 'settled', 'none'],
  { example: 'not_settled', default: undefined },
)

export const AdvanceReceiptNoParamsSchema = t.String({ maxLength: 100, example: 'AR211212-00001' })

export const StartAdvanceReceiptDateParamsSchema = t.Date({ example: '2025-01-01' })

export const EndAdvanceReceiptDateParamsSchema = t.Date({ example: '2025-05-01' })

export const StartRegisteredDate5ParamsSchema = t.Date({ example: '2025-01-01' })

export const EndRegisteredDate5ParamsSchema = t.Date({ example: '2025-05-01' })

export const StartLastUpdatedDate7ParamsSchema = t.Date({ example: '2025-01-01' })

export const EndLastUpdatedDate7ParamsSchema = t.Date({ example: '2025-05-01' })

export const CollectionStatus2ParamsSchema = t.UnionEnum(
  ['not_settled', 'partially_settled', 'settled', 'invalidated', 'none'],
  { example: 'not_settled', default: undefined },
)
