import { initTRPC, TRPCError } from '@trpc/server'
import { PollForThirdPartyJobsInputSchema, PollForThirdPartyJobsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PollForThirdPartyJobsRouter = t.router({
  postXAmzTargetCodePipeline20150709PollForThirdPartyJobs: t.procedure
    .input(PollForThirdPartyJobsInputSchema)
    .output(PollForThirdPartyJobsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
