import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CustomFieldSchema, ResourceIdSchema } from '../components'

export const customFieldsHandler = new Hono()
  .get(
    '/custom-fields/:resource',
    tbValidator(
      'param',
      Type.Object({
        resource: Type.Union([
          Type.Literal('customers'),
          Type.Literal('payment-instruments'),
          Type.Literal('subscriptions'),
          Type.Literal('transactions'),
          Type.Literal('websites'),
          Type.Literal('products'),
          Type.Literal('plans'),
          Type.Literal('bump-offers'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom-fields/:resource/:name',
    tbValidator(
      'param',
      Type.Object({
        resource: Type.Union([
          Type.Literal('customers'),
          Type.Literal('payment-instruments'),
          Type.Literal('subscriptions'),
          Type.Literal('transactions'),
          Type.Literal('websites'),
          Type.Literal('products'),
          Type.Literal('plans'),
          Type.Literal('bump-offers'),
        ]),
        name: Type.String({ pattern: '^[\\w-]+$', maxLength: 60 }),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom-fields/:resource/:name',
    tbValidator(
      'param',
      Type.Object({
        resource: Type.Union([
          Type.Literal('customers'),
          Type.Literal('payment-instruments'),
          Type.Literal('subscriptions'),
          Type.Literal('transactions'),
          Type.Literal('websites'),
          Type.Literal('products'),
          Type.Literal('plans'),
          Type.Literal('bump-offers'),
        ]),
        name: Type.String({ pattern: '^[\\w-]+$', maxLength: 60 }),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
