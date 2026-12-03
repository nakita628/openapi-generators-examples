import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTagsForDomainRequestSchema, UpdateTagsForDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515UpdateTagsForDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515UpdateTagsForDomain: t.procedure
    .input(UpdateTagsForDomainRequestSchema)
    .output(UpdateTagsForDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
