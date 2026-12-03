import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteParametersRequestSchema, DeleteParametersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteParametersRouter = t.router({
  postXAmzTargetAmazonSSMDeleteParameters: t.procedure
    .input(DeleteParametersRequestSchema)
    .output(DeleteParametersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
