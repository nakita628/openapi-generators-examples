import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dbaasServiceMetricsRouter = t.router({
  postDbaasServiceMetricsServiceName: t.procedure
    .input(
      type({
        'service-name': 'string',
        'period?': type("'hour' | 'week' | 'year' | 'month' | 'day'").describe(
          'Metrics time period (default: hour)',
        ),
      }),
    )
    .output(type({ 'metrics?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
