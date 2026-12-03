import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventResponseSchema, EventsListSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'source_servicename?': 'string',
        'source_hostid?': 'string',
        'event_type?': type('string').and(/^[a-z0-9-_.*]+$/),
        'resource_type?': 'string',
        'resource_id?': 'string',
        'level?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(EventsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents: t.procedure
    .input(type({ 'before?': 'string', 'since?': 'string', 'level?': 'string' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(type({ eventId: 'string' }))
    .output(EventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventId: t.procedure.input(type({ eventId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
