import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountVerifyHandler = new Hono()
  .put(
    '/account-verify/send',
    sValidator(
      'json',
      v.pipe(
        v.partial(v.object({ country: v.string(), type: v.string(), user_phone: v.string() })),
        v.metadata({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account-verify/verify/:activation_token',
    sValidator('param', v.object({ activation_token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
