import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  sValidator(
    'json',
    v.partial(
      v.object({
        guid: v.pipe(
          v.string(),
          v.description('The password reset code'),
          v.metadata({ examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('The new password'),
          v.metadata({ examples: ['hunter3'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
