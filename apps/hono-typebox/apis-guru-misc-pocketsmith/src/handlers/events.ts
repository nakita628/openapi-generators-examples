import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventsHandler = new Hono()
  .get('/events/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          }),
        ),
        behaviour: Type.Union([Type.Literal('one'), Type.Literal('forward'), Type.Literal('all')], {
          description:
            'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
          examples: ['all'],
        }),
        note: Type.Optional(
          Type.String({ description: 'A note for the event.', examples: ['Need more beer.'] }),
        ),
        repeat_interval: Type.Optional(
          Type.Integer({ description: 'The repeat interval of the event.', examples: [1] }),
        ),
        repeat_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('once'),
              Type.Literal('daily'),
              Type.Literal('weekly'),
              Type.Literal('fortnightly'),
              Type.Literal('monthly'),
              Type.Literal('yearly'),
              Type.Literal('each weekday'),
            ],
            { description: 'The repeat type of the event.', examples: ['weekly'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        behaviour: Type.Union([Type.Literal('one'), Type.Literal('forward'), Type.Literal('all')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
