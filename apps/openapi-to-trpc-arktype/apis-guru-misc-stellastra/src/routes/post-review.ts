import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const postReviewRouter = t.router({
  postPostReview: t.procedure
    .input(
      type({
        user_email: type('string').describe(
          "User's email must exist and must not use a professional domain (I.E., not from a free service).",
        ),
        'user_name?': 'string',
        rating: '1 | 2 | 3 | 4 | 5',
      }),
    )
    .output(type({ 'data?': 'string' }).describe(''))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
