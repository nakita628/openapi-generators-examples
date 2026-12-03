import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeElasticIpsRequestSchema, DescribeElasticIpsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeElasticIpsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeElasticIps: t.procedure
    .input(DescribeElasticIpsRequestSchema)
    .output(DescribeElasticIpsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
