import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PatchRequestSchema,
  PlanRequestPOSTSchema,
  SubscriptionActivateRequestSchema,
  SubscriptionCancelRequestSchema,
  SubscriptionCaptureRequestSchema,
  SubscriptionRequestPostSchema,
  SubscriptionReviseRequestSchema,
  SubscriptionSuspendRequestSchema,
  UpdatePricingSchemesListRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/billing/plans',
    tbValidator(
      'query',
      Type.Object({
        product_id: Type.Optional(Type.String({ minLength: 6, maxLength: 50 })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100000,
              () => 'must be <= 100000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        total_required: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ prefer: Type.Optional(Type.String({ default: 'return=minimal' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans',
    tbValidator(
      'header',
      Type.Object({
        prefer: Type.Optional(Type.String({ default: 'return=minimal' })),
        'paypal-request-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', PlanRequestPOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/plans/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/billing/plans/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/activate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/deactivate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/update-pricing-schemes',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdatePricingSchemesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions',
    tbValidator(
      'header',
      Type.Object({
        prefer: Type.Optional(Type.String({ default: 'return=minimal' })),
        'paypal-request-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', SubscriptionRequestPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ fields: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/billing/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/revise',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SubscriptionReviseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/suspend',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SubscriptionSuspendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/cancel',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SubscriptionCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/activate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SubscriptionActivateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/capture',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'paypal-request-id': Type.Optional(Type.String()) })),
    tbValidator('json', SubscriptionCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id/transactions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_time: Type.String({
          pattern:
            '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
          minLength: 20,
          maxLength: 64,
        }),
        end_time: Type.String({
          pattern:
            '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
          minLength: 20,
          maxLength: 64,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
