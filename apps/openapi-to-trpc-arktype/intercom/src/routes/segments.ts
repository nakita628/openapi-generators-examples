import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SegmentListSchema, SegmentSchema } from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(type({ 'include_count?': 'boolean', 'type?': 'string' }))
    .output(SegmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsSegmentId: t.procedure
    .input(type({ segment_id: 'string', 'include_count?': 'boolean' }))
    .output(SegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
