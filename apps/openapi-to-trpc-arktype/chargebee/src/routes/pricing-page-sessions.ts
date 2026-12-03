import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PricingPageSessionSchema } from '../components'

const t = initTRPC.create()

export const pricingPageSessionsRouter = t.router({
  postPricingPageSessionsCreateForExistingSubscription: t.procedure
    .output(
      type({
        pricing_page_session: PricingPageSessionSchema.describe(
          'Resource object representing pricing_page_session\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPricingPageSessionsCreateForNewSubscription: t.procedure
    .output(
      type({
        pricing_page_session: PricingPageSessionSchema.describe(
          'Resource object representing pricing_page_session\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
