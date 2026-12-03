import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const qshowHandler = new Hono()
  .get('/qshow', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/qshow',
    sValidator(
      'query',
      z.object({
        title: z.string(),
        description: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/qshow', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/qshow',
    sValidator(
      'query',
      z.object({
        id: z.string(),
        title: z.string().exactOptional(),
        description: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qshow/list',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        public: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/qshow/quotes', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/qshow/quotes/add',
    sValidator('query', z.object({ id: z.string(), quoteid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qshow/quotes/remove',
    sValidator('query', z.object({ id: z.string(), quoteid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
