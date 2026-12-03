import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServicePipelineInputSchema, UpdateServicePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServicePipelineRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServicePipeline: t.procedure
    .input(UpdateServicePipelineInputSchema)
    .output(UpdateServicePipelineOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
