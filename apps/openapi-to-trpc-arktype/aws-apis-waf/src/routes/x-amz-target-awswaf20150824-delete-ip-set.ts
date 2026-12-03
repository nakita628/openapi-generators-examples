import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteIPSetRequestSchema, DeleteIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteIPSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteIPSet: t.procedure
    .input(DeleteIPSetRequestSchema)
    .output(DeleteIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
