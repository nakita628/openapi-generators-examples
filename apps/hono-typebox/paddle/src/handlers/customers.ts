import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(StatusQuerySchema, { default: ['active'] })),
        search: Type.Optional(Type.String({ maxLength: 100 })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/addresses',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    tbValidator('json', AddressCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/addresses/:address_id',
    tbValidator('param', Type.Object({ address_id: Type.String(), customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/addresses/:address_id',
    tbValidator('param', Type.Object({ address_id: Type.String(), customer_id: CustomerIdSchema })),
    tbValidator('json', AddressUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(StatusQuerySchema, { default: ['active'] })),
        search: Type.Optional(Type.String({ maxLength: 100 })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/businesses',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    tbValidator('json', BusinessCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses/:business_id',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String(), customer_id: CustomerIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/businesses/:business_id',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String(), customer_id: CustomerIdSchema }),
    ),
    tbValidator('json', BusinessUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        email: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        status: Type.Optional(Type.Array(StatusQuerySchema, { default: ['active'] })),
        search: Type.Optional(Type.String({ maxLength: 100 })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', tbValidator('json', CustomerCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:customer_id',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    tbValidator('json', CustomerUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/credit-balances',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    tbValidator('query', Type.Object({ currency_code: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/auth-token',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/portal-sessions',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    tbValidator('json', CustomerPortalSessionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods',
    tbValidator('param', Type.Object({ customer_id: CustomerIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        address_id: Type.Optional(Type.Array(Type.String())),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        supports_checkout: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({ customer_id: CustomerIdSchema, payment_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    tbValidator(
      'param',
      Type.Object({ customer_id: CustomerIdSchema, payment_method_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
