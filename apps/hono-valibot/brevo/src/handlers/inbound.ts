import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inboundHandler = new Hono()
  .get(
    '/inbound/events',
    sValidator(
      'query',
      v.object({
        sender: v.optional(v.string()),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(500n),
          ),
          '100',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/inbound/events/:uuid', sValidator('param', v.object({ uuid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/inbound/attachments/:downloadToken',
    sValidator('param', v.object({ downloadToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
