import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventIncludeSchema, EventListSchema, EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'deleted?': type('boolean').describe('Return events marked as deleted?'),
        'before?': type('string').describe(
          'Limit results to those starting before a given datetime.',
        ),
        'after?': type('string').describe(
          'Limit results to those starting before a given datetime.',
        ),
        'require_bills?': type('boolean').describe(
          'Limit results to events with associated bills.',
        ),
        'include?': type(EventIncludeSchema)
          .array()
          .describe('Additional includes for the Event response.'),
        'apikey?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(
      type({
        event_id: 'string',
        'include?': type(EventIncludeSchema)
          .array()
          .describe('Additional includes for the Event response.'),
        'apikey?': 'string',
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
