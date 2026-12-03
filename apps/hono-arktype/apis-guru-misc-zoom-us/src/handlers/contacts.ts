import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const contactsHandler = new Hono().get(
  '/contacts',
  sValidator(
    'query',
    type({
      search_key: 'string',
      'query_presence_status?': 'string',
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 25'),
      'next_page_token?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
