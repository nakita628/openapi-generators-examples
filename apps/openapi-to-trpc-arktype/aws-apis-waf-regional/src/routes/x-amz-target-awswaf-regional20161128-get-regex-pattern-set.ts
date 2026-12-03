import { initTRPC, TRPCError } from '@trpc/server'
import { GetRegexPatternSetRequestSchema, GetRegexPatternSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRegexPatternSet: t.procedure
    .input(GetRegexPatternSetRequestSchema)
    .output(GetRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
