import { initTRPC, TRPCError } from '@trpc/server'
import { StopProjectVersionRequestSchema, StopProjectVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStopProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceStopProjectVersion: t.procedure
    .input(StopProjectVersionRequestSchema)
    .output(StopProjectVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
