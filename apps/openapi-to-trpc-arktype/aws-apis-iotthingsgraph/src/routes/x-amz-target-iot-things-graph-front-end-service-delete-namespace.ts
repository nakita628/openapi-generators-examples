import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNamespaceRequestSchema, DeleteNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespace: t.procedure
    .input(DeleteNamespaceRequestSchema)
    .output(DeleteNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
