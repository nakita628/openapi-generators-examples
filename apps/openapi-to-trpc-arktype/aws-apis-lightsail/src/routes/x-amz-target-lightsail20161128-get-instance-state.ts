import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstanceStateRequestSchema, GetInstanceStateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceStateRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceState: t.procedure
    .input(GetInstanceStateRequestSchema)
    .output(GetInstanceStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
