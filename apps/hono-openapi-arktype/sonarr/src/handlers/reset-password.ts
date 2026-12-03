import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const resetPasswordHandler = new Hono()
  .post(
    '/reset-password/request',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reset-password',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    validator(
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
