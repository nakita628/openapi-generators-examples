import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetMetricWidgetImageRouter = t.router({
  getActionGetMetricWidgetImage: t.procedure
    .input(
      type({
        MetricWidget: 'string',
        'OutputFormat?': 'string',
        Action: "'GetMetricWidgetImage'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMetricWidgetImage: t.procedure
    .input(type({ Action: "'GetMetricWidgetImage'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
