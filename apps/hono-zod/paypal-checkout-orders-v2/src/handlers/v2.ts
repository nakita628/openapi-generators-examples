import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'paypal-request-id': z
          .string()
          .regex(/^[\S\s]*$/)
          .min(1)
          .max(108)
          .exactOptional(),
        'paypal-partner-attribution-id': z
          .string()
          .regex(/^[\S\s]*$/)
          .min(1)
          .max(36)
          .exactOptional(),
        'paypal-client-metadata-id': GuidSchema.exactOptional(),
        prefer: z
          .string()
          .regex(/^[a-zA-Z=,-]*$/)
          .min(1)
          .max(25)
          .default('return=minimal')
          .exactOptional(),
        authorization: StandardHeaderSchemaSchema.exactOptional(),
        'paypal-auth-assertion': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/checkout/orders/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .string()
          .regex(/^[a-z_]*$/)
          .min(0)
          .max(2147483647)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: StandardHeaderSchemaSchema.exactOptional(),
        'paypal-auth-assertion': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: StandardHeaderSchemaSchema.exactOptional(),
        'paypal-auth-assertion': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/confirm-payment-source',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'paypal-client-metadata-id': GuidSchema.exactOptional(),
        authorization: StandardHeaderSchemaSchema.exactOptional(),
        'paypal-auth-assertion': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          })
          .exactOptional(),
        prefer: z
          .string()
          .regex(/^[a-zA-Z=]*$/)
          .min(1)
          .max(25)
          .default('return=minimal')
          .exactOptional(),
      }),
    ),
    sValidator('json', ConfirmOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/authorize',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'paypal-request-id': z
          .string()
          .regex(/^[\S\s]*$/)
          .min(1)
          .max(108)
          .exactOptional(),
        prefer: z
          .string()
          .regex(/^[a-zA-Z=,-]*$/)
          .min(1)
          .max(25)
          .default('return=minimal')
          .exactOptional(),
        'paypal-client-metadata-id': GuidSchema.exactOptional(),
        authorization: StandardHeaderSchemaSchema.exactOptional(),
        'paypal-auth-assertion': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrderAuthorizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/capture',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'paypal-request-id': z
          .string()
          .regex(/^[\S\s]*$/)
          .min(1)
          .max(108)
          .exactOptional(),
        prefer: z
          .string()
          .regex(/^[a-zA-Z=,-]*$/)
          .min(1)
          .max(25)
          .default('return=minimal')
          .exactOptional(),
        'paypal-client-metadata-id': GuidSchema.exactOptional(),
        authorization: StandardHeaderSchemaSchema.exactOptional(),
        'paypal-auth-assertion': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrderCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/:id/track',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: StandardHeaderSchemaSchema.exactOptional(),
        'paypal-auth-assertion': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', OrderTrackerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/checkout/orders/:id/trackers/:tracker_id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        tracker_id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: StandardHeaderSchemaSchema.exactOptional(),
        'paypal-auth-assertion': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/checkout/orders/order-update-callback',
    sValidator('header', z.object({ authorization: StandardHeaderSchemaSchema.exactOptional() })),
    sValidator('json', OrderUpdateCallbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
