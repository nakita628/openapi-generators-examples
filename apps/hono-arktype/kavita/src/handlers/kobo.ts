import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const koboHandler = new Hono()
  .get(
    '/Kobo/:apiKey/v1/initialization',
    sValidator('param', type({ apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Kobo/:apiKey/v1/library/sync', sValidator('param', type({ apiKey: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/metadata',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/file/epub',
    sValidator(
      'param',
      type({
        bookId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        apiKey: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'convert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:isGreyScale/image.jpg',
    sValidator(
      'param',
      type({
        thumbnailId: 'string',
        width: 'string',
        height: 'string',
        isGreyScale: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        apiKey: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:quality/:isGreyScale/image.jpg',
    sValidator(
      'param',
      type({
        thumbnailId: 'string',
        width: 'string',
        height: 'string',
        quality: 'string',
        isGreyScale: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        apiKey: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/library/:bookId',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Kobo/:apiKey/v1/library/:bookId',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/recommendations',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/:bookId',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/nextread',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/series/:bookId',
    sValidator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookIds/prices',
    sValidator('param', type({ bookIds: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/reviews',
    sValidator('param', type({ apiKey: 'string' })),
    sValidator(
      'query',
      type({
        'ProductIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Kobo/:apiKey/v1/user/wishlist', sValidator('param', type({ apiKey: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Kobo/:apiKey/v1/analytics/gettests',
    sValidator('param', type({ apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/analytics/gettests',
    sValidator('param', type({ apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
