import { initTRPC, TRPCError } from '@trpc/server'
import { GetXssMatchSetRequestSchema, GetXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetXssMatchSet: t.procedure
    .input(GetXssMatchSetRequestSchema)
    .output(GetXssMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
