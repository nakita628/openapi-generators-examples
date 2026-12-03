import { initTRPC, TRPCError } from '@trpc/server'
import { DisableAddOnRequestSchema, DisableAddOnResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DisableAddOnRouter = t.router({
  postXAmzTargetLightsail20161128DisableAddOn: t.procedure
    .input(DisableAddOnRequestSchema)
    .output(DisableAddOnResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
