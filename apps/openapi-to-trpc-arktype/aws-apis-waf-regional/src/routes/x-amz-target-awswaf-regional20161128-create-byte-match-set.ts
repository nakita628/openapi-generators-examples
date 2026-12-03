import { initTRPC, TRPCError } from '@trpc/server'
import { CreateByteMatchSetRequestSchema, CreateByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateByteMatchSet: t.procedure
    .input(CreateByteMatchSetRequestSchema)
    .output(CreateByteMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
