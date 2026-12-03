import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const quoteHandler = new Hono()
  .get('/quote', tbValidator('query', Type.Object({ id: Type.Optional(Type.String()) })), (c) => { throw new Error('Not implemented') })
  .put(
    '/quote',
    tbValidator(
      'query',
      Type.Object({
        quote: Type.String(),
        author: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
        language: Type.Optional(Type.String({ default: 'en' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote',
    tbValidator(
      'query',
      Type.Object({
        quote: Type.String(),
        author: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
        language: Type.Optional(Type.String({ default: 'en' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/quote',
    tbValidator(
      'query',
      Type.Object({
        id: Type.String(),
        quote: Type.Optional(Type.String()),
        author: Type.Optional(Type.String()),
        language: Type.Optional(Type.String({ default: 'en' })),
        tags: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/popular',
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(Type.String({ default: 'en' })),
        detailed: Type.Optional(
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
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        language: Type.Optional(Type.String({ default: 'en' })),
        detailed: Type.Optional(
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
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/categories/popular',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/categories/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ default: '0' })),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/quote/dislike', tbValidator('query', Type.Object({ quote_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/quote/dislike', tbValidator('query', Type.Object({ quote_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/quote/dislike',
    tbValidator('query', Type.Object({ quote_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image',
    tbValidator(
      'query',
      Type.Object({
        id: Type.String(),
        binary: Type.Optional(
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
  .put(
    '/quote/image',
    tbValidator(
      'query',
      Type.Object({
        quote_id: Type.String(),
        bgimage_id: Type.Optional(Type.String({ default: 'theysaidso_default_background_image' })),
        bg_color: Type.Optional(Type.String()),
        font_id: Type.Optional(Type.String({ default: 'theysaidso_default_font' })),
        text_color: Type.Optional(Type.String()),
        text_size: Type.Optional(Type.String()),
        halign: Type.Optional(Type.String({ default: 'center' })),
        valign: Type.Optional(Type.String({ default: 'center' })),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        branding: Type.Optional(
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
        include_transparent_layer: Type.Optional(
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
  .delete('/quote/image', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quote/image/background',
    tbValidator(
      'form',
      Type.Object({
        image: Type.String({
          description: 'Image file to add to your collection (png/jpg/gif are supported)',
        }),
        tags: Type.Optional(Type.String({ description: 'Optional comma separated tags' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quote/image/background',
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/background/list',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/background/search',
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/add',
    tbValidator('query', Type.Object({ id: Type.String(), tags: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/remove',
    tbValidator('query', Type.Object({ id: Type.String(), tags: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font',
    tbValidator(
      'form',
      Type.Object({
        font: Type.String({
          description: 'Font file to add to your collection (ttf/otf are supported)',
        }),
        tags: Type.Optional(Type.String({ description: 'Optional comma separated tags' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image/font', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image/font/list',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/font/search',
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/add',
    tbValidator('query', Type.Object({ id: Type.String(), tags: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/remove',
    tbValidator('query', Type.Object({ id: Type.String(), tags: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/search',
    tbValidator(
      'query',
      Type.Object({
        category: Type.Optional(Type.String()),
        author: Type.Optional(Type.String()),
        private: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/quote/like', tbValidator('query', Type.Object({ quote_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/quote/like', tbValidator('query', Type.Object({ quote_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/quote/like', tbValidator('query', Type.Object({ quote_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/list',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/random',
    tbValidator(
      'query',
      Type.Object({
        language: Type.Optional(Type.String({ default: 'en' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/search',
    tbValidator(
      'query',
      Type.Object({
        category: Type.Optional(Type.String()),
        author: Type.Optional(Type.String()),
        minlength: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxlength: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        private: Type.Optional(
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
        language: Type.Optional(Type.String({ default: 'en' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sfw: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/tags/add',
    tbValidator('query', Type.Object({ id: Type.String(), tags: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/tags/remove',
    tbValidator('query', Type.Object({ id: Type.String(), tags: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
