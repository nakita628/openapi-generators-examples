import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const comparisonShoppingPagesRouter = t.router({
  getComparisonShoppingPages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getComparisonShoppingPagesFind: t.procedure
    .input(type({ 'id?': 'string', 'slug?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComparisonShoppingPagesId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getComparisonShoppingPagesIdListings: t.procedure
    .input(
      type({
        id: 'string',
        condition: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComparisonShoppingPagesIdReviews: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
