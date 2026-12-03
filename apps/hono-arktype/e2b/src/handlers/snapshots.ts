import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const snapshotsHandler = new Hono().get(
  '/snapshots',
  sValidator(
    'query',
    type({
      'sandboxID?': type('string').describe('Filter snapshots by source sandbox ID'),
      'name?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'nextToken?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
