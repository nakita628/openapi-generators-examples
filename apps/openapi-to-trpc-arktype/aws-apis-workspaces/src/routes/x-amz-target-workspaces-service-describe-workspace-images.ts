import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeWorkspaceImagesRequestSchema,
  DescribeWorkspaceImagesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceImagesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceImages: t.procedure
    .input(DescribeWorkspaceImagesRequestSchema)
    .output(DescribeWorkspaceImagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
