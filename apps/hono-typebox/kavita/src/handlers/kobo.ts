import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const koboHandler = new Hono()
  .get(
    '/Kobo/:apiKey/v1/initialization',
    tbValidator('param', Type.Object({ apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/sync',
    tbValidator('param', Type.Object({ apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/metadata',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/file/epub',
    tbValidator(
      'param',
      Type.Object({
        bookId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        apiKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        convert: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:isGreyScale/image.jpg',
    tbValidator(
      'param',
      Type.Object({
        thumbnailId: Type.String(),
        width: Type.String(),
        height: Type.String(),
        isGreyScale: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        apiKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:quality/:isGreyScale/image.jpg',
    tbValidator(
      'param',
      Type.Object({
        thumbnailId: Type.String(),
        width: Type.String(),
        height: Type.String(),
        quality: Type.String(),
        isGreyScale: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        apiKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/library/:bookId',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Kobo/:apiKey/v1/library/:bookId',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/recommendations',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/:bookId',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/nextread',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/series/:bookId',
    tbValidator('param', Type.Object({ bookId: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookIds/prices',
    tbValidator('param', Type.Object({ bookIds: Type.String(), apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/reviews',
    tbValidator('param', Type.Object({ apiKey: Type.String() })),
    tbValidator('query', Type.Object({ ProductIds: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/wishlist',
    tbValidator('param', Type.Object({ apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/analytics/gettests',
    tbValidator('param', Type.Object({ apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/analytics/gettests',
    tbValidator('param', Type.Object({ apiKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
