import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListBusinessReportSchedulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListBusinessReportSchedulesRouter = t.router({
  postXAmzTargetAlexaForBusinessListBusinessReportSchedules: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListBusinessReportSchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
