import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contentHandler = new Hono()
  .get(
    '/Content/GetContentById/:id/:locale/',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), locale: z.string() })),
    sValidator('query', z.object({ head: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/GetContentByTagAndType/:tag/:type/:locale/',
    sValidator('param', z.object({ locale: z.string(), tag: z.string(), type: z.string() })),
    sValidator('query', z.object({ head: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/GetContentType/:type/',
    sValidator('param', z.object({ type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/Rss/NewsArticles/:pageToken/',
    sValidator('param', z.object({ pageToken: z.string() })),
    sValidator(
      'query',
      z.object({
        categoryfilter: z.string().exactOptional(),
        includebody: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/Search/:locale/',
    sValidator('param', z.object({ locale: z.string() })),
    sValidator(
      'query',
      z.object({
        ctype: z.string().exactOptional(),
        currentpage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        head: z.stringbool().exactOptional(),
        searchtext: z.string().exactOptional(),
        source: z.string().exactOptional(),
        tag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/SearchContentByTagAndType/:tag/:type/:locale/',
    sValidator('param', z.object({ locale: z.string(), tag: z.string(), type: z.string() })),
    sValidator(
      'query',
      z.object({
        currentpage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        head: z.stringbool().exactOptional(),
        itemsperpage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Content/SearchHelpArticles/:searchtext/:size/',
    sValidator('param', z.object({ searchtext: z.string(), size: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
