import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono()
  .get('/auth', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth',
    sValidator(
      'json',
      type({
        'password?': type('string').describe('Password to be used for login'),
        'totp?': type('number.integer').describe(
          'Time-based one-time password (TOTP) token, required when 2FA is enabled',
        ),
      }).describe('Password to be sent to the API'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth', (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/session/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/sessions', (c) => { throw new Error('Not implemented') })
  .get('/auth/totp', (c) => { throw new Error('Not implemented') })
  .get('/auth/app', (c) => { throw new Error('Not implemented') })
