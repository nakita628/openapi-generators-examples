import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddressCreateSchema,
  CustomerIdSchema,
  StatusQuerySchema,
  AddressUpdateSchema,
  BusinessCreateSchema,
  BusinessUpdateSchema,
  CustomerCreateSchema,
  CustomerUpdateSchema,
  CustomerPortalSessionCreateSchema,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers/:customer_id/addresses',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/addresses',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    sValidator('json', AddressCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/addresses/:address_id',
    sValidator('param', type({ address_id: 'string', customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/addresses/:address_id',
    sValidator('param', type({ address_id: 'string', customer_id: CustomerIdSchema })),
    sValidator('json', AddressUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/businesses',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    sValidator('json', BusinessCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses/:business_id',
    sValidator('param', type({ business_id: 'string', customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/businesses/:business_id',
    sValidator('param', type({ business_id: 'string', customer_id: CustomerIdSchema })),
    sValidator('json', BusinessUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'email?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', sValidator('json', CustomerCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:customer_id',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    sValidator('json', CustomerUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/credit-balances',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      type({
        'currency_code?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/auth-token',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/portal-sessions',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    sValidator('json', CustomerPortalSessionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods',
    sValidator('param', type({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'address_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_by?': 'string',
        'supports_checkout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator('param', type({ customer_id: CustomerIdSchema, payment_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator('param', type({ customer_id: CustomerIdSchema, payment_method_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
