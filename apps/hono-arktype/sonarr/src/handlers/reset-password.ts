import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resetPasswordHandler = new Hono()
  .post('/reset-password/request', (c) => { throw new Error('Not implemented') })
  .post(
    '/reset-password',
    sValidator(
      'form',
      type({
        'token?': 'string',
        'username?': 'string',
        'password?': 'string',
        'passwordConfirmation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
