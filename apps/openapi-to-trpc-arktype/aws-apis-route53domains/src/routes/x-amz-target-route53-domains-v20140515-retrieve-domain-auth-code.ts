import { initTRPC, TRPCError } from '@trpc/server'
import {
  RetrieveDomainAuthCodeRequestSchema,
  RetrieveDomainAuthCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCode: t.procedure
    .input(RetrieveDomainAuthCodeRequestSchema)
    .output(RetrieveDomainAuthCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
