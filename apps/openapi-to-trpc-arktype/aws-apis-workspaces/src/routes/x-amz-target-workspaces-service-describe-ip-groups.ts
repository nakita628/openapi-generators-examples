import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeIpGroupsRequestSchema, DescribeIpGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeIpGroupsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeIpGroups: t.procedure
    .input(DescribeIpGroupsRequestSchema)
    .output(DescribeIpGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
