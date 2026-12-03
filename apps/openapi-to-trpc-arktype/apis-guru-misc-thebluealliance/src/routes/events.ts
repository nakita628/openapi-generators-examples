import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema, EventSimpleSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsYear: t.procedure
    .input(type({ year: 'number.integer' }))
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsYearKeys: t.procedure
    .input(type({ year: 'number.integer' }))
    .output(type('string[]').describe('Array of Event Keys'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsYearSimple: t.procedure
    .input(type({ year: 'number.integer' }))
    .output(type(EventSimpleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
