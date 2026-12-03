import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NewQuoteSchema = type({
  'author?': type('string').describe('Author name of quote.'),
  quote: type('string').describe('The Quote.'),
  'tags?': type('string[]').describe('Array of tags/categories.'),
})

export type NewQuote = typeof NewQuoteSchema.infer

export const QuoteSchema = type(NewQuoteSchema).and(
  type({
    id: type('string').describe(
      'Unique identifier representing a specific quote in theysaidso.com.',
    ),
    'image?': type('string').describe(
      'Image URL that can be used for background to display this quote.',
    ),
    'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Length of the quote string.',
    ),
  }),
)

export type Quote = typeof QuoteSchema.infer

export const QODSchema = type(QuoteSchema).and(
  type({ date: type('string').describe('Date this quote of the day belongs to') }),
)

export type QOD = typeof QODSchema.infer

export const QuoteResponseSchema = type({
  'contents?': type({ 'quotes?': type(QuoteSchema).array().describe('List of quotes') }),
  'success?': type('string').describe('Metadata about this successful call'),
})

export type QuoteResponse = typeof QuoteResponseSchema.infer

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}

export const getQodHandler = defineHandler({
  query: { '~standard': type({ 'category?': 'string', 'language?': 'string' })['~standard'] },
  response: { '~standard': QuoteResponseSchema['~standard'] },
})

export const getQodCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getQodLanguagesHandler = defineHandler({})

export const getQshowHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putQshowHandler = defineHandler({
  query: {
    '~standard': type({
      title: 'string',
      'description?': 'string',
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const deleteQshowHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchQshowHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'title?': 'string',
      'description?': 'string',
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getQshowListHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getQshowQuotesHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postQshowQuotesAddHandler = defineHandler({
  query: { '~standard': type({ id: 'string', quoteid: 'string' })['~standard'] },
})

export const postQshowQuotesRemoveHandler = defineHandler({
  query: { '~standard': type({ id: 'string', quoteid: 'string' })['~standard'] },
})

export const getQuoteHandler = defineHandler({
  query: { '~standard': type({ 'id?': 'string' })['~standard'] },
  response: { '~standard': QuoteResponseSchema['~standard'] },
})

export const putQuoteHandler = defineHandler({
  query: {
    '~standard': type({
      quote: 'string',
      'author?': 'string',
      'tags?': 'string',
      'language?': 'string',
    })['~standard'],
  },
})

export const postQuoteHandler = defineHandler({
  query: {
    '~standard': type({
      quote: 'string',
      'author?': 'string',
      'tags?': 'string',
      'language?': 'string',
    })['~standard'],
  },
})

export const deleteQuoteHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchQuoteHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'quote?': 'string',
      'author?': 'string',
      'language?': 'string',
      'tags?': 'string',
    })['~standard'],
  },
})

export const getQuoteAuthorsPopularHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getQuoteAuthorsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'language?': 'string',
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getQuoteCategoriesPopularHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getQuoteCategoriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const putQuoteDislikeHandler = defineHandler({
  query: { '~standard': type({ quote_id: 'string' })['~standard'] },
})

export const postQuoteDislikeHandler = defineHandler({
  query: { '~standard': type({ quote_id: 'string' })['~standard'] },
})

export const deleteQuoteDislikeHandler = defineHandler({
  query: { '~standard': type({ quote_id: 'string' })['~standard'] },
})

export const getQuoteImageHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'binary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putQuoteImageHandler = defineHandler({
  query: {
    '~standard': type({
      quote_id: 'string',
      'bgimage_id?': 'string',
      'bg_color?': 'string',
      'font_id?': 'string',
      'text_color?': 'string',
      'text_size?': 'string',
      'halign?': 'string',
      'valign?': 'string',
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'branding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_transparent_layer?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const deleteQuoteImageHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postQuoteImageBackgroundHandler = defineHandler({
  form: {
    '~standard': type({
      image: type('File').describe(
        'Image file to add to your collection (png/jpg/gif are supported)',
      ),
      'tags?': type('string').describe('Optional comma separated tags'),
    })['~standard'],
  },
})

export const deleteQuoteImageBackgroundHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getQuoteImageBackgroundListHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getQuoteImageBackgroundSearchHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
})

export const postQuoteImageBackgroundTagsAddHandler = defineHandler({
  query: { '~standard': type({ id: 'string', tags: 'string' })['~standard'] },
})

export const postQuoteImageBackgroundTagsRemoveHandler = defineHandler({
  query: { '~standard': type({ id: 'string', tags: 'string' })['~standard'] },
})

export const postQuoteImageFontHandler = defineHandler({
  form: {
    '~standard': type({
      font: type('File').describe('Font file to add to your collection (ttf/otf are supported)'),
      'tags?': type('string').describe('Optional comma separated tags'),
    })['~standard'],
  },
})

export const deleteQuoteImageFontHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getQuoteImageFontListHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getQuoteImageFontSearchHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
})

export const postQuoteImageFontTagsAddHandler = defineHandler({
  query: { '~standard': type({ id: 'string', tags: 'string' })['~standard'] },
})

export const postQuoteImageFontTagsRemoveHandler = defineHandler({
  query: { '~standard': type({ id: 'string', tags: 'string' })['~standard'] },
})

export const getQuoteImageSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'category?': 'string',
      'author?': 'string',
      'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putQuoteLikeHandler = defineHandler({
  query: { '~standard': type({ quote_id: 'string' })['~standard'] },
})

export const postQuoteLikeHandler = defineHandler({
  query: { '~standard': type({ quote_id: 'string' })['~standard'] },
})

export const deleteQuoteLikeHandler = defineHandler({
  query: { '~standard': type({ quote_id: 'string' })['~standard'] },
})

export const getQuoteListHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getQuoteRandomHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteResponseSchema['~standard'] },
})

export const getQuoteSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'category?': 'string',
      'author?': 'string',
      'minlength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxlength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': 'string',
      'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': QuoteResponseSchema['~standard'] },
})

export const postQuoteTagsAddHandler = defineHandler({
  query: { '~standard': type({ id: 'string', tags: 'string' })['~standard'] },
})

export const postQuoteTagsRemoveHandler = defineHandler({
  query: { '~standard': type({ id: 'string', tags: 'string' })['~standard'] },
})
