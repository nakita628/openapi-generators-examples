import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceRequestSchema, UntagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UntagResourceRouter = t.router({
  postXAmzTargetLightsail20161128UntagResource: t.procedure
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
