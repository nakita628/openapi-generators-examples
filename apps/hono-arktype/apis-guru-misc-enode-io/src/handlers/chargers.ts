import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chargersHandler = new Hono()
  .get(
    '/chargers',
    sValidator(
      'query',
      type({
        'field[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'chargeState' | 'location'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chargers/:chargerId',
    sValidator(
      'param',
      type({
        chargerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargers/:chargerId/charging',
    sValidator(
      'param',
      type({
        chargerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ action: type("'START' | 'STOP'").describe('Charging action to perform') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
