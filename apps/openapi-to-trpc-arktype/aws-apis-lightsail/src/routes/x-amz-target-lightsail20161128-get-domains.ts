import { initTRPC, TRPCError } from '@trpc/server'
import { GetDomainsRequestSchema, GetDomainsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDomainsRouter = t.router({
  postXAmzTargetLightsail20161128GetDomains: t.procedure
    .input(GetDomainsRequestSchema)
    .output(GetDomainsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
