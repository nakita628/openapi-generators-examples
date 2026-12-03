import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authenticationHandler = new Hono()
  .put('/authentication/appkey', sValidator('query', v.object({ app_key: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/authentication/appkey',
    sValidator(
      'query',
      v.object({
        username: v.string(),
        password: v.string(),
        supportsYubikey: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication/appkey',
    sValidator('query', v.object({ app_key: v.string(), comments: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication/authkey',
    sValidator(
      'query',
      v.object({
        username: v.string(),
        password: v.string(),
        otp: v.optional(v.string()),
        deviceName: v.optional(v.string()),
        identifierForVendor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication/authkey',
    sValidator('query', v.object({ auth_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication/authkey',
    sValidator(
      'query',
      v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication/authkey',
    sValidator('query', v.object({ auth_key: v.string(), comments: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/authentication/verifyotp', sValidator('query', v.object({ otp: v.string() })), (c) => { throw new Error('Not implemented') })
