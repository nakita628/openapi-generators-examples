import { initTRPC, TRPCError } from '@trpc/server'
import { CreateStudioInputSchema, CreateStudioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceCreateStudioRouter = t.router({
  postXAmzTargetElasticMapReduceCreateStudio: t.procedure
    .input(CreateStudioInputSchema)
    .output(CreateStudioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
