import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartCrawlerScheduleRequestSchema,
  StartCrawlerScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartCrawlerScheduleRouter = t.router({
  postXAmzTargetAWSGlueStartCrawlerSchedule: t.procedure
    .input(StartCrawlerScheduleRequestSchema)
    .output(StartCrawlerScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
