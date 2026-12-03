import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRegexMatchSetRequestSchema, CreateRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateRegexMatchSet: t.procedure
    .input(CreateRegexMatchSetRequestSchema)
    .output(CreateRegexMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
