import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const quoteHandler = new Hono()
  .get('/quote', sValidator('query', z.object({ id: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/quote',
    sValidator(
      'query',
      z.object({
        quote: z.string(),
        author: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote',
    sValidator(
      'query',
      z.object({
        quote: z.string(),
        author: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/quote',
    sValidator(
      'query',
      z.object({
        id: z.string(),
        quote: z.string().exactOptional(),
        author: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
        tags: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/popular',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en').exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/search',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/categories/popular',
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/categories/search',
    sValidator(
      'query',
      z.object({
        query: z.string().default('0').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(2)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/quote/dislike', sValidator('query', z.object({ quote_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/quote/dislike', sValidator('query', z.object({ quote_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/quote/dislike', sValidator('query', z.object({ quote_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image',
    sValidator(
      'query',
      z.object({ id: z.string(), binary: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quote/image',
    sValidator(
      'query',
      z.object({
        quote_id: z.string(),
        bgimage_id: z.string().default('theysaidso_default_background_image').exactOptional(),
        bg_color: z.string().exactOptional(),
        font_id: z.string().default('theysaidso_default_font').exactOptional(),
        text_color: z.string().exactOptional(),
        text_size: z.string().exactOptional(),
        halign: z.string().default('center').exactOptional(),
        valign: z.string().default('center').exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        branding: z.stringbool().default(false).exactOptional(),
        include_transparent_layer: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quote/image/background',
    sValidator(
      'form',
      z.object({
        image: z
          .file()
          .meta({
            description: 'Image file to add to your collection (png/jpg/gif are supported)',
          }),
        tags: z.string().meta({ description: 'Optional comma separated tags' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image/background', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image/background/list',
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
    '/quote/image/background/search',
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/add',
    sValidator('query', z.object({ id: z.string(), tags: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/remove',
    sValidator('query', z.object({ id: z.string(), tags: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font',
    sValidator(
      'form',
      z.object({
        font: z
          .file()
          .meta({ description: 'Font file to add to your collection (ttf/otf are supported)' }),
        tags: z.string().meta({ description: 'Optional comma separated tags' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image/font', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image/font/list',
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
    '/quote/image/font/search',
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/add',
    sValidator('query', z.object({ id: z.string(), tags: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/remove',
    sValidator('query', z.object({ id: z.string(), tags: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/search',
    sValidator(
      'query',
      z.object({
        category: z.string().exactOptional(),
        author: z.string().exactOptional(),
        private: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/quote/like', sValidator('query', z.object({ quote_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/quote/like', sValidator('query', z.object({ quote_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/quote/like', sValidator('query', z.object({ quote_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/list',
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/random',
    sValidator(
      'query',
      z.object({
        language: z.string().default('en').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/search',
    sValidator(
      'query',
      z.object({
        category: z.string().exactOptional(),
        author: z.string().exactOptional(),
        minlength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        maxlength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(300)
          .exactOptional(),
        query: z.string().exactOptional(),
        private: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        sfw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/tags/add',
    sValidator('query', z.object({ id: z.string(), tags: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/tags/remove',
    sValidator('query', z.object({ id: z.string(), tags: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
