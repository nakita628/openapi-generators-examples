import { t } from 'elysia'
import {
  ChangeOrderListRequestSchema,
  ChangeOrderRequestSchema,
  ChangeUserColumnNameRequestSchema,
  ClearMerchantOrderInfoListRequestSchema,
  GetChannelCatalogProductInfoListRequestSchema,
  MapBeezUPColumnRequestSchema,
  OrderInvoiceDesignSettingsSchema,
  OrderListRequestSchema,
  ReportByDayRequestSchema,
  SetMerchantOrderInfoListRequestSchema,
  SetMerchantOrderInfoRequestSchema,
} from './schemas'

export const OptimiseByCategoryRequestRequestBodySchema = t.Array(
  t.String({
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  }),
  {
    minItems: 1,
    maxItems: 1,
    uniqueItems: true,
    example: ['a2d38563-50f0-43f1-be2b-b16e7ec4f007'],
  },
)

export const ChangeOrderListRequestRequestBodySchema = ChangeOrderListRequestSchema

export const ChangeOrderRequestRequestBodySchema = ChangeOrderRequestSchema

export const ChangeUserColumnNameRequestRequestBodySchema = ChangeUserColumnNameRequestSchema

export const ClearMerchantOrderInfoListRequestRequestBodySchema =
  ClearMerchantOrderInfoListRequestSchema

export const GetChannelCatalogProductInfoListRequestRequestBodySchema =
  GetChannelCatalogProductInfoListRequestSchema

export const MapBeezUPColumnRequestRequestBodySchema = MapBeezUPColumnRequestSchema

export const OrderInvoiceDesignSettingsRequestBodySchema = OrderInvoiceDesignSettingsSchema

export const OrderListRequestRequestBodySchema = OrderListRequestSchema

export const ReportByDayRequestRequestBodySchema = ReportByDayRequestSchema

export const SetMerchantOrderInfoListRequestRequestBodySchema =
  SetMerchantOrderInfoListRequestSchema

export const SetMerchantOrderInfoRequestRequestBodySchema = SetMerchantOrderInfoRequestSchema
