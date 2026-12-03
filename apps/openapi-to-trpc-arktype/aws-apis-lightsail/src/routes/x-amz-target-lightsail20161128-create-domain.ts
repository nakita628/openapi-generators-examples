import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDomainRequestSchema, CreateDomainResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDomainRouter = t.router({
  postXAmzTargetLightsail20161128CreateDomain: t.procedure
    .input(CreateDomainRequestSchema)
    .output(CreateDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
