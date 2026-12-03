import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdvancedAuctionItemsSchema,
  AdvancedAuctionItemsSubmitRecordSchema,
  AdvancedAuctionKeySchema,
  AdvancedAuctionProcessedItemsSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const advancedAuctionRouter = t.router({
  postAdvancedAuctionItemsGet: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        catalog_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Catalog id pertaining to the retail item',
        ),
        items: type(type(AdvancedAuctionKeySchema).array())
          .and(type('1 <= unknown[] <= 10000'))
          .describe('A list of retail catalog items to fetch bid options for'),
      }),
    )
    .output(AdvancedAuctionItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvancedAuctionItemsSubmit: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        catalog_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Catalog id pertaining to all items',
        ),
        items: type(type(AdvancedAuctionItemsSubmitRecordSchema).array())
          .and(type('1 <= unknown[] <= 10000'))
          .describe('Array of item bid option operations'),
      }),
    )
    .output(AdvancedAuctionProcessedItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
