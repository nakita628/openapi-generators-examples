import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono()
  .post('/auth/poll', sValidator('json', v.partial(v.object({ token: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/start',
    sValidator(
      'json',
      v.object({
        email: v.optional(v.pipe(v.string(), v.description("The user's email address"))),
        email_confirmation: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to email the user a confirmation link'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/validate', (c) => { throw new Error('Not implemented') })
