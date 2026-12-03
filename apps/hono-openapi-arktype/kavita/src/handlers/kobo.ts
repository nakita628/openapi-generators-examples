import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const koboHandler = new Hono()
  .get(
    '/Kobo/:apiKey/v1/initialization',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'First request when starting the sync flow. Returns all config for the Kobo to make request. We inject some\nredirect to the Kavita instance\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/sync',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Returns changes since last sync\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/metadata',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Metadata for the given book. Called when opening information, and sometimes during sync but not always\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Gets progress. Called on book open to sync\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Updates progress. Call on book close and when switching chapters via ToC while connected to the internet.\nOtherwise, during sync\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/file/epub',
    describeRoute({
      tags: ['Kobo'],
      summary: 'Gets the (k)epub file\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Gets the cover. Called during sync, and on extra info when missing\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Gets the cover. Called during sync, and on extra info when missing\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Called when clicking on a recommendation. Adds the series to the Kobo sync collection if enabled\nOtherwise No-Op\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Kobo/:apiKey/v1/library/:bookId',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Called when a book is deleted from the Kobo. Will no longer be synced to the Kobo. Can be restored in the UI\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Returns reviews for the book. Implemented to reduce upstream bad requests.\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    describeRoute({
      tags: ['Kobo'],
      summary:
        "Updates review for a book. Doesn't work 100%. Reviews are a bit weird on Kobo, needs more work\n            \nNot intended for use beyond Kobo devices",
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/recommendations',
    describeRoute({
      tags: ['Kobo'],
      summary:
        "Returns the first books in a series that's recommended to the series the book belongs to\nRequires Kavita+ and Collection Sync\n            \nNot intended for use beyond Kobo devices",
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/:bookId',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Book metadata when viewing recommendations\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/nextread',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Called during sync, and sometimes otherwise\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/series/:bookId',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Called during sync, and sometimes otherwise\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookId: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookIds/prices',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Always returns FREE\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ bookIds: 'string', apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/reviews',
    describeRoute({
      tags: ['Kobo'],
      summary: 'Returns a list of reviews\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ apiKey: 'string' })),
    validator(
      'query',
      type({
        'ProductIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/wishlist',
    describeRoute({
      tags: ['Kobo'],
      summary:
        'Dummy implementation to reduce failure when forward is off. Returns an empty pagination response\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/analytics/gettests',
    describeRoute({
      tags: ['Kobo'],
      summary: 'Dummy implementation\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/analytics/gettests',
    describeRoute({
      tags: ['Kobo'],
      summary: 'Dummy implementation\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ apiKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
