import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeContextRequestSchema, DescribeContextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeContextRouter = t.router({
  postXAmzTargetSageMakerDescribeContext: t.procedure
    .input(DescribeContextRequestSchema)
    .output(DescribeContextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
