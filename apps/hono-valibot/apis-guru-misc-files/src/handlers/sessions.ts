import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator(
      'form',
      v.partial(
        v.object({
          otp: v.pipe(
            v.string(),
            v.description('If this user has a 2FA device, provide its OTP or code here.'),
            v.metadata({ examples: ['123456'] }),
          ),
          partial_session_id: v.pipe(
            v.string(),
            v.description('Identifier for a partially-completed login'),
          ),
          password: v.pipe(
            v.string(),
            v.description('Password for sign in'),
            v.metadata({ examples: ['password'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('Username to sign in as'),
            v.metadata({ examples: ['username'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sessions', (c) => { throw new Error('Not implemented') })
