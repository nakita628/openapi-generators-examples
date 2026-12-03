import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalogPvtSkusellersSkuId: t.procedure
    .input(type({ skuId: 'string' }))
    .output(
      type(
        type({
          'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'SKU Binding ID.',
          ),
          'IsActive?': type('boolean').describe('Defines if the SKU binding is active.'),
          'LastUpdateDate?': type('string').describe(
            'Date when the SKU binding was updated for the last time, in UTC format.',
          ),
          'SalesPolicy?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Sales policy ID.'),
          'SellerId?': type('string').describe(
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          ),
          'SellerSkuId?': type('string').describe('SKU seller ID.'),
          'StockKeepingUnitId?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('SKU ID in the VTEX marketplace.'),
        }).describe('Object with information about an SKU Binding.'),
      )
        .array()
        .describe('Array containing objects with information about each SKU Binding.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
