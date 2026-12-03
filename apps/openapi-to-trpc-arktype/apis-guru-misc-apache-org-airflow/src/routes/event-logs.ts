import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventLogCollectionSchema, EventLogSchema } from '../components'

const t = initTRPC.create()

export const eventLogsRouter = t.router({
  getEventLogs: t.procedure
    .input(
      type({ 'limit?': 'number.integer', 'offset?': 'number.integer >= 0', 'order_by?': 'string' }),
    )
    .output(EventLogCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventLogsEventLogId: t.procedure
    .input(type({ event_log_id: 'number.integer' }))
    .output(EventLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
