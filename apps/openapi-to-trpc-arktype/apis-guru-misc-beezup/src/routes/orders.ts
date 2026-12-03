import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSynchronizationListSchema,
  BatchOrderOperationResponseSchema,
  ChangeOrderListRequestItemSchema,
  ChangeOrderListRequestItemV2Schema,
  ChangeOrderReportingSchema,
  ChangeOrderRequestSchema,
  OMReadyMarketplaceBusinessCodeResponseSchema,
  OrderHistorySchema,
  OrderIdentifierSchema,
  OrderListFullWithLinksSchema,
  OrderListLightWithLinksSchema,
  OrderListRequestSchema,
  OrderMerchantECommerceSoftwareNameSchema,
  OrderMerchantECommerceSoftwareVersionSchema,
  OrderMerchantOrderIdSchema,
  OrderWithLinksSchema,
  SetMerchantOrderInfoListRequestItemSchema,
} from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  postOrdersV3BatchesChangeOrders: t.procedure
    .input(
      type({
        userName: 'string',
        'testMode?': 'boolean',
        changeOrders: type(ChangeOrderListRequestItemSchema)
          .array()
          .describe('The change order operations'),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesChangeOrdersChangeOrderType: t.procedure
    .input(
      type({
        userName: 'string',
        'testMode?': 'boolean',
        changeOrderType: 'string',
        changeOrders: type(ChangeOrderListRequestItemV2Schema)
          .array()
          .describe('The change order operations'),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesClearMerchantOrderInfos: t.procedure
    .input(
      type({
        'testMode?': 'boolean',
        orders: type(type(OrderIdentifierSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesSetMerchantOrderInfos: t.procedure
    .input(
      type({
        'testMode?': 'boolean',
        order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
        order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
        orders: type(type(SetMerchantOrderInfoListRequestItemSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3Harvest: t.procedure.input(type({ 'storeId?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrdersV3ListFull: t.procedure
    .input(OrderListRequestSchema)
    .output(OrderListFullWithLinksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3ListLight: t.procedure
    .input(OrderListRequestSchema)
    .output(OrderListLightWithLinksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3LovOrderManagementReadyMarketplaceBusinessCode: t.procedure
    .input(type({ 'storeIds?': 'string[]' }))
    .output(OMReadyMarketplaceBusinessCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3Status: t.procedure
    .input(type({ 'storeIds?': 'string[]' }))
    .output(AccountSynchronizationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdHarvest: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'marketplaceOrderId?': 'string',
        'beezUPOrderId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
      }),
    )
    .output(OrderWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
        'testMode?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
      }),
    )
    .output(OrderHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID:
    t.procedure
      .input(
        type({
          marketplaceTechnicalCode: 'string',
          accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          beezUPOrderId: 'string.uuid',
          orderChangeExecutionUUID: 'string',
        }),
      )
      .output(ChangeOrderReportingSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
        'testMode?': 'boolean',
        order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
        order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
        order_MerchantOrderId: OrderMerchantOrderIdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType: t.procedure
    .input(
      type({
        marketplaceTechnicalCode: 'string',
        accountId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        beezUPOrderId: 'string.uuid',
        changeOrderType: 'string',
        userName: 'string',
        'testMode?': 'boolean',
        body: ChangeOrderRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
