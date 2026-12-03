import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ShuttleRunSchema, ShuttleRunsSchema } from '../components'

const t = initTRPC.create()

export const shuttleRunsRouter = t.router({
  getShuttleRuns: t.procedure
    .input(
      type({
        job_id: 'string',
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
    .output(ShuttleRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleRunsShuttleRunId: t.procedure
    .input(type({ shuttle_run_id: 'string' }))
    .output(ShuttleRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
