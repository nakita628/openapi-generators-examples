import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CodeReviewSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const codereviewsRouter = t.router({
  postCodereviewsProjectId: t.procedure
    .input(
      type({
        'project-id': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        base: 'string',
        'external-id': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'review-url?': 'string',
        'callback-url?': 'string',
        'callback-secret?': 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCodereviewsReviewId: t.procedure
    .input(type({ 'review-id': 'string' }))
    .output(type(CodeReviewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
