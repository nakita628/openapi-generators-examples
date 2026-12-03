import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeReturnShippingLabelRequestSchema,
  DescribeReturnShippingLabelResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelRouter =
  t.router({
    postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabel: t.procedure
      .input(DescribeReturnShippingLabelRequestSchema)
      .output(DescribeReturnShippingLabelResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
