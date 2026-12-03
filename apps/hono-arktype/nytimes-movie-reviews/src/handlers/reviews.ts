import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'critics-pick?': "'Y' | 'N'",
        'reviewer?': 'string',
        'publication-date?': 'string',
        'opening-date?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:resource-type.json',
    sValidator('param', type({ 'resource-type': "'all' | 'picks'" })),
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order?': "'by-title' | 'by-publication-date' | 'by-opening-date'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
