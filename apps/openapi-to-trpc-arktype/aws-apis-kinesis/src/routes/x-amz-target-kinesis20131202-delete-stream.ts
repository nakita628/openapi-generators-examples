import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteStreamInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DeleteStreamRouter = t.router({
  postXAmzTargetKinesis20131202DeleteStream: t.procedure
    .input(DeleteStreamInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
