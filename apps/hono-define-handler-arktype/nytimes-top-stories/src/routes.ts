import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArticleSchema = type({
  'abstract?': 'string',
  'byline?': 'string',
  'created_date?': 'string',
  'des_facet?': 'string[]',
  'geo_facet?': 'string[]',
  'item_type?': 'string',
  'kicker?': 'string',
  'material_type_facet?': 'string',
  'multimedia?': type(
    type({
      'caption?': 'string',
      'copyright?': 'string',
      'format?': 'string',
      'height?': 'number.integer',
      'subtype?': 'string',
      'type?': 'string',
      'url?': 'string',
      'width?': 'number.integer',
    }),
  ).array(),
  'org_facet?': 'string[]',
  'per_facet?': 'string[]',
  'published_date?': 'string',
  'related_urls?': type(type({ 'suggested_link_text?': 'string', 'url?': 'string' })).array(),
  'section?': 'string',
  'short_url?': 'string',
  'subsection?': 'string',
  'thumbnail_standard?': 'string',
  'title?': 'string',
  'updated_date?': 'string',
  'url?': 'string',
})

export type Article = typeof ArticleSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getSectionFormatHandler = defineHandler({
  param: {
    '~standard': type({
      section: type.enumerated(
        'home',
        'opinion',
        'world',
        'national',
        'politics',
        'upshot',
        'nyregion',
        'business',
        'technology',
        'science',
        'health',
        'sports',
        'arts',
        'books',
        'movies',
        'theater',
        'sundayreview',
        'fashion',
        'tmagazine',
        'food',
        'travel',
        'magazine',
        'realestate',
        'automobiles',
        'obituaries',
        'insider',
      ),
      format: "'json' | 'jsonp'",
    })['~standard'],
  },
  query: { '~standard': type({ 'callback?': 'string' })['~standard'] },
  response: { '~standard': type({ 'results?': type(ArticleSchema).array() })['~standard'] },
})
