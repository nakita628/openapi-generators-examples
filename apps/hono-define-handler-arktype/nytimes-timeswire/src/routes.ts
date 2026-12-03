import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArticleSchema = type({
  'abstract?': 'string',
  'blog_name?': 'string',
  'byline?': 'string',
  'created_date?': 'string',
  'des_facet?': 'string[]',
  'geo_facet?': 'string[]',
  'headline?': 'string',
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
  'org_facet?': 'string',
  'per_facet?': 'string[]',
  'published_date?': 'string',
  'related_urls?': type(type({ 'suggested_link_text?': 'string', 'url?': 'string' })).array(),
  'section?': 'string',
  'short_url?': 'string',
  'source?': 'string',
  'subsection?': 'string',
  'thumbnail_standard?': 'string',
  'title?': 'string',
  'updated_date?': 'string',
  'url?': 'string',
})

export type Article = typeof ArticleSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getContentJsonHandler = defineHandler({
  query: { '~standard': type({ url: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ArticleSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})

export const getContentSourceSectionJsonHandler = defineHandler({
  param: { '~standard': type({ source: "'all' | 'nyt' | 'iht'", section: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ArticleSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})

export const getContentSourceSectionTimePeriodJsonHandler = defineHandler({
  param: {
    '~standard': type({
      source: "'all' | 'nyt' | 'iht'",
      section: 'string',
      'time-period': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ArticleSchema).array(),
      'status?': 'string',
    })['~standard'],
  },
})
