import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminHandler = new Hono().post(
  '/admin/jwt',
  sValidator(
    'form',
    type({
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
        ),
      'scope?': type('string').describe('scope requested for the token (default: config)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
