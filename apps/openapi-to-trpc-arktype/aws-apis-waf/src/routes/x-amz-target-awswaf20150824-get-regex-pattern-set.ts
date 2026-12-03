import { initTRPC, TRPCError } from '@trpc/server'
import { GetRegexPatternSetRequestSchema, GetRegexPatternSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRegexPatternSet: t.procedure
    .input(GetRegexPatternSetRequestSchema)
    .output(GetRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
