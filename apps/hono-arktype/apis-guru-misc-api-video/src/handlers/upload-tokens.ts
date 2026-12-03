import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TokenCreatePayloadSchema } from '../components'

export const uploadTokensHandler = new Hono()
  .get(
    '/upload-tokens',
    sValidator(
      'query',
      type({
        'sortBy?': "'createdAt' | 'ttl'",
        'sortOrder?': "'asc' | 'desc'",
        'currentPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/upload-tokens', sValidator('json', TokenCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/upload-tokens/:uploadToken',
    sValidator('param', type({ uploadToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/upload-tokens/:uploadToken',
    sValidator('param', type({ uploadToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
