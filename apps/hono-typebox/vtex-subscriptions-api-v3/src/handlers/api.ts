import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SubscriptionGroupRequestSchema,
  SubscriptionThinItemRequestSchema,
  SubscriptionUpdateRequestV3Schema,
  UpdateItemInputSchema,
  SettingsSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/rns/pub/cycles',
    tbValidator(
      'query',
      Type.Object({
        beginDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        customerEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/cycles/:cycleId',
    tbValidator('param', Type.Object({ cycleId: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/cycles/:cycleId/retry',
    tbValidator('param', Type.Object({ cycleId: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        customerEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        addressId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        paymentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        planId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        nextPurchaseDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        originalOrderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', SubscriptionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions/simulate',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', SubscriptionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/rns/pub/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['4002961'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', SubscriptionUpdateRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions/:id/items',
    tbValidator('param', Type.Object({ id: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', SubscriptionThinItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rns/pub/subscriptions/:id/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([Type.String(), Type.Null()]),
        itemId: Type.Union([Type.String(), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/rns/pub/subscriptions/:id/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([Type.String(), Type.Null()]),
        itemId: Type.Union([Type.String(), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', UpdateItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions/:id/simulate',
    tbValidator('param', Type.Object({ id: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/subscriptions/:subscriptionId/conversation-message',
    tbValidator(
      'param',
      Type.Object({ subscriptionId: Type.Optional(Type.String({ default: '123456789abc' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/plans',
    tbValidator(
      'query',
      Type.Object({
        periodicity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        interval: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/plans/:id',
    tbValidator('param', Type.Object({ id: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/reports',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pvt/reports/:reportName/documents',
    tbValidator('param', Type.Object({ reportName: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String({ default: 'receiver@email.com' })),
        beginDate: Type.Optional(Type.String({ default: '2022-09-01' })),
        endDate: Type.Optional(Type.String({ default: '2022-10-01' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/reports/:reportName/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        reportName: Type.Union([Type.String(), Type.Null()]),
        documentId: Type.Union([Type.String(), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/settings',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/settings',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
