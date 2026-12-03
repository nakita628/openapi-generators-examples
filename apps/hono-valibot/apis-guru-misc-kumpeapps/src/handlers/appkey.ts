import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appkeyHandler = new Hono()
  .put('/appkey', sValidator('query', v.object({ app_key: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/appkey',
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
    '/appkey',
    sValidator('query', v.object({ app_key: v.string(), comments: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
