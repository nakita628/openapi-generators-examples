import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterMailDomainRequestSchema,
  DeregisterMailDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeregisterMailDomainRouter = t.router({
  postXAmzTargetWorkMailServiceDeregisterMailDomain: t.procedure
    .input(DeregisterMailDomainRequestSchema)
    .output(DeregisterMailDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
