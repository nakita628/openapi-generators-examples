import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTagsForDomainRequestSchema, DeleteTagsForDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DeleteTagsForDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomain: t.procedure
    .input(DeleteTagsForDomainRequestSchema)
    .output(DeleteTagsForDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
