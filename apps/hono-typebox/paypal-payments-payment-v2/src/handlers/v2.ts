import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        authorization_id: Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
        }),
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
  .post(
    '/v2/payments/authorizations/:authorization_id/capture',
    tbValidator(
      'param',
      Type.Object({
        authorization_id: Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description: 'A unique ID identifying the request header for idempotency purposes.',
          }),
        ),
        prefer: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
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
    tbValidator('json', CaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/reauthorize',
    tbValidator(
      'param',
      Type.Object({
        authorization_id: Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description: 'A unique ID identifying the request header for idempotency purposes.',
          }),
        ),
        prefer: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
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
    tbValidator('json', ReauthorizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/void',
    tbValidator(
      'param',
      Type.Object({
        authorization_id: Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
        }),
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
        'paypal-request-id': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description: 'A unique ID identifying the request header for idempotency purposes.',
          }),
        ),
        prefer: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            default: 'return=minimal',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/captures/:capture_id',
    tbValidator(
      'param',
      Type.Object({
        capture_id: Type.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ authorization: Type.Optional(StandardHeaderSchemaSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/captures/:capture_id/refund',
    tbValidator(
      'param',
      Type.Object({
        capture_id: Type.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'paypal-request-id': Type.Optional(
          Type.String({
            pattern: '^.*$',
            minLength: 1,
            maxLength: 10000,
            description: 'A unique ID identifying the request header for idempotency purposes.',
          }),
        ),
        prefer: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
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
    tbValidator('json', RefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/find-eligible-methods',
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
        'user-agent': Type.Optional(StandardHeaderSchemaSchema),
        'paypal-client-metadata-id': Type.Optional(GuidSchema),
      }),
    ),
    tbValidator('json', FindEligibleMethodsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/refunds/:refund_id',
    tbValidator(
      'param',
      Type.Object({
        refund_id: Type.String({ pattern: '^[\\S\\s]*$', minLength: 0, maxLength: 2147483647 }),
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
