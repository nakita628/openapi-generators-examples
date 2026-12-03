import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono()
  .get('/events/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        amount: z
          .number()
          .meta({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          })
          .exactOptional(),
        behaviour: z
          .enum(['one', 'forward', 'all'])
          .meta({
            description:
              'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
            examples: ['all'],
          }),
        note: z
          .string()
          .meta({ description: 'A note for the event.', examples: ['Need more beer.'] })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({ description: 'The repeat interval of the event.', examples: [1] })
          .exactOptional(),
        repeat_type: z
          .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
          .meta({ description: 'The repeat type of the event.', examples: ['weekly'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ behaviour: z.enum(['one', 'forward', 'all']) })),
    (c) => { throw new Error('Not implemented') },
  )
