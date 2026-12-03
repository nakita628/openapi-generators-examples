import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const shopsRouter = t.router({
  getShopsIdStorefronts: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShopsShopIdShippingProfiles: t.procedure.input(type({ shop_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShopsSlug: t.procedure
    .input(type({ slug: 'string', 'include_listing_count?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShopsSlugFeedback: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShopsSlugFeedbackBuyer: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShopsSlugFeedbackSeller: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
