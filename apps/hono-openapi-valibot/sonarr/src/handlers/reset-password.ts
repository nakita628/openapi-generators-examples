import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.partial(
        v.object({
          token: v.string(),
          username: v.string(),
          password: v.string(),
          passwordConfirmation: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
