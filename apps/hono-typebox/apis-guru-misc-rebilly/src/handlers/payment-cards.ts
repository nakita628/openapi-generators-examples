import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PaymentCardCreatePlainSchema,
  PaymentCardCreateTokenSchema,
  PaymentCardUpdatePlainSchema,
  ResourceIdSchema,
} from '../components'

export const paymentCardsHandler = new Hono()
  .get(
    '/payment-cards',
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
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Array(Type.String())),
        q: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-cards',
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', Type.Union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment-cards/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment-cards/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', Type.Union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/payment-cards/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', PaymentCardUpdatePlainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-cards/:id/deactivation',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
    ),
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
