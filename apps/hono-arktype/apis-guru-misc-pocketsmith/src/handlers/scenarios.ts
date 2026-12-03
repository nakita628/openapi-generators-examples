import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/:id/events',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ start_date: 'string', end_date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scenarios/:id/events',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
