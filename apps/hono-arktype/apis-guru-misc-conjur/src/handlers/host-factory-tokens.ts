import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hostFactoryTokensHandler = new Hono()
  .post(
    '/host_factory_tokens',
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    sValidator(
      'form',
      type({
        'cidr?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Number of host tokens to create'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of host tokens to create'),
        expiration: type('string').describe(
          '`ISO 8601 datetime` denoting a requested expiration time.',
        ),
        host_factory: type('string').describe('Fully qualified host factory ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/host_factory_tokens/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
