import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateCustomDomainRequestSchema,
  AssociateCustomDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerAssociateCustomDomainRouter = t.router({
  postXAmzTargetAppRunnerAssociateCustomDomain: t.procedure
    .input(AssociateCustomDomainRequestSchema)
    .output(AssociateCustomDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
