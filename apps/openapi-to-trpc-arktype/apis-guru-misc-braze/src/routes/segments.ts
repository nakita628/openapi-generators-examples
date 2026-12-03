import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegmentsDataSeries: t.procedure
    .input(type({ 'segment_id?': 'string', 'length?': 'string', 'ending_at?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsDetails: t.procedure.input(type({ 'segment_id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSegmentsList: t.procedure
    .input(type({ 'page?': 'string', 'sort_direction?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
