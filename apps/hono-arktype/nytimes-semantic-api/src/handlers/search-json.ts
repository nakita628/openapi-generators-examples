import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  sValidator(
    'query',
    type({
      query: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fields?':
        "'all' | 'pages' | 'ticker_symbol' | 'links' | 'taxonomy' | 'combinations' | 'geocodes' | 'article_list' | 'scope_notes' | 'search_api_query'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
