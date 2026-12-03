import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono()
  .get('/events/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ behaviour: "'one' | 'forward' | 'all'" })),
    (c) => { throw new Error('Not implemented') },
  )
