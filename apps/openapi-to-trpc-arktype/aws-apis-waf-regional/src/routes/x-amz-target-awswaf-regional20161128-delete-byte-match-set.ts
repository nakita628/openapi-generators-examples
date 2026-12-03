import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteByteMatchSetRequestSchema, DeleteByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteByteMatchSet: t.procedure
    .input(DeleteByteMatchSetRequestSchema)
    .output(DeleteByteMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
