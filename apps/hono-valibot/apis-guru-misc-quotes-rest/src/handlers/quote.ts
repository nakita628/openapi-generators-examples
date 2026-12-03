import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const quoteHandler = new Hono()
  .get('/quote', sValidator('query', v.partial(v.object({ id: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put(
    '/quote',
    sValidator(
      'query',
      v.object({
        quote: v.string(),
        author: v.optional(v.string()),
        tags: v.optional(v.string()),
        language: v.optional(v.string(), 'en'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote',
    sValidator(
      'query',
      v.object({
        quote: v.string(),
        author: v.optional(v.string()),
        tags: v.optional(v.string()),
        language: v.optional(v.string(), 'en'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/quote',
    sValidator(
      'query',
      v.object({
        id: v.string(),
        quote: v.optional(v.string()),
        author: v.optional(v.string()),
        language: v.optional(v.string(), 'en'),
        tags: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/popular',
    sValidator(
      'query',
      v.object({
        language: v.optional(v.string(), 'en'),
        detailed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/authors/search',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string()),
        language: v.optional(v.string(), 'en'),
        detailed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/categories/popular',
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/categories/search',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string(), '0'),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/quote/dislike', sValidator('query', v.object({ quote_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/quote/dislike', sValidator('query', v.object({ quote_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/quote/dislike', sValidator('query', v.object({ quote_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image',
    sValidator(
      'query',
      v.object({
        id: v.string(),
        binary: v.optional(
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
  .put(
    '/quote/image',
    sValidator(
      'query',
      v.object({
        quote_id: v.string(),
        bgimage_id: v.optional(v.string(), 'theysaidso_default_background_image'),
        bg_color: v.optional(v.string()),
        font_id: v.optional(v.string(), 'theysaidso_default_font'),
        text_color: v.optional(v.string()),
        text_size: v.optional(v.string()),
        halign: v.optional(v.string(), 'center'),
        valign: v.optional(v.string(), 'center'),
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        branding: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_transparent_layer: v.optional(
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
  .delete('/quote/image', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quote/image/background',
    sValidator(
      'form',
      v.object({
        image: v.pipe(
          v.file(),
          v.description('Image file to add to your collection (png/jpg/gif are supported)'),
        ),
        tags: v.optional(v.pipe(v.string(), v.description('Optional comma separated tags'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image/background', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image/background/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/background/search',
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/add',
    sValidator('query', v.object({ id: v.string(), tags: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/background/tags/remove',
    sValidator('query', v.object({ id: v.string(), tags: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font',
    sValidator(
      'form',
      v.object({
        font: v.pipe(
          v.file(),
          v.description('Font file to add to your collection (ttf/otf are supported)'),
        ),
        tags: v.optional(v.pipe(v.string(), v.description('Optional comma separated tags'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/quote/image/font', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/image/font/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/font/search',
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/add',
    sValidator('query', v.object({ id: v.string(), tags: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/image/font/tags/remove',
    sValidator('query', v.object({ id: v.string(), tags: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/image/search',
    sValidator(
      'query',
      v.object({
        category: v.optional(v.string()),
        author: v.optional(v.string()),
        private: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/quote/like', sValidator('query', v.object({ quote_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/quote/like', sValidator('query', v.object({ quote_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/quote/like', sValidator('query', v.object({ quote_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/quote/list',
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/random',
    sValidator(
      'query',
      v.object({
        language: v.optional(v.string(), 'en'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quote/search',
    sValidator(
      'query',
      v.object({
        category: v.optional(v.string()),
        author: v.optional(v.string()),
        minlength: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        maxlength: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '300',
          ),
          v.metadata({ default: 300 }),
        ),
        query: v.optional(v.string()),
        private: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        language: v.optional(v.string(), 'en'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        sfw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/tags/add',
    sValidator('query', v.object({ id: v.string(), tags: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote/tags/remove',
    sValidator('query', v.object({ id: v.string(), tags: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
