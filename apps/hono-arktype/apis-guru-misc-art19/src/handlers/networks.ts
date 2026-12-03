import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const networksHandler = new Hono()
  .get(
    '/networks',
    sValidator(
      'query',
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'q?': 'string',
        'ad_rep_account_id?': 'string.uuid',
        'ad_deal_status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'active' | 'inactive' | 'pending_active' | 'pending_inactive'").array(),
        ),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'created_at' | 'name' | 'updated_at'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/networks/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
