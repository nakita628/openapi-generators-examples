import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteClientBrandingRequestSchema, DeleteClientBrandingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteClientBrandingRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteClientBranding: t.procedure
    .input(DeleteClientBrandingRequestSchema)
    .output(DeleteClientBrandingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
