import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const routingNumbersHandler = new Hono().get(
  '/routing_numbers',
  sValidator(
    'query',
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      routing_number: type('string')
        .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
        .describe('Filter financial institutions by routing number.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
