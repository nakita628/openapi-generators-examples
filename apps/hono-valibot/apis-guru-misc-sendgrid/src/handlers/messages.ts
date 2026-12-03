import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-query-id': v.optional(v.string()),
        'x-cursor': v.optional(v.string()),
        authorization: v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/download',
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    sValidator(
      'header',
      v.object({ authorization: v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/download/:download_uuid',
    sValidator(
      'param',
      v.object({
        download_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({ authorization: v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:msg_id',
    sValidator('param', v.object({ msg_id: v.string() })),
    sValidator(
      'header',
      v.object({ authorization: v.optional(v.string(), 'Bearer <<YOUR_API_KEY_HERE>>') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
