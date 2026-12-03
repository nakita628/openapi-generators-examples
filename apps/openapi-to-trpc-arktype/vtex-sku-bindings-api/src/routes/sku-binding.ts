import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const skuBindingRouter = t.router({
  postSkuBindingPvtSkusellerActivateSellerIdSkuSellerId: t.procedure
    .input(type({ sellerId: 'string', skuSellerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerAdmin: t.procedure
    .input(
      type({
        'sellerId?': 'string',
        'skuId?': 'string',
        'sellerSkuId?': 'string',
        'isActive?': 'boolean',
        'size?': 'string',
      }),
    )
    .output(
      type({
        'IsActive?': type('boolean').describe('Defines if the SKU binding is active.'),
        'IsPersisted?': type('boolean').describe('Defines if the seller is persisted.'),
        'IsRemoved?': type('boolean').describe('Defines if the seller is removed.'),
        'RequestedUpdateDate?': type('string | null').describe(
          'Date when an SKU binding update was requested for the last time, in UTC format.',
        ),
        'SellerId?': type('string').describe(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
        'SellerStockKeepingUnitId?': type('string').describe("SKU ID in the seller's store."),
        'SkuSellerId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU Binding ID.'),
        'StockKeepingUnitId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the VTEX marketplace.'),
        'UpdateDate?': type('string').describe(
          'Date when the SKU binding was updated for the last time, in UTC format.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuId: t.procedure
    .input(type({ sellerId: 'string', sellerSkuId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerChangenotificationSkuId: t.procedure
    .input(type({ skuId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerId: t.procedure
    .input(type({ sellerId: 'string', skuSellerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerInsertion: t.procedure
    .input(
      type({
        IsActive: type('boolean').describe('Defines if the SKU binding is active.'),
        SellerId: type('string').describe(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
        SellerStockKeepingUnitId: type('string').describe('SKU seller ID.'),
        StockKeepingUnitId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the marketplace.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerListBysellerIdSellerId: t.procedure
    .input(type({ sellerId: 'string' }))
    .output(
      type(
        type({
          'FreightCommissionPercentage?': type('number | null').describe(
            'The percentage that must be filled in as agreed between the marketplace and the seller.',
          ),
          'IsActive?': type('boolean').describe('Defines if the SKU binding is active.'),
          'ProductCommissionPercentage?': type('number | null').describe(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
          'SellerId?': type('string').describe(
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          ),
          'SellerStockKeepingUnitId?': type('string').describe("SKU ID in the seller's store."),
          'StockKeepingUnitId?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('SKU ID in the marketplace.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerPagedSelleridSellerId: t.procedure
    .input(type({ page: 'string', size: 'string', sellerId: 'string' }))
    .output(
      type(
        type({
          'FreightCommissionPercentage?': type('number | null').describe(
            'The percentage that must be filled in as agreed between the marketplace and the seller.',
          ),
          'IsActive?': type('boolean').describe('Defines if the SKU binding is active.'),
          'ProductCommissionPercentage?': type('number | null').describe(
            'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          ),
          'SellerId?': type('string').describe(
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          ),
          'SellerStockKeepingUnitId?': type('string').describe("SKU ID in the seller's store."),
          'StockKeepingUnitId?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('SKU ID in the marketplace.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuId: t.procedure
    .input(type({ sellerId: 'string', sellerSkuId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSkuBindingPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(type({ sellerId: 'string', sellerSkuId: 'string' }))
    .output(
      type({
        IsActive: type('boolean').describe('Defines if the SKU binding is active.'),
        IsPersisted: type('boolean').describe('Defines if the seller is persisted.'),
        IsRemoved: type('boolean').describe('Defines if the seller is removed.'),
        RequestedUpdateDate: type('string | null').describe(
          'Date when an SKU binding update was requested for the last time, in UTC format.',
        ),
        SellerId: type('string').describe(
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        ),
        SellerStockKeepingUnitId: type('string').describe('SKU seller ID.'),
        SkuSellerId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "SKU ID in the seller's store.",
        ),
        StockKeepingUnitId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the VTEX marketplace.'),
        UpdateDate: type('string').describe(
          'Date when the SKU binding was updated for the last time, in UTC format.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSkuBindingPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(
      type({
        sellerId: 'string',
        sellerSkuId: 'string',
        StockKeepingUnitId: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SKU ID in the marketplace.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
