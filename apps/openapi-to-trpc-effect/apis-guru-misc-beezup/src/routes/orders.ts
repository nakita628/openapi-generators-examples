import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          changeOrders: Schema.Array(ChangeOrderListRequestItemSchema).annotate({
            description: 'The change order operations',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesChangeOrdersChangeOrderType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          changeOrderType: Schema.String,
          changeOrders: Schema.Array(ChangeOrderListRequestItemV2Schema).annotate({
            description: 'The change order operations',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesClearMerchantOrderInfos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          orders: Schema.Array(OrderIdentifierSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique())
            .annotate({
              jsonSchemaExamples: [
                [
                  { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
                  { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
                  { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
                ],
              ],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesSetMerchantOrderInfos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
          order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
          orders: Schema.Array(SetMerchantOrderInfoListRequestItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique())
            .annotate({
              jsonSchemaExamples: [
                [
                  {
                    accountId: '1234',
                    beezUPOrderId: '8D47FF1427A26B064ca98e95f644361ada5a5be0bbb3b53',
                    marketplaceTechnicalCode: 'Amazon',
                    order_MerchantOrderId: 'BX1234',
                  },
                  {
                    accountId: '5678',
                    beezUPOrderId: '8D47FF149F213D055f26e3c413e4c9ba5c5cfda460547a4',
                    marketplaceTechnicalCode: 'Amazon',
                    order_MerchantOrderId: 'BX5678',
                  },
                  {
                    accountId: '9876',
                    beezUPOrderId: '8D47FF150217B60bdec05ab61c445d1a59e3da050b52823',
                    marketplaceTechnicalCode: 'Ebay',
                    order_MerchantOrderId: 'BX9876',
                  },
                ],
              ],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3Harvest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3ListFull: t.procedure
    .input(Schema.toStandardSchemaV1(OrderListRequestSchema))
    .output(Schema.toStandardSchemaV1(OrderListFullWithLinksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3ListLight: t.procedure
    .input(Schema.toStandardSchemaV1(OrderListRequestSchema))
    .output(Schema.toStandardSchemaV1(OrderListLightWithLinksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3LovOrderManagementReadyMarketplaceBusinessCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ storeIds: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OMReadyMarketplaceBusinessCodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3Status: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ storeIds: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSynchronizationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdHarvest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          marketplaceOrderId: Schema.optionalKey(Schema.String),
          beezUPOrderId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderWithLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
          testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceTechnicalCode: Schema.String,
            accountId: Schema.Number.check(Schema.isInt32()),
            beezUPOrderId: Schema.String.check(Schema.isUUID()),
            orderChangeExecutionUUID: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ChangeOrderReportingSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
          testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
          order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
          order_MerchantOrderId: OrderMerchantOrderIdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.Number.check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
          changeOrderType: Schema.String,
          userName: Schema.String,
          testMode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ChangeOrderRequestSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
