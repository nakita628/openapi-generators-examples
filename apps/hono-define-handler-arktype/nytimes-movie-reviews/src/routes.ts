import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CriticSchema = type({
  'bio?': 'string',
  'display_name?': 'string',
  'multimedia?': type({
    'resource?': type({
      'credit?': 'string',
      'height?': 'number.integer',
      'src?': 'string',
      'type?': 'string',
      'width?': 'number.integer',
    }),
  }),
  'seo_name?': 'string',
  'sort_name?': 'string',
  'status?': 'string',
})

export type Critic = typeof CriticSchema.infer

export const MovieSchema = type({
  'byline?': 'string',
  'critics_pick?': 'number.integer',
  'date_updated?': 'string',
  'display_title?': 'string',
  'headline?': 'string',
  'link?': type({ 'suggested_link_text?': 'string', 'type?': 'string', 'url?': 'string' }),
  'mpaa_rating?': 'string',
  'multimedia?': type({
    'resource?': type({
      'height?': 'number.integer',
      'src?': 'string',
      'type?': 'string',
      'width?': 'number.integer',
    }),
  }),
  'opening_date?': 'string',
  'publication_date?': 'string',
  'summary_short?': 'string',
})

export type Movie = typeof MovieSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getCriticsResourceTypeJsonHandler = defineHandler({
  param: { '~standard': type({ 'resource-type': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(CriticSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})

export const getReviewsSearchJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'critics-pick?': "'Y' | 'N'",
      'reviewer?': 'string',
      'publication-date?': 'string',
      'opening-date?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(MovieSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})

export const getReviewsResourceTypeJsonHandler = defineHandler({
  param: { '~standard': type({ 'resource-type': "'all' | 'picks'" })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': "'by-title' | 'by-publication-date' | 'by-opening-date'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(MovieSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})
