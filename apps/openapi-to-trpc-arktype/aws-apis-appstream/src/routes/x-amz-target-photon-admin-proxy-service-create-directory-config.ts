import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDirectoryConfigRequestSchema,
  CreateDirectoryConfigResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfig: t.procedure
    .input(CreateDirectoryConfigRequestSchema)
    .output(CreateDirectoryConfigResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
