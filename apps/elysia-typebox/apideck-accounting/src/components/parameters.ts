import { t } from 'elysia'
import {
  BalanceSheetFilterSchema,
  BillsSortSchema,
  CustomersFilterSchema,
  InvoiceItemsFilterSchema,
  InvoicesSortSchema,
  PassThroughQuerySchema,
  ProfitAndLossFilterSchema,
  SuppliersFilterSchema,
  TaxRatesFilterSchema,
} from './schemas'

export const ApplicationIdParamsSchema = t.String()

export const BalanceSheetFilterParamsSchema = BalanceSheetFilterSchema

export const BillsSortParamsSchema = BillsSortSchema

export const ConsumerIdParamsSchema = t.String()

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const CustomersFilterParamsSchema = CustomersFilterSchema

export const FieldsParamsSchema = t.Union([t.String(), t.Null()])

export const IdParamsSchema = t.String()

export const InvoiceItemsFilterParamsSchema = InvoiceItemsFilterSchema

export const InvoicesSortParamsSchema = InvoicesSortSchema

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const PassThroughParamsSchema = PassThroughQuerySchema

export const ProfitAndLossFilterParamsSchema = ProfitAndLossFilterSchema

export const RawParamsSchema = t.Boolean({ default: false })

export const ServiceIdParamsSchema = t.String()

export const SuppliersFilterParamsSchema = SuppliersFilterSchema

export const TaxRatesFilterParamsSchema = TaxRatesFilterSchema
