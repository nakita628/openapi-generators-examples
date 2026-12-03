import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDomainRequestSchema, DeleteDomainResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDomainRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDomain: t.procedure
    .input(DeleteDomainRequestSchema)
    .output(DeleteDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
