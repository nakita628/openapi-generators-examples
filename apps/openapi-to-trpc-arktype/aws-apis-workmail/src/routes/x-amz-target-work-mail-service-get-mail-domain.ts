import { initTRPC, TRPCError } from '@trpc/server'
import { GetMailDomainRequestSchema, GetMailDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetMailDomainRouter = t.router({
  postXAmzTargetWorkMailServiceGetMailDomain: t.procedure
    .input(GetMailDomainRequestSchema)
    .output(GetMailDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
