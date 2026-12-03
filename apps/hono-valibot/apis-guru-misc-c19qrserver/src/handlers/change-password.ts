import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  sValidator(
    'json',
    v.partial(
      v.object({
        old_password: v.pipe(
          v.string(),
          v.description('The old (current) password'),
          v.metadata({ examples: ['hunter3'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('The new password'),
          v.metadata({ examples: ['hunter4'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
