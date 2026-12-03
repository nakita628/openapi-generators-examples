import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetricStreamNameSchema } from '../components'

const t = initTRPC.create()

export const ActionStopMetricStreamsRouter = t.router({
  getActionStopMetricStreams: t.procedure
    .input(
      type({
        Names: type(MetricStreamNameSchema).array(),
        Action: "'StopMetricStreams'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopMetricStreams: t.procedure
    .input(type({ Action: "'StopMetricStreams'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
