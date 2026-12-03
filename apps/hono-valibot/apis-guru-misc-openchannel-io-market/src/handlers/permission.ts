import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const permissionHandler = new Hono()
  .get(
    '/permission/apps/:appId',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('query', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission/apps/:appId',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'query',
      v.object({
        userId: v.string(),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ip: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission/apps/:appId',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('query', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
