import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const callsEndHandler = new Hono().post(
  '/calls.end',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Call duration in seconds'),
      id: type('string').describe(
        '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
