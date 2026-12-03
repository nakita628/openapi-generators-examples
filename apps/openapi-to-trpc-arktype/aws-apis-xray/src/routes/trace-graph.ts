import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetTraceGraphResultSchema, TraceIdSchema } from '../components'

const t = initTRPC.create()

export const TraceGraphRouter = t.router({
  postTraceGraph: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        TraceIds: type(TraceIdSchema)
          .array()
          .describe('Trace IDs of requests for which to generate a service graph.'),
      }),
    )
    .output(GetTraceGraphResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
