import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSegmentRequestSchema,
  CreateSegmentResponseSchema,
  DeleteSegmentResponseSchema,
  QuerySegmentsResponseSchema,
  UpdateSegmentRequestSchema,
  UpdateSegmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure.output(QuerySegmentsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSegments: t.procedure
    .input(CreateSegmentRequestSchema)
    .output(CreateSegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSegmentsId: t.procedure
    .input(UpdateSegmentRequestSchema)
    .output(UpdateSegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSegmentsId: t.procedure.output(DeleteSegmentResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
