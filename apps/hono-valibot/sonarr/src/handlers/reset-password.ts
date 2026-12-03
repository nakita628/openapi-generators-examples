import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resetPasswordHandler = new Hono()
  .post('/reset-password/request', (c) => { throw new Error('Not implemented') })
  .post(
    '/reset-password',
    sValidator(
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
