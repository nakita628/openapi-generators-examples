import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono()
  .post('/auth/poll', sValidator('json', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/start',
    sValidator(
      'json',
      type({
        'email?': type('string').describe("The user's email address"),
        'email_confirmation?': type('boolean').describe(
          'Whether to email the user a confirmation link',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/validate', (c) => { throw new Error('Not implemented') })
