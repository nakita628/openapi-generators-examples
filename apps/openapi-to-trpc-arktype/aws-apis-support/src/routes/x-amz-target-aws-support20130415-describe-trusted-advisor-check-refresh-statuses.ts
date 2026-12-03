import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema,
  DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesRouter =
  t.router({
    postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatuses: t.procedure
      .input(DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema)
      .output(DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
