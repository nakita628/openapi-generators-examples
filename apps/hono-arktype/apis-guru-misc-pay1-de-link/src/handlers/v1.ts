import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LinkCreateRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        merchantId: type('string').and(/[0-9]+/),
        accountId: type('string').and(/[0-9]+/),
        portalId: type('string').and(/[0-9]+/),
        mode: type('string').and(/live|test/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/payment-links', sValidator('json', LinkCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payment-links/:linkId',
    sValidator(
      'param',
      type({ linkId: type('string').and(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-links/:linkId',
    sValidator(
      'param',
      type({ linkId: type('string').and(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }),
    ),
    sValidator('json', LinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
