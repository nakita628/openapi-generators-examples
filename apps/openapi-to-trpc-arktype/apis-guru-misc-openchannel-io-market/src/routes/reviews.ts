import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviews: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviews: t.procedure
    .input(
      type({
        appId: 'string',
        userId: 'string',
        'userAccountId?': 'string',
        headline: 'string',
        rating: 'number.integer >= 0 & number.integer <= 500',
        description: 'string',
        'type?': 'string',
        'mustOwnApp?': 'boolean',
        'autoApprove?': 'boolean',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsReviewId: t.procedure.input(type({ reviewId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReviewsReviewId: t.procedure
    .input(
      type({
        reviewId: 'string',
        userId: 'string',
        userAccountId: 'string',
        headline: 'string',
        rating: 'number.integer >= 0 & number.integer <= 500',
        description: 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewsReviewId: t.procedure
    .input(type({ reviewId: 'string', userId: 'string', 'userAccountId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReviewsReviewId: t.procedure
    .input(
      type({
        reviewId: 'string',
        userId: 'string',
        'userAccountId?': 'string',
        'headline?': 'string',
        'rating?': 'number.integer >= 0 & number.integer <= 500',
        'description?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
