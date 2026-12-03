import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeAddressesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(DescribeAddressesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
