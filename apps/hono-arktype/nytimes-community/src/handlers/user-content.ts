import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userContentHandler = new Hono()
  .get('/user-content/by-date.json', sValidator('query', type({ 'date?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user-content/recent.json', (c) => { throw new Error('Not implemented') })
  .get('/user-content/url.json', sValidator('query', type({ 'url?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/user-content/user.json',
    sValidator(
      'query',
      type({
        'userID?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
