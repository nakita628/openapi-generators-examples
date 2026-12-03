import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NewQuoteSchema = v.object({
  author: v.optional(v.pipe(v.string(), v.description('Author name of quote.'))),
  quote: v.pipe(v.string(), v.description('The Quote.')),
  tags: v.optional(v.pipe(v.array(v.string()), v.description('Array of tags/categories.'))),
})

export type NewQuote = v.InferOutput<typeof NewQuoteSchema>

export const QuoteSchema = v.intersect([
  NewQuoteSchema,
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier representing a specific quote in theysaidso.com.'),
    ),
    image: v.optional(
      v.pipe(
        v.string(),
        v.description('Image URL that can be used for background to display this quote.'),
      ),
    ),
    length: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Length of the quote string.'),
      ),
    ),
  }),
])

export type Quote = v.InferOutput<typeof QuoteSchema>

export const QODSchema = v.intersect([
  QuoteSchema,
  v.object({ date: v.pipe(v.string(), v.description('Date this quote of the day belongs to')) }),
])

export type QOD = v.InferOutput<typeof QODSchema>

export const QuoteResponseSchema = v.partial(
  v.object({
    contents: v.partial(
      v.object({ quotes: v.pipe(v.array(QuoteSchema), v.description('List of quotes')) }),
    ),
    success: v.pipe(v.string(), v.description('Metadata about this successful call')),
  }),
)

export type QuoteResponse = v.InferOutput<typeof QuoteResponseSchema>

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}

export const getQodHandler = defineHandler({
  query: v.object({ category: v.optional(v.string()), language: v.optional(v.string(), 'en') }),
  response: QuoteResponseSchema,
})

export const getQodCategoriesHandler = defineHandler({
  query: v.object({
    language: v.optional(v.string(), 'en'),
    detailed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getQodLanguagesHandler = defineHandler({})

export const getQshowHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const putQshowHandler = defineHandler({
  query: v.object({
    title: v.string(),
    description: v.optional(v.string()),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const deleteQshowHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const patchQshowHandler = defineHandler({
  query: v.object({
    id: v.string(),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getQshowListHandler = defineHandler({
  query: v.object({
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
    public: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getQshowQuotesHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const postQshowQuotesAddHandler = defineHandler({
  query: v.object({ id: v.string(), quoteid: v.string() }),
})

export const postQshowQuotesRemoveHandler = defineHandler({
  query: v.object({ id: v.string(), quoteid: v.string() }),
})

export const getQuoteHandler = defineHandler({
  query: v.partial(v.object({ id: v.string() })),
  response: QuoteResponseSchema,
})

export const putQuoteHandler = defineHandler({
  query: v.object({
    quote: v.string(),
    author: v.optional(v.string()),
    tags: v.optional(v.string()),
    language: v.optional(v.string(), 'en'),
  }),
})

export const postQuoteHandler = defineHandler({
  query: v.object({
    quote: v.string(),
    author: v.optional(v.string()),
    tags: v.optional(v.string()),
    language: v.optional(v.string(), 'en'),
  }),
})

export const deleteQuoteHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const patchQuoteHandler = defineHandler({
  query: v.object({
    id: v.string(),
    quote: v.optional(v.string()),
    author: v.optional(v.string()),
    language: v.optional(v.string(), 'en'),
    tags: v.optional(v.string()),
  }),
})

export const getQuoteAuthorsPopularHandler = defineHandler({
  query: v.object({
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
})

export const getQuoteAuthorsSearchHandler = defineHandler({
  query: v.object({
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
})

export const getQuoteCategoriesPopularHandler = defineHandler({
  query: v.object({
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
})

export const getQuoteCategoriesSearchHandler = defineHandler({
  query: v.object({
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
})

export const putQuoteDislikeHandler = defineHandler({ query: v.object({ quote_id: v.string() }) })

export const postQuoteDislikeHandler = defineHandler({ query: v.object({ quote_id: v.string() }) })

export const deleteQuoteDislikeHandler = defineHandler({
  query: v.object({ quote_id: v.string() }),
})

export const getQuoteImageHandler = defineHandler({
  query: v.object({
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
})

export const putQuoteImageHandler = defineHandler({
  query: v.object({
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
})

export const deleteQuoteImageHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const postQuoteImageBackgroundHandler = defineHandler({
  form: v.object({
    image: v.pipe(
      v.file(),
      v.description('Image file to add to your collection (png/jpg/gif are supported)'),
    ),
    tags: v.optional(v.pipe(v.string(), v.description('Optional comma separated tags'))),
  }),
})

export const deleteQuoteImageBackgroundHandler = defineHandler({
  query: v.object({ id: v.string() }),
})

export const getQuoteImageBackgroundListHandler = defineHandler({
  query: v.partial(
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
})

export const getQuoteImageBackgroundSearchHandler = defineHandler({
  query: v.partial(v.object({ query: v.string() })),
})

export const postQuoteImageBackgroundTagsAddHandler = defineHandler({
  query: v.object({ id: v.string(), tags: v.string() }),
})

export const postQuoteImageBackgroundTagsRemoveHandler = defineHandler({
  query: v.object({ id: v.string(), tags: v.string() }),
})

export const postQuoteImageFontHandler = defineHandler({
  form: v.object({
    font: v.pipe(
      v.file(),
      v.description('Font file to add to your collection (ttf/otf are supported)'),
    ),
    tags: v.optional(v.pipe(v.string(), v.description('Optional comma separated tags'))),
  }),
})

export const deleteQuoteImageFontHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const getQuoteImageFontListHandler = defineHandler({
  query: v.partial(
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
})

export const getQuoteImageFontSearchHandler = defineHandler({
  query: v.partial(v.object({ query: v.string() })),
})

export const postQuoteImageFontTagsAddHandler = defineHandler({
  query: v.object({ id: v.string(), tags: v.string() }),
})

export const postQuoteImageFontTagsRemoveHandler = defineHandler({
  query: v.object({ id: v.string(), tags: v.string() }),
})

export const getQuoteImageSearchHandler = defineHandler({
  query: v.object({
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
})

export const putQuoteLikeHandler = defineHandler({ query: v.object({ quote_id: v.string() }) })

export const postQuoteLikeHandler = defineHandler({ query: v.object({ quote_id: v.string() }) })

export const deleteQuoteLikeHandler = defineHandler({ query: v.object({ quote_id: v.string() }) })

export const getQuoteListHandler = defineHandler({
  query: v.object({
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
})

export const getQuoteRandomHandler = defineHandler({
  query: v.object({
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
  response: QuoteResponseSchema,
})

export const getQuoteSearchHandler = defineHandler({
  query: v.object({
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
  response: QuoteResponseSchema,
})

export const postQuoteTagsAddHandler = defineHandler({
  query: v.object({ id: v.string(), tags: v.string() }),
})

export const postQuoteTagsRemoveHandler = defineHandler({
  query: v.object({ id: v.string(), tags: v.string() }),
})
