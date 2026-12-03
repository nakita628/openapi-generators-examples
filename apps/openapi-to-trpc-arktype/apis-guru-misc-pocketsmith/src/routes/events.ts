import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsId: t.procedure
    .input(type({ id: 'string' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsId: t.procedure
    .input(
      type({
        id: 'string',
        'amount?': type('number').describe(
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
        ),
        behaviour: type("'one' | 'forward' | 'all'").describe(
          'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
        ),
        'note?': type('string').describe('A note for the event.'),
        'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
        'repeat_type?': type(
          "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
        ).describe('The repeat type of the event.'),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsId: t.procedure
    .input(type({ id: 'string', behaviour: "'one' | 'forward' | 'all'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
