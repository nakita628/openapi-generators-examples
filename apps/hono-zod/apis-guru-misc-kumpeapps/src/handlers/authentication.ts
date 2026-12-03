import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authenticationHandler = new Hono()
  .put('/authentication/appkey', sValidator('query', z.object({ app_key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/authentication/appkey',
    sValidator(
      'query',
      z.object({ username: z.string(), password: z.string(), supportsYubikey: z.stringbool() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication/appkey',
    sValidator('query', z.object({ app_key: z.string(), comments: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication/authkey',
    sValidator(
      'query',
      z.object({
        username: z.string(),
        password: z.string(),
        otp: z.string().exactOptional(),
        deviceName: z.string().exactOptional(),
        identifierForVendor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication/authkey',
    sValidator('query', z.object({ auth_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication/authkey',
    sValidator(
      'query',
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication/authkey',
    sValidator('query', z.object({ auth_key: z.string(), comments: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/authentication/verifyotp', sValidator('query', z.object({ otp: z.string() })), (c) => { throw new Error('Not implemented') })
