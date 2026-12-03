import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const factHandler = new Hono()
  .get('/fact', sValidator('query', z.object({ id: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/fact',
    sValidator(
      'query',
      z.object({
        fact: z.string(),
        category: z.string(),
        subcategory: z.string(),
        tags: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/fact', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/categories',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/fod',
    sValidator('query', z.object({ category: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fact/fod/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/numbers',
    sValidator(
      'query',
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/born',
    sValidator(
      'query',
      z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/died',
    sValidator(
      'query',
      z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/event',
    sValidator(
      'query',
      z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/random',
    sValidator(
      'query',
      z.object({ category: z.string().exactOptional(), subcategory: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/search',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        category: z.string().exactOptional(),
        subcategory: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
