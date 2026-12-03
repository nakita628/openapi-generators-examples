import { initTRPC, TRPCError } from '@trpc/server'
import { PutImageRequestSchema, PutImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServicePutImageRouter = t.router({
  postXAmzTargetSpencerFrontendServicePutImage: t.procedure
    .input(PutImageRequestSchema)
    .output(PutImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
