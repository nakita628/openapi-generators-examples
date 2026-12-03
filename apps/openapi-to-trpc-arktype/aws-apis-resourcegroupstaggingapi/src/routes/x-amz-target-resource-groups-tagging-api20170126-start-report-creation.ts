import { initTRPC, TRPCError } from '@trpc/server'
import { StartReportCreationInputSchema, StartReportCreationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreation: t.procedure
    .input(StartReportCreationInputSchema)
    .output(StartReportCreationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
