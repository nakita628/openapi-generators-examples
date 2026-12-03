import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTagsRequestSchema, DescribeTagsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeTagsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeTags: t.procedure
    .input(DescribeTagsRequestSchema)
    .output(DescribeTagsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
