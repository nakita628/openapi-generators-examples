import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCustomRoutingAcceleratorAttributesRequestSchema,
  DescribeCustomRoutingAcceleratorAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributes: t.procedure
      .input(DescribeCustomRoutingAcceleratorAttributesRequestSchema)
      .output(DescribeCustomRoutingAcceleratorAttributesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
