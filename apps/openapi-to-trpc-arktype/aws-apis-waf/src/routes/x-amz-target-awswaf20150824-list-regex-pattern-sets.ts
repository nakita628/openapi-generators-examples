import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListRegexPatternSetsRequestSchema,
  ListRegexPatternSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListRegexPatternSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListRegexPatternSets: t.procedure
    .input(ListRegexPatternSetsRequestSchema)
    .output(ListRegexPatternSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
