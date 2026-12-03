import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Sku2Schema } from '../components'

const t = initTRPC.create()

export const offerManagerRouter = t.router({
  getOfferManagerPvtOffers: t.procedure
    .input(
      type({
        'sort?': 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'fq?': 'string',
        accountName: 'string',
        environment: 'string',
      }),
    )
    .output(
      type(
        type({
          BrandId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
          ),
          CategoryId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
          ),
          LastModified: type('string').describe('Last date the offer was modified.'),
          ProductId: type('string').describe(
            "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
          ),
          ProductName: type('string').describe("Name of the offer's product."),
          Skus: type(Sku2Schema).array().describe('Array of SKUs in the offer.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferManagerPvtProductProductId: t.procedure
    .input(type({ accountName: 'string', environment: 'string', productId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferManagerPvtProductProductIdSkuSkuId: t.procedure
    .input(
      type({ accountName: 'string', environment: 'string', productId: 'string', skuId: 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
