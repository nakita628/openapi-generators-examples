import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchGetTracesResultSchema, TraceIdSchema } from '../components'

const t = initTRPC.create()

export const TracesRouter = t.router({
  postTraces: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        TraceIds: type(TraceIdSchema)
          .array()
          .describe('Specify the trace IDs of requests for which to retrieve segments.'),
      }),
    )
    .output(BatchGetTracesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
