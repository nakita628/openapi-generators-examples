import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeSessionsRequestSchema, DescribeSessionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeSessionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeSessions: t.procedure
    .input(DescribeSessionsRequestSchema)
    .output(DescribeSessionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
