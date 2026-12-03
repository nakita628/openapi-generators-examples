import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTrustedAdvisorChecksRequestSchema,
  DescribeTrustedAdvisorChecksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecks: t.procedure
    .input(DescribeTrustedAdvisorChecksRequestSchema)
    .output(DescribeTrustedAdvisorChecksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
