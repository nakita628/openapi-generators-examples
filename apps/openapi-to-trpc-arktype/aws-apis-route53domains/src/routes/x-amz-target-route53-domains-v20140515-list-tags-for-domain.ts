import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForDomainRequestSchema, ListTagsForDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ListTagsForDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ListTagsForDomain: t.procedure
    .input(ListTagsForDomainRequestSchema)
    .output(ListTagsForDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
