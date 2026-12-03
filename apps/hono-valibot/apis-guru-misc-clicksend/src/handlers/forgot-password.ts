import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const forgotPasswordHandler = new Hono()
  .put(
    '/forgot-password',
    sValidator(
      'json',
      v.pipe(
        v.object({ username: v.pipe(v.string(), v.description('Your username.')) }),
        v.metadata({ examples: [{ username: '0F6pKiiuca' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/forgot-password/verify',
    sValidator(
      'json',
      v.pipe(
        v.object({
          activation_token: v.pipe(v.string(), v.description('Your email activation token.')),
          password: v.pipe(v.string(), v.description('Your new password.')),
          subaccount_id: v.pipe(v.number(), v.description('Your subaccount id.')),
        }),
        v.metadata({
          examples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
