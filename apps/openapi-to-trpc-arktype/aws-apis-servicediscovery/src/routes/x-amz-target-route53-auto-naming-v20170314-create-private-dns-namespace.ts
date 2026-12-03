import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePrivateDnsNamespaceRequestSchema,
  CreatePrivateDnsNamespaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespace: t.procedure
    .input(CreatePrivateDnsNamespaceRequestSchema)
    .output(CreatePrivateDnsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
