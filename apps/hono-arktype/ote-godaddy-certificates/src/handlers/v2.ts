import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v2Handler = new Hono()
  .get(
    '/v2/certificates',
    sValidator(
      'query',
      type({
        entitlementId: 'string',
        'latest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/certificates/download',
    sValidator('query', type({ entitlementId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates',
    sValidator('param', type({ customerId: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/acme/externalAccountBinding',
    sValidator('param', type({ customerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId',
    sValidator('param', type({ customerId: 'string', certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications',
    sValidator('param', type({ customerId: 'string', certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications/:domain',
    sValidator('param', type({ customerId: 'string', certificateId: 'string', domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
