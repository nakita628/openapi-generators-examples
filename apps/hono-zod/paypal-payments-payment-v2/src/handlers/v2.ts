import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StandardHeaderSchemaSchema,
  CaptureRequestSchema,
  ReauthorizeRequestSchema,
  RefundRequestSchema,
  GuidSchema,
  FindEligibleMethodsRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/payments/authorizations/:authorization_id',
    sValidator(
      'param',
      z.object({
        authorization_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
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
  .post(
    '/v2/payments/authorizations/:authorization_id/capture',
    sValidator(
      'param',
      z.object({
        authorization_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'paypal-request-id': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description: 'A unique ID identifying the request header for idempotency purposes.',
          })
          .exactOptional(),
        prefer: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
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
    sValidator('json', CaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/reauthorize',
    sValidator(
      'param',
      z.object({
        authorization_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'paypal-request-id': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description: 'A unique ID identifying the request header for idempotency purposes.',
          })
          .exactOptional(),
        prefer: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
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
    sValidator('json', ReauthorizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/void',
    sValidator(
      'param',
      z.object({
        authorization_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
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
        'paypal-request-id': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description: 'A unique ID identifying the request header for idempotency purposes.',
          })
          .exactOptional(),
        prefer: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .default('return=minimal')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/captures/:capture_id',
    sValidator(
      'param',
      z.object({
        capture_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
      }),
    ),
    sValidator('header', z.object({ authorization: StandardHeaderSchemaSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/captures/:capture_id/refund',
    sValidator(
      'param',
      z.object({
        capture_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'paypal-request-id': z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(10000)
          .meta({
            description: 'A unique ID identifying the request header for idempotency purposes.',
          })
          .exactOptional(),
        prefer: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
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
    sValidator('json', RefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/find-eligible-methods',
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
        'user-agent': StandardHeaderSchemaSchema.exactOptional(),
        'paypal-client-metadata-id': GuidSchema.exactOptional(),
      }),
    ),
    sValidator('json', FindEligibleMethodsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/refunds/:refund_id',
    sValidator(
      'param',
      z.object({
        refund_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647),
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
