import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocGenJobsSchema } from '../components'

const t = initTRPC.create()

export const docgenBatchJobsRouter = t.router({
  getDocgenBatchJobsBatchId: t.procedure
    .input(
      type({
        batch_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(DocGenJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
