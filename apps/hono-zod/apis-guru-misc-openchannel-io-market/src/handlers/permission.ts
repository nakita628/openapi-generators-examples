import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const permissionHandler = new Hono()
  .get(
    '/permission/apps/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('query', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission/apps/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({
        userId: z.string(),
        date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission/apps/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('query', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
