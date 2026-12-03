import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NewQuoteSchema = z.object({
  author: z.string().meta({ description: 'Author name of quote.' }).exactOptional(),
  quote: z.string().meta({ description: 'The Quote.' }),
  tags: z.array(z.string()).meta({ description: 'Array of tags/categories.' }).exactOptional(),
})

export type NewQuote = z.infer<typeof NewQuoteSchema>

export const QuoteSchema = z.intersection(
  NewQuoteSchema,
  z.object({
    id: z
      .string()
      .meta({ description: 'Unique identifier representing a specific quote in theysaidso.com.' }),
    image: z
      .string()
      .meta({ description: 'Image URL that can be used for background to display this quote.' })
      .exactOptional(),
    length: z.int32().meta({ description: 'Length of the quote string.' }).exactOptional(),
  }),
)

export type Quote = z.infer<typeof QuoteSchema>

export const QODSchema = z.intersection(
  QuoteSchema,
  z.object({ date: z.string().meta({ description: 'Date this quote of the day belongs to' }) }),
)

export type QOD = z.infer<typeof QODSchema>

export const QuoteResponseSchema = z.object({
  contents: z
    .object({
      quotes: z.array(QuoteSchema).meta({ description: 'List of quotes' }).exactOptional(),
    })
    .exactOptional(),
  success: z.string().meta({ description: 'Metadata about this successful call' }).exactOptional(),
})

export type QuoteResponse = z.infer<typeof QuoteResponseSchema>

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}

export const getQodHandler = defineHandler({
  query: z.object({
    category: z.string().exactOptional(),
    language: z.string().default('en').exactOptional(),
  }),
  response: QuoteResponseSchema,
})

export const getQodCategoriesHandler = defineHandler({
  query: z.object({
    language: z.string().default('en').exactOptional(),
    detailed: z.stringbool().default(false).exactOptional(),
  }),
})

export const getQodLanguagesHandler = defineHandler({})

export const getQshowHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const putQshowHandler = defineHandler({
  query: z.object({
    title: z.string(),
    description: z.string().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const deleteQshowHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const patchQshowHandler = defineHandler({
  query: z.object({
    id: z.string(),
    title: z.string().exactOptional(),
    description: z.string().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getQshowListHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    public: z.stringbool().default(false).exactOptional(),
  }),
})

export const getQshowQuotesHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const postQshowQuotesAddHandler = defineHandler({
  query: z.object({ id: z.string(), quoteid: z.string() }),
})

export const postQshowQuotesRemoveHandler = defineHandler({
  query: z.object({ id: z.string(), quoteid: z.string() }),
})

export const getQuoteHandler = defineHandler({
  query: z.object({ id: z.string().exactOptional() }),
  response: QuoteResponseSchema,
})

export const putQuoteHandler = defineHandler({
  query: z.object({
    quote: z.string(),
    author: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    language: z.string().default('en').exactOptional(),
  }),
})

export const postQuoteHandler = defineHandler({
  query: z.object({
    quote: z.string(),
    author: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    language: z.string().default('en').exactOptional(),
  }),
})

export const deleteQuoteHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const patchQuoteHandler = defineHandler({
  query: z.object({
    id: z.string(),
    quote: z.string().exactOptional(),
    author: z.string().exactOptional(),
    language: z.string().default('en').exactOptional(),
    tags: z.string().exactOptional(),
  }),
})

export const getQuoteAuthorsPopularHandler = defineHandler({
  query: z.object({
    language: z.string().default('en').exactOptional(),
    detailed: z.stringbool().default(false).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5)
      .exactOptional(),
  }),
})

export const getQuoteAuthorsSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    language: z.string().default('en').exactOptional(),
    detailed: z.stringbool().default(false).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getQuoteCategoriesPopularHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5)
      .exactOptional(),
  }),
})

export const getQuoteCategoriesSearchHandler = defineHandler({
  query: z.object({
    query: z.string().default('0').exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(2)
      .exactOptional(),
  }),
})

export const putQuoteDislikeHandler = defineHandler({ query: z.object({ quote_id: z.string() }) })

export const postQuoteDislikeHandler = defineHandler({ query: z.object({ quote_id: z.string() }) })

export const deleteQuoteDislikeHandler = defineHandler({
  query: z.object({ quote_id: z.string() }),
})

export const getQuoteImageHandler = defineHandler({
  query: z.object({ id: z.string(), binary: z.stringbool().default(true).exactOptional() }),
})

export const putQuoteImageHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    branding: z.stringbool().default(false).exactOptional(),
    include_transparent_layer: z.stringbool().default(true).exactOptional(),
  }),
})

export const deleteQuoteImageHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const postQuoteImageBackgroundHandler = defineHandler({
  form: z.object({
    image: z
      .file()
      .meta({ description: 'Image file to add to your collection (png/jpg/gif are supported)' }),
    tags: z.string().meta({ description: 'Optional comma separated tags' }).exactOptional(),
  }),
})

export const deleteQuoteImageBackgroundHandler = defineHandler({
  query: z.object({ id: z.string() }),
})

export const getQuoteImageBackgroundListHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getQuoteImageBackgroundSearchHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional() }),
})

export const postQuoteImageBackgroundTagsAddHandler = defineHandler({
  query: z.object({ id: z.string(), tags: z.string() }),
})

export const postQuoteImageBackgroundTagsRemoveHandler = defineHandler({
  query: z.object({ id: z.string(), tags: z.string() }),
})

export const postQuoteImageFontHandler = defineHandler({
  form: z.object({
    font: z
      .file()
      .meta({ description: 'Font file to add to your collection (ttf/otf are supported)' }),
    tags: z.string().meta({ description: 'Optional comma separated tags' }).exactOptional(),
  }),
})

export const deleteQuoteImageFontHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const getQuoteImageFontListHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getQuoteImageFontSearchHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional() }),
})

export const postQuoteImageFontTagsAddHandler = defineHandler({
  query: z.object({ id: z.string(), tags: z.string() }),
})

export const postQuoteImageFontTagsRemoveHandler = defineHandler({
  query: z.object({ id: z.string(), tags: z.string() }),
})

export const getQuoteImageSearchHandler = defineHandler({
  query: z.object({
    category: z.string().exactOptional(),
    author: z.string().exactOptional(),
    private: z.stringbool().default(false).exactOptional(),
  }),
})

export const putQuoteLikeHandler = defineHandler({ query: z.object({ quote_id: z.string() }) })

export const postQuoteLikeHandler = defineHandler({ query: z.object({ quote_id: z.string() }) })

export const deleteQuoteLikeHandler = defineHandler({ query: z.object({ quote_id: z.string() }) })

export const getQuoteListHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
  }),
})

export const getQuoteRandomHandler = defineHandler({
  query: z.object({
    language: z.string().default('en').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: QuoteResponseSchema,
})

export const getQuoteSearchHandler = defineHandler({
  query: z.object({
    category: z.string().exactOptional(),
    author: z.string().exactOptional(),
    minlength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    maxlength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(300)
      .exactOptional(),
    query: z.string().exactOptional(),
    private: z.stringbool().default(false).exactOptional(),
    language: z.string().default('en').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    sfw: z.stringbool().default(false).exactOptional(),
  }),
  response: QuoteResponseSchema,
})

export const postQuoteTagsAddHandler = defineHandler({
  query: z.object({ id: z.string(), tags: z.string() }),
})

export const postQuoteTagsRemoveHandler = defineHandler({
  query: z.object({ id: z.string(), tags: z.string() }),
})
