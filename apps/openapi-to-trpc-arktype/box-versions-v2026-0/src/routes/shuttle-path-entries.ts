import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ShuttlePathEntriesSchema } from '../components'

const t = initTRPC.create()

export const shuttlePathEntriesRouter = t.router({
  getShuttlePathEntries: t.procedure
    .input(
      type({
        job_id: 'string',
        side: "'source' | 'target'",
        'path?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'path_id?': 'string',
        'account_email?': 'string',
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
    .output(ShuttlePathEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
