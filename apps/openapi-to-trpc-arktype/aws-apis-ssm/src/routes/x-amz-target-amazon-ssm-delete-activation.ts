import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteActivationRequestSchema, DeleteActivationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteActivationRouter = t.router({
  postXAmzTargetAmazonSSMDeleteActivation: t.procedure
    .input(DeleteActivationRequestSchema)
    .output(DeleteActivationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
