import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeOrderableReplicationInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances: t.procedure
    .input(type({ 'MaxRecords?': 'string', 'Marker?': 'string' }))
    .output(DescribeOrderableReplicationInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
