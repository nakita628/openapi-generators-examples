import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scriptsHandler = new Hono()
  .get('/scripts/hub/get/:path', sValidator('param', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/scripts/hub/get_full/:path', sValidator('param', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/scripts/hub/pick/:path', sValidator('param', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/hub/top',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app?': 'string',
        'kind?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
