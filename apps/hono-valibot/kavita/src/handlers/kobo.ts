import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const koboHandler = new Hono()
  .get(
    '/Kobo/:apiKey/v1/initialization',
    sValidator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/sync',
    sValidator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/metadata',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/file/epub',
    sValidator(
      'param',
      v.object({
        bookId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        convert: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:isGreyScale/image.jpg',
    sValidator(
      'param',
      v.object({
        thumbnailId: v.string(),
        width: v.string(),
        height: v.string(),
        isGreyScale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        apiKey: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:quality/:isGreyScale/image.jpg',
    sValidator(
      'param',
      v.object({
        thumbnailId: v.string(),
        width: v.string(),
        height: v.string(),
        quality: v.string(),
        isGreyScale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        apiKey: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/library/:bookId',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Kobo/:apiKey/v1/library/:bookId',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/recommendations',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/:bookId',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/nextread',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/series/:bookId',
    sValidator('param', v.object({ bookId: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookIds/prices',
    sValidator('param', v.object({ bookIds: v.string(), apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/reviews',
    sValidator('param', v.object({ apiKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ProductIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/wishlist',
    sValidator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/analytics/gettests',
    sValidator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/analytics/gettests',
    sValidator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
