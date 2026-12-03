import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DocSchema = type({
  '_id?': 'string',
  'abstract?': 'string',
  'blog?': 'unknown[]',
  'byline?': type({ 'organization?': 'string', 'original?': 'string', 'person?': 'unknown[]' }),
  'document_type?': 'string',
  'headline?': type({ 'kicker?': 'string', 'main?': 'string' }),
  'keywords?': type({ 'name?': 'string', 'rank?': 'string', 'value?': 'string' }),
  'lead_paragraph?': 'string',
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
  'news_desk?': 'string',
  'print_page?': 'string',
  'pub_date?': 'string',
  'section_name?': 'string',
  'slideshow_credits?': 'string',
  'snippet?': 'string',
  'source?': 'string',
  'subsection_name?': 'string',
  'type_of_material?': 'string',
  'web_url?': 'string',
  'word_count?': 'string',
})

export type Doc = typeof DocSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getYearMonthJsonHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1851 & number.integer <= 2030',
        ),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'response?': type({
        'docs?': type(DocSchema).array(),
        'meta?': type({
          'hits?': 'number.integer',
          'offset?': 'number.integer',
          'time?': 'number.integer',
        }),
      }),
    })['~standard'],
  },
})
