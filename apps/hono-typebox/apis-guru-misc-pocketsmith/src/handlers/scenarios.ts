import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/:id/events',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ start_date: Type.String(), end_date: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scenarios/:id/events',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        amount: Type.Number({
          description:
            'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
          examples: [11.5],
        }),
        category_id: Type.Integer({
          description: 'The unique identifier of the category for the event.',
          examples: [42],
        }),
        date: Type.String({
          description: 'The starting date of the event.',
          examples: ['2020-10-27'],
        }),
        note: Type.Optional(
          Type.String({
            description: 'A note for the event.',
            examples: ['New beers for sampling over the weekends.'],
          }),
        ),
        repeat_interval: Type.Optional(
          Type.Integer({
            description: 'The repeat interval of the event.',
            examples: [1],
            default: 1,
          }),
        ),
        repeat_type: Type.Union(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
