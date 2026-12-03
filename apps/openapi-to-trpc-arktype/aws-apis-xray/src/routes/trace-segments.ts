import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PutTraceSegmentsResultSchema, TraceSegmentDocumentSchema } from '../components'

const t = initTRPC.create()

export const TraceSegmentsRouter = t.router({
  postTraceSegments: t.procedure
    .input(
      type({
        TraceSegmentDocuments: type(TraceSegmentDocumentSchema)
          .array()
          .describe(
            'A string containing a JSON document defining one or more segments or subsegments.',
          ),
      }),
    )
    .output(PutTraceSegmentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
