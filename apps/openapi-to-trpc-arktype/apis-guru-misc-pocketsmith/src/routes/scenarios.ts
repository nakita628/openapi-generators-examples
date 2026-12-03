import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const scenariosRouter = t.router({
  getScenariosIdEvents: t.procedure
    .input(type({ id: 'number.integer', start_date: 'string', end_date: 'string' }))
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScenariosIdEvents: t.procedure
    .input(
      type({
        id: 'number.integer',
        amount: type('number').describe(
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
        ),
        category_id: type('number.integer').describe(
          'The unique identifier of the category for the event.',
        ),
        date: type('string').describe('The starting date of the event.'),
        'note?': type('string').describe('A note for the event.'),
        'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
        repeat_type: type(
          "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
        ).describe('The repeat type of the event.'),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
