import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeArtifactRequestSchema, DescribeArtifactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeArtifactRouter = t.router({
  postXAmzTargetSageMakerDescribeArtifact: t.procedure
    .input(DescribeArtifactRequestSchema)
    .output(DescribeArtifactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
