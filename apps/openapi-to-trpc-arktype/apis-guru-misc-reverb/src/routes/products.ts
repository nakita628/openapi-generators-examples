import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProductsReviewsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putProductsReviewsId: t.procedure
    .input(
      type({
        id: 'string',
        'body?': type('string').describe('Content of the review'),
        'rating?': type('number.integer').describe('Rating from 1 to 5'),
        'title?': type('string').describe('Title for the review'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsSlugReviews: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProductsSlugReviews: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
