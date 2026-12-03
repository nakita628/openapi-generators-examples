import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const infoHandler = new Hono()
  .get(
    '/info/api',
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/',
    sValidator(
      'query',
      z.object({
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
    '/info/stat/:zone',
    sValidator('param', z.object({ zone: z.string() })),
    sValidator(
      'query',
      z.object({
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
  .get('/info/tld/', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/tld/:zone',
    sValidator('param', z.object({ zone: z.string() })),
    sValidator(
      'query',
      z.object({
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
