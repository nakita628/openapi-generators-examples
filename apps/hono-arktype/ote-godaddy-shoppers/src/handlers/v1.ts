import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SecretSchema, ShopperUpdateSchema, SubaccountCreateSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/shoppers/subaccount', sValidator('json', SubaccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shoppers/:shopperId',
    sValidator('param', type({ shopperId: 'string' })),
    sValidator(
      'query',
      type({
        'includes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'customerId'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shoppers/:shopperId',
    sValidator('param', type({ shopperId: 'string' })),
    sValidator('json', ShopperUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shoppers/:shopperId',
    sValidator(
      'param',
      type({
        shopperId: type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
      }),
    ),
    sValidator('query', type({ auditClientIp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shoppers/:shopperId/factors/password',
    sValidator('param', type({ shopperId: 'string' })),
    sValidator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shoppers/:shopperId/status',
    sValidator(
      'param',
      type({
        shopperId: type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
      }),
    ),
    sValidator('query', type({ auditClientIp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
