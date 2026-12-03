import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categorizeHandler = new Hono().post(
  '/categorize',
  sValidator(
    'form',
    type({
      type: type('string').describe('type of the transaction (default: unknown)'),
      value: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('value of the transaction'),
      wording: type('string').describe('label of the transaction'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
