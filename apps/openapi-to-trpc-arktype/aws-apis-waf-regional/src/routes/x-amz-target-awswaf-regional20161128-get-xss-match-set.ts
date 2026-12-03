import { initTRPC, TRPCError } from '@trpc/server'
import { GetXssMatchSetRequestSchema, GetXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetXssMatchSet: t.procedure
    .input(GetXssMatchSetRequestSchema)
    .output(GetXssMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
