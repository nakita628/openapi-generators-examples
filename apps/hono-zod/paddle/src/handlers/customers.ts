import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusQuerySchema),
          )
          .default(['active'])
          .exactOptional(),
        search: z.string().max(100).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/addresses',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    sValidator('json', AddressCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/addresses/:address_id',
    sValidator('param', z.object({ address_id: z.string(), customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/addresses/:address_id',
    sValidator('param', z.object({ address_id: z.string(), customer_id: CustomerIdSchema })),
    sValidator('json', AddressUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusQuerySchema),
          )
          .default(['active'])
          .exactOptional(),
        search: z.string().max(100).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/businesses',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    sValidator('json', BusinessCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses/:business_id',
    sValidator('param', z.object({ business_id: z.string(), customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/businesses/:business_id',
    sValidator('param', z.object({ business_id: z.string(), customer_id: CustomerIdSchema })),
    sValidator('json', BusinessUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        email: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusQuerySchema),
          )
          .default(['active'])
          .exactOptional(),
        search: z.string().max(100).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', sValidator('json', CustomerCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:customer_id',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    sValidator('json', CustomerUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/credit-balances',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      z.object({
        currency_code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/auth-token',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/portal-sessions',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    sValidator('json', CustomerPortalSessionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods',
    sValidator('param', z.object({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        address_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        supports_checkout: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator('param', z.object({ customer_id: CustomerIdSchema, payment_method_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator('param', z.object({ customer_id: CustomerIdSchema, payment_method_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
