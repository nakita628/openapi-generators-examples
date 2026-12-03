import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UsageEventSchema } from '../components'

const t = initTRPC.create()

export const usageEventsRouter = t.router({
  postUsageEvents: t.procedure
    .output(
      type({
        usage_event: UsageEventSchema.describe('Resource object representing usage_event\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
