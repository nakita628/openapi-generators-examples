import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
      'header',
      type({
        'paypal-request-id?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 108 || ctx.mustBe('at most 108 characters')),
        'paypal-partner-attribution-id?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'paypal-client-metadata-id?': GuidSchema,
        'prefer?': type('string')
          .and(/^[a-zA-Z=,-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
        'authorization?': StandardHeaderSchemaSchema,
        'paypal-auth-assertion?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          ),
      }),
    ),
    sValidator('json', OrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/checkout/orders/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('string')
          .and(/^[a-z_]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'authorization?': StandardHeaderSchemaSchema,
        'paypal-auth-assertion?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'authorization?': StandardHeaderSchemaSchema,
        'paypal-auth-assertion?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          ),
      }),
    ),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/confirm-payment-source',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'paypal-client-metadata-id?': GuidSchema,
        'authorization?': StandardHeaderSchemaSchema,
        'paypal-auth-assertion?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          ),
        'prefer?': type('string')
          .and(/^[a-zA-Z=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      }),
    ),
    sValidator('json', ConfirmOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/authorize',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'paypal-request-id?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 108 || ctx.mustBe('at most 108 characters')),
        'prefer?': type('string')
          .and(/^[a-zA-Z=,-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
        'paypal-client-metadata-id?': GuidSchema,
        'authorization?': StandardHeaderSchemaSchema,
        'paypal-auth-assertion?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          ),
      }),
    ),
    sValidator('json', OrderAuthorizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/capture',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'paypal-request-id?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 108 || ctx.mustBe('at most 108 characters')),
        'prefer?': type('string')
          .and(/^[a-zA-Z=,-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
        'paypal-client-metadata-id?': GuidSchema,
        'authorization?': StandardHeaderSchemaSchema,
        'paypal-auth-assertion?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          ),
      }),
    ),
    sValidator('json', OrderCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/track',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'authorization?': StandardHeaderSchemaSchema,
        'paypal-auth-assertion?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          ),
      }),
    ),
    sValidator('json', OrderTrackerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id/trackers/:tracker_id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        tracker_id: type('string')
          .and(/^[A-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'authorization?': StandardHeaderSchemaSchema,
        'paypal-auth-assertion?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          ),
      }),
    ),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/order-update-callback',
    sValidator('header', type({ 'authorization?': StandardHeaderSchemaSchema })),
    sValidator('json', OrderUpdateCallbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
