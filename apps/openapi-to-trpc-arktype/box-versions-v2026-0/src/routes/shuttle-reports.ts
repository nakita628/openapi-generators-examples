import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShuttleReportCreateRequestSchema,
  ShuttleReportSchema,
  ShuttleReportsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleReportsRouter = t.router({
  getShuttleReports: t.procedure
    .input(
      type({
        run_id: 'string',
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
    .output(ShuttleReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleReports: t.procedure
    .input(ShuttleReportCreateRequestSchema)
    .output(ShuttleReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleReportsShuttleReportId: t.procedure
    .input(type({ shuttle_report_id: 'string' }))
    .output(ShuttleReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
