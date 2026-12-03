import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetricStreamNameSchema } from '../components'

const t = initTRPC.create()

export const ActionStartMetricStreamsRouter = t.router({
  getActionStartMetricStreams: t.procedure
    .input(
      type({
        Names: type(MetricStreamNameSchema).array(),
        Action: "'StartMetricStreams'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMetricStreams: t.procedure
    .input(type({ Action: "'StartMetricStreams'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
