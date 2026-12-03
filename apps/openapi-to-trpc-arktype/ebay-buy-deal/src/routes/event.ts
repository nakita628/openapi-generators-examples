import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema, EventSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const eventRouter = t.router({
  getEvent: t.procedure
    .input(type({ 'limit?': 'string', 'offset?': 'string' }))
    .output(EventSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventId: t.procedure
    .input(type({ event_id: 'string' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
