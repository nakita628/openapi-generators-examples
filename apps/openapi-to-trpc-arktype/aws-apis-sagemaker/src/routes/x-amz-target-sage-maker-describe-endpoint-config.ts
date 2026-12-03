import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEndpointConfigInputSchema,
  DescribeEndpointConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeEndpointConfigRouter = t.router({
  postXAmzTargetSageMakerDescribeEndpointConfig: t.procedure
    .input(DescribeEndpointConfigInputSchema)
    .output(DescribeEndpointConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
