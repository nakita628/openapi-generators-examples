import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsDataSeries: t.procedure
    .input(
      type({
        'event?': 'string',
        'length?': 'string',
        'unit?': 'string',
        'ending_at?': 'string',
        'app_id?': 'string',
        'segment_id?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsList: t.procedure.input(type({ 'page?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
