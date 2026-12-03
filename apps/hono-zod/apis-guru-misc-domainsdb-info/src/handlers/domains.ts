import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const domainsHandler = new Hono()
  .get(
    '/domains/search',
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        zone: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id',
    sValidator('param', z.object({ zone_id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/download',
    sValidator('param', z.object({ zone_id: z.string() })),
    sValidator(
      'query',
      z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/search',
    sValidator('param', z.object({ zone_id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added',
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added/download',
    sValidator(
      'query',
      z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted',
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted/download',
    sValidator(
      'query',
      z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/list',
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
