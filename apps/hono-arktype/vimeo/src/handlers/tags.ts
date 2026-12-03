import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tagsHandler = new Hono()
  .get('/tags/:word', sValidator('param', type({ word: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tags/:word/videos',
    sValidator('param', type({ word: 'string' })),
    sValidator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': "'created_time' | 'duration' | 'name'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
