import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeProvisioningParametersInputSchema,
  DescribeProvisioningParametersOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParameters: t.procedure
    .input(DescribeProvisioningParametersInputSchema)
    .output(DescribeProvisioningParametersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
