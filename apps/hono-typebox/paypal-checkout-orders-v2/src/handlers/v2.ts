import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  GuidSchema,
  StandardHeaderSchemaSchema,
  OrderRequestSchema,
  PatchRequestSchema,
  ConfirmOrderRequestSchema,
  OrderAuthorizeRequestSchema,
  OrderCaptureRequestSchema,
  OrderTrackerRequestSchema,
  OrderUpdateCallbackRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/checkout/orders',
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 108 }),
        ),
        'paypal-partner-attribution-id': Type.Optional(
          Type.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 36 }),
        ),
        'paypal-client-metadata-id': Type.Optional(GuidSchema),
        prefer: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z=,-]*$',
            minLength: 1,
            maxLength: 25,
            default: 'return=minimal',
          }),
        ),
        authorization: Type.Optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          }),
        ),
      }),
    ),
    tbValidator('json', OrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/checkout/orders/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.String({ pattern: '^[a-z_]*$', minLength: 0, maxLength: 2147483647 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          }),
        ),
      }),
    ),
    tbValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/confirm-payment-source',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'paypal-client-metadata-id': Type.Optional(GuidSchema),
        authorization: Type.Optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          }),
        ),
        prefer: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z=]*$',
            minLength: 1,
            maxLength: 25,
            default: 'return=minimal',
          }),
        ),
      }),
    ),
    tbValidator('json', ConfirmOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/authorize',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 108 }),
        ),
        prefer: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z=,-]*$',
            minLength: 1,
            maxLength: 25,
            default: 'return=minimal',
          }),
        ),
        'paypal-client-metadata-id': Type.Optional(GuidSchema),
        authorization: Type.Optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          }),
        ),
      }),
    ),
    tbValidator('json', OrderAuthorizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/capture',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({ pattern: '^[\\S\\s]*$', minLength: 1, maxLength: 108 }),
        ),
        prefer: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z=,-]*$',
            minLength: 1,
            maxLength: 25,
            default: 'return=minimal',
          }),
        ),
        'paypal-client-metadata-id': Type.Optional(GuidSchema),
        authorization: Type.Optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          }),
        ),
      }),
    ),
    tbValidator('json', OrderCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/track',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          }),
        ),
      }),
    ),
    tbValidator('json', OrderTrackerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id/trackers/:tracker_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
        tracker_id: Type.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          }),
        ),
      }),
    ),
    tbValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/order-update-callback',
    tbValidator(
      'header',
      Type.Object({ authorization: Type.Optional(StandardHeaderSchemaSchema) }),
    ),
    tbValidator('json', OrderUpdateCallbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
