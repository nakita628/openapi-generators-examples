import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SerpDataSchema = type({ query: 'string', website: 'string' })

export type SerpData = typeof SerpDataSchema.infer

export const ApikeySecurityScheme = {
  description:
    'You can view and manage your API keys in the [Dashboard](https://goog.io/dashboard)',
  in: 'header',
  name: 'apikey',
  type: 'apiKey',
}

export const getHandler = defineHandler({
  response: { '~standard': type({ 'status?': 'boolean' })['~standard'] },
})

export const getV1CrawlQueryHandler = defineHandler({
  param: { '~standard': type({ query: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'answer?': 'string', 'results?': 'string[]', 'total?': 'string' })[
      '~standard'
    ],
  },
})

export const getV1ImagesQueryHandler = defineHandler({
  param: { '~standard': type({ query: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'answers?': 'string[]',
      'image_results?': type(
        type({
          'image?': type({ 'alt?': 'string', 'src?': 'string' }),
          'link?': type({ 'domain?': 'string', 'href?': 'string', 'title?': 'string' }),
        }),
      ).array(),
      'results?': type(type({})).array(),
      'total?': 'number.integer',
    })['~standard'],
  },
})

export const getV1NewsQueryHandler = defineHandler({
  param: { '~standard': type({ query: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'entries?': type(
        type({
          'guidislink?': 'string',
          'id?': 'string',
          'link?': 'string',
          'links?': 'string',
          'published?': 'string',
          'published_parsed?': 'string',
          'source?': 'string',
          'sub_articles?': 'string',
          'summary?': 'string',
          'summary_detail?': 'string',
          'title?': 'string',
          'title_detail?': 'string',
        }),
      ).array(),
      'feed?': type({
        'generator?': 'string',
        'generator_detail?': 'string',
        'language?': 'string',
        'link?': 'string',
        'links?': 'string',
        'publisher?': 'string',
        'publisher_detail?': 'string',
        'rights?': 'string',
        'rights_detail?': 'string',
        'subtitle?': 'string',
        'subtitle_detail?': 'string',
        'title?': 'string',
        'updated?': 'string',
        'updated_parsed?': 'string',
      }),
    })['~standard'],
  },
})

export const getV1SearchQueryHandler = defineHandler({
  param: { '~standard': type({ query: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'answer?': 'string',
      'results?': type(
        type({ 'description?': 'string', 'link?': 'string', 'title?': 'string' }),
      ).array(),
      'total?': 'string',
    }).describe('results')['~standard'],
  },
})

export const postV1SerpIndexHandler = defineHandler({
  json: { '~standard': SerpDataSchema['~standard'] },
  response: {
    '~standard': type({
      'position?': 'number.integer',
      'query?': 'string',
      'searched_results?': 'number.integer',
      'website?': 'string',
    })['~standard'],
  },
})
