import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-query-id': z.string().exactOptional(),
        'x-cursor': z.string().exactOptional(),
        authorization: z.string().default('Bearer <<YOUR_API_KEY_HERE>>'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/download',
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({ authorization: z.string().default('Bearer <<YOUR_API_KEY_HERE>>') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/download/:download_uuid',
    sValidator('param', z.object({ download_uuid: z.uuid() })),
    sValidator(
      'header',
      z.object({ authorization: z.string().default('Bearer <<YOUR_API_KEY_HERE>>') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:msg_id',
    sValidator('param', z.object({ msg_id: z.string() })),
    sValidator(
      'header',
      z.object({ authorization: z.string().default('Bearer <<YOUR_API_KEY_HERE>>') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
