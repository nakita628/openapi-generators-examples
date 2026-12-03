import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeHubRequestSchema, DescribeHubResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeHubRouter = t.router({
  postXAmzTargetSageMakerDescribeHub: t.procedure
    .input(DescribeHubRequestSchema)
    .output(DescribeHubResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
