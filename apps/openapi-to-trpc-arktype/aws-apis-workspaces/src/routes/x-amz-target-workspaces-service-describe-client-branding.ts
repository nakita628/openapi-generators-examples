import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeClientBrandingRequestSchema,
  DescribeClientBrandingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeClientBrandingRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeClientBranding: t.procedure
    .input(DescribeClientBrandingRequestSchema)
    .output(DescribeClientBrandingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
