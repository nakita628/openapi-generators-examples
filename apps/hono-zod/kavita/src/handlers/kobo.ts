import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const koboHandler = new Hono()
  .get(
    '/Kobo/:apiKey/v1/initialization',
    sValidator('param', z.object({ apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/sync',
    sValidator('param', z.object({ apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/metadata',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/file/epub',
    sValidator(
      'param',
      z.object({
        bookId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        apiKey: z.string(),
      }),
    ),
    sValidator('query', z.object({ convert: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:isGreyScale/image.jpg',
    sValidator(
      'param',
      z.object({
        thumbnailId: z.string(),
        width: z.string(),
        height: z.string(),
        isGreyScale: z.stringbool().default(false),
        apiKey: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:quality/:isGreyScale/image.jpg',
    sValidator(
      'param',
      z.object({
        thumbnailId: z.string(),
        width: z.string(),
        height: z.string(),
        quality: z.string(),
        isGreyScale: z.stringbool().default(false),
        apiKey: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/library/:bookId',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Kobo/:apiKey/v1/library/:bookId',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/recommendations',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/:bookId',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/nextread',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/series/:bookId',
    sValidator('param', z.object({ bookId: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookIds/prices',
    sValidator('param', z.object({ bookIds: z.string(), apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/reviews',
    sValidator('param', z.object({ apiKey: z.string() })),
    sValidator(
      'query',
      z.object({
        ProductIds: z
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
    '/Kobo/:apiKey/v1/user/wishlist',
    sValidator('param', z.object({ apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/analytics/gettests',
    sValidator('param', z.object({ apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/analytics/gettests',
    sValidator('param', z.object({ apiKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
