import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountVerifyHandler = new Hono()
  .put(
    '/account-verify/send',
    sValidator(
      'json',
      z
        .object({
          country: z.string().exactOptional(),
          type: z.string().exactOptional(),
          user_phone: z.string().exactOptional(),
        })
        .meta({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account-verify/verify/:activation_token',
    sValidator('param', z.object({ activation_token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
