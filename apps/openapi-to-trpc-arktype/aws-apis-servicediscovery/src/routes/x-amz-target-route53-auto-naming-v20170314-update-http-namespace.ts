import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateHttpNamespaceRequestSchema, UpdateHttpNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespace: t.procedure
    .input(UpdateHttpNamespaceRequestSchema)
    .output(UpdateHttpNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
