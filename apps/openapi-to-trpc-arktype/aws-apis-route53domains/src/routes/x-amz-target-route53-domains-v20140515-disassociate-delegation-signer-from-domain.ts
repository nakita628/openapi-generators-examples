import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateDelegationSignerFromDomainRequestSchema,
  DisassociateDelegationSignerFromDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainRouter =
  t.router({
    postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomain: t.procedure
      .input(DisassociateDelegationSignerFromDomainRequestSchema)
      .output(DisassociateDelegationSignerFromDomainResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
