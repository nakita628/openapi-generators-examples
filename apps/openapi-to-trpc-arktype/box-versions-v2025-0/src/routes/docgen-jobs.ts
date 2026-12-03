import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocGenJobSchema, DocGenJobsFullSchema } from '../components'

const t = initTRPC.create()

export const docgenJobsRouter = t.router({
  getDocgenJobsJobId: t.procedure
    .input(type({ job_id: 'string' }))
    .output(DocGenJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocgenJobs: t.procedure
    .input(
      type({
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
    .output(DocGenJobsFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
