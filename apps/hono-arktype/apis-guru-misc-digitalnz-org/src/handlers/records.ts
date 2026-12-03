import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recordsHandler = new Hono()
  .get(
    '/records/:record_id.:format',
    sValidator(
      'param',
      type({
        record_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        format: "'json' | 'xml'",
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator('header', type({ 'authentication-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/records/:record_id/more_like_this.:format',
    sValidator(
      'param',
      type({
        record_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        format: "'json' | 'xml'",
      }),
    ),
    sValidator(
      'query',
      type({ 'fields?': 'string', 'mlt_fields?': 'string', 'filtering?': 'string' }),
    ),
    sValidator('header', type({ 'authentication-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
