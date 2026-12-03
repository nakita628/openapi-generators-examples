import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviewsAnime: t.procedure
    .input(type({ 'page?': 'number.integer', 'preliminary?': 'boolean', 'spoilers?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsManga: t.procedure
    .input(type({ 'page?': 'number.integer', 'preliminary?': 'boolean', 'spoilers?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
