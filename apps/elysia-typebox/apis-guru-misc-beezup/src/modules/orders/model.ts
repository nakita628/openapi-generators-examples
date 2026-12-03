import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  ChangeOrderListV3Query: t.Object({
    userName: t.String(),
    testMode: t.Optional(t.Boolean({ default: 'false' })),
  }),
  ChangeOrderListV2Params: t.Object({ changeOrderType: t.String() }),
  ChangeOrderListV2Query: t.Object({
    userName: t.String(),
    testMode: t.Optional(t.Boolean({ default: 'false' })),
  }),
  ClearMerchantOrderInfoListV3Query: t.Object({
    testMode: t.Optional(t.Boolean({ default: 'false' })),
  }),
  SetMerchantOrderInfoListV3Query: t.Object({
    testMode: t.Optional(t.Boolean({ default: 'false' })),
  }),
  HarvestAllV3Query: t.Object({ storeId: t.Optional(t.String()) }),
  GetOrderListFullV3Headers: t.Object({ 'accept-encoding': t.String() }),
  GetOrderManagementReadyMarketplaceBusinessCodeQuery: t.Object({
    storeIds: t.Optional(t.Array(t.String())),
  }),
  GetOrderManagementReadyMarketplaceBusinessCodeHeaders: t.Object({
    'accept-language': t.Optional(t.ArrayQuery(t.String())),
  }),
  GetMarketplaceAccountsSynchronizationV3Query: t.Object({
    storeIds: t.Optional(t.Array(t.String())),
  }),
  GetMarketplaceAccountsSynchronizationV3Headers: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  HarvestAccountParams: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  HarvestAccountQuery: t.Object({
    marketplaceOrderId: t.Optional(t.String()),
    beezUPOrderId: t.Optional(t.String()),
  }),
  GetOrderV3Params: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    beezUPOrderId: t.String({ format: 'uuid' }),
  }),
  GetOrderV3Headers: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  HeadOrderV3Params: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    beezUPOrderId: t.String({ format: 'uuid' }),
  }),
  HeadOrderV3Headers: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  ClearMerchantOrderInfoV3Params: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    beezUPOrderId: t.String({ format: 'uuid' }),
  }),
  ClearMerchantOrderInfoV3Query: t.Object({
    testMode: t.Optional(t.Boolean({ default: 'false' })),
  }),
  HarvestOrderV3Params: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    beezUPOrderId: t.String({ format: 'uuid' }),
  }),
  GetOrderHistoryV3Params: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    beezUPOrderId: t.String({ format: 'uuid' }),
  }),
  GetOrderChangeReportingV3Params: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    beezUPOrderId: t.String({ format: 'uuid' }),
    orderChangeExecutionUUID: t.String(),
  }),
  SetMerchantOrderInfoV3Params: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    beezUPOrderId: t.String({ format: 'uuid' }),
  }),
  SetMerchantOrderInfoV3Query: t.Object({ testMode: t.Optional(t.Boolean({ default: 'false' })) }),
  ChangeOrderV3Params: t.Object({
    marketplaceTechnicalCode: t.String(),
    accountId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    beezUPOrderId: t.String({ format: 'uuid' }),
    changeOrderType: t.String(),
  }),
  ChangeOrderV3Query: t.Object({
    userName: t.String(),
    testMode: t.Optional(t.Boolean({ default: 'false' })),
  }),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
