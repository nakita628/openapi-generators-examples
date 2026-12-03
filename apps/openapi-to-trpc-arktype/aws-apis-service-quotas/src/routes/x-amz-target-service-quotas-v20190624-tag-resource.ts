import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624TagResourceRouter = t.router({
  postXAmzTargetServiceQuotasV20190624TagResource: t.procedure
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
