import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAccountRequestSchema, DescribeAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeAccount: t.procedure
    .input(DescribeAccountRequestSchema)
    .output(DescribeAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
