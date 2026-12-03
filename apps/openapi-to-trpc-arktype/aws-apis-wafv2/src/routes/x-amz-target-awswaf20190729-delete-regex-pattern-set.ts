import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteRegexPatternSet: t.procedure
    .input(DeleteRegexPatternSetRequestSchema)
    .output(DeleteRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
