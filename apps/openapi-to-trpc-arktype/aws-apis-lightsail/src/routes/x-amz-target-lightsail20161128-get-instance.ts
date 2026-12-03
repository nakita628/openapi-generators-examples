import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstanceRequestSchema, GetInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceRouter = t.router({
  postXAmzTargetLightsail20161128GetInstance: t.procedure
    .input(GetInstanceRequestSchema)
    .output(GetInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
