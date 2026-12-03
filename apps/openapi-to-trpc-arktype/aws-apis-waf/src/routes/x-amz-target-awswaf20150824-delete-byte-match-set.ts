import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteByteMatchSetRequestSchema, DeleteByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteByteMatchSet: t.procedure
    .input(DeleteByteMatchSetRequestSchema)
    .output(DeleteByteMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
