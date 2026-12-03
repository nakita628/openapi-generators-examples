import { initTRPC, TRPCError } from '@trpc/server'
import { StartProjectVersionRequestSchema, StartProjectVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceStartProjectVersion: t.procedure
    .input(StartProjectVersionRequestSchema)
    .output(StartProjectVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
