import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeProjectInputSchema, DescribeProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeProjectRouter = t.router({
  postXAmzTargetSageMakerDescribeProject: t.procedure
    .input(DescribeProjectInputSchema)
    .output(DescribeProjectOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
