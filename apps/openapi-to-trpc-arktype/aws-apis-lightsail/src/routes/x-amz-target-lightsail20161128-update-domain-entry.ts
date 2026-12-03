import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDomainEntryRequestSchema, UpdateDomainEntryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateDomainEntryRouter = t.router({
  postXAmzTargetLightsail20161128UpdateDomainEntry: t.procedure
    .input(UpdateDomainEntryRequestSchema)
    .output(UpdateDomainEntryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
