import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteStudioInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDeleteStudioRouter = t.router({
  postXAmzTargetElasticMapReduceDeleteStudio: t.procedure
    .input(DeleteStudioInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
