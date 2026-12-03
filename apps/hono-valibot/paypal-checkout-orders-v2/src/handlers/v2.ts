import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        'paypal-request-id': v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(108)),
        ),
        'paypal-partner-attribution-id': v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(36)),
        ),
        'paypal-client-metadata-id': v.optional(GuidSchema),
        prefer: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z=,-]*$/), v.minCodePoints(1), v.maxCodePoints(25)),
          'return=minimal',
        ),
        authorization: v.optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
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
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.regex(/^[a-z_]*$/),
            v.minCodePoints(0),
            v.maxCodePoints(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          authorization: StandardHeaderSchemaSchema,
          'paypal-auth-assertion': v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          authorization: StandardHeaderSchemaSchema,
          'paypal-auth-assertion': v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/confirm-payment-source',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'paypal-client-metadata-id': v.optional(GuidSchema),
        authorization: v.optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
        ),
        prefer: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z=]*$/), v.minCodePoints(1), v.maxCodePoints(25)),
          'return=minimal',
        ),
      }),
    ),
    sValidator('json', ConfirmOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/authorize',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'paypal-request-id': v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(108)),
        ),
        prefer: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z=,-]*$/), v.minCodePoints(1), v.maxCodePoints(25)),
          'return=minimal',
        ),
        'paypal-client-metadata-id': v.optional(GuidSchema),
        authorization: v.optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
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
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'paypal-request-id': v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(108)),
        ),
        prefer: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z=,-]*$/), v.minCodePoints(1), v.maxCodePoints(25)),
          'return=minimal',
        ),
        'paypal-client-metadata-id': v.optional(GuidSchema),
        authorization: v.optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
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
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          authorization: StandardHeaderSchemaSchema,
          'paypal-auth-assertion': v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', OrderTrackerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id/trackers/:tracker_id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        tracker_id: v.pipe(
          v.string(),
          v.regex(/^[A-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          authorization: StandardHeaderSchemaSchema,
          'paypal-auth-assertion': v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/order-update-callback',
    sValidator('header', v.partial(v.object({ authorization: StandardHeaderSchemaSchema }))),
    sValidator('json', OrderUpdateCallbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
