import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDomainNameserversRequestSchema,
  UpdateDomainNameserversResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515UpdateDomainNameserversRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515UpdateDomainNameservers: t.procedure
    .input(UpdateDomainNameserversRequestSchema)
    .output(UpdateDomainNameserversResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
