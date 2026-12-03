import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateReturnShippingLabelRequestSchema,
  CreateReturnShippingLabelResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabel: t.procedure
    .input(CreateReturnShippingLabelRequestSchema)
    .output(CreateReturnShippingLabelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
