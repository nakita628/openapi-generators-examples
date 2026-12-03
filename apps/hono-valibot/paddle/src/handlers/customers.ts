import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusQuerySchema),
          ),
          ['active'],
        ),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/addresses',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    sValidator('json', AddressCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/addresses/:address_id',
    sValidator('param', v.object({ address_id: v.string(), customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/addresses/:address_id',
    sValidator('param', v.object({ address_id: v.string(), customer_id: CustomerIdSchema })),
    sValidator('json', AddressUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusQuerySchema),
          ),
          ['active'],
        ),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/businesses',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    sValidator('json', BusinessCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses/:business_id',
    sValidator('param', v.object({ business_id: v.string(), customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/businesses/:business_id',
    sValidator('param', v.object({ business_id: v.string(), customer_id: CustomerIdSchema })),
    sValidator('json', BusinessUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers',
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        email: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(100),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StatusQuerySchema),
          ),
          ['active'],
        ),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', sValidator('json', CustomerCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:customer_id',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    sValidator('json', CustomerUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/credit-balances',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          currency_code: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/auth-token',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/portal-sessions',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    sValidator('json', CustomerPortalSessionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods',
    sValidator('param', v.object({ customer_id: CustomerIdSchema })),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        address_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        supports_checkout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator('param', v.object({ customer_id: CustomerIdSchema, payment_method_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator('param', v.object({ customer_id: CustomerIdSchema, payment_method_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
