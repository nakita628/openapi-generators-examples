import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeExperimentRequestSchema, DescribeExperimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeExperimentRouter = t.router({
  postXAmzTargetSageMakerDescribeExperiment: t.procedure
    .input(DescribeExperimentRequestSchema)
    .output(DescribeExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
