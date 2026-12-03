import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const logsHandler = new Hono()
  .get('/logs/dnsmasq', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/ftl',
    sValidator(
      'query',
      type({
        'nextID?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/webserver', (c) => { throw new Error('Not implemented') })
