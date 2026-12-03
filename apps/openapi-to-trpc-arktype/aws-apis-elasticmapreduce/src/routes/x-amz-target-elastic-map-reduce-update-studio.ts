import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateStudioInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceUpdateStudioRouter = t.router({
  postXAmzTargetElasticMapReduceUpdateStudio: t.procedure
    .input(UpdateStudioInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
