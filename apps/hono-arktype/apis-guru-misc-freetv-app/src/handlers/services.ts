import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const servicesHandler = new Hono().get(
  '/services',
  sValidator(
    'query',
    type({
      mobile: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      funcs: "'getLatestNewsForChatGPT'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
