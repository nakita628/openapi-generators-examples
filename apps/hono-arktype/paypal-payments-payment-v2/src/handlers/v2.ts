import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        authorization_id: type('string')
          .and(/^[\S\s]*$/)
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
  .post(
    '/v2/payments/authorizations/:authorization_id/capture',
    sValidator(
      'param',
      type({
        authorization_id: type('string')
          .and(/^[\S\s]*$/)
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
        'paypal-request-id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('A unique ID identifying the request header for idempotency purposes.'),
        'prefer?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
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
    sValidator('json', CaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/reauthorize',
    sValidator(
      'param',
      type({
        authorization_id: type('string')
          .and(/^[\S\s]*$/)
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
        'paypal-request-id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('A unique ID identifying the request header for idempotency purposes.'),
        'prefer?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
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
    sValidator('json', ReauthorizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/void',
    sValidator(
      'param',
      type({
        authorization_id: type('string')
          .and(/^[\S\s]*$/)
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
        'paypal-request-id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('A unique ID identifying the request header for idempotency purposes.'),
        'prefer?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/captures/:capture_id',
    sValidator(
      'param',
      type({
        capture_id: type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
      }),
    ),
    sValidator('header', type({ 'authorization?': StandardHeaderSchemaSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/captures/:capture_id/refund',
    sValidator(
      'param',
      type({
        capture_id: type('string')
          .and(/^[\S\s]*$/)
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
        'paypal-request-id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('A unique ID identifying the request header for idempotency purposes.'),
        'prefer?': type('string')
          .and(/^[\S\s]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
          ),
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
    sValidator('json', RefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/find-eligible-methods',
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
        'user-agent?': StandardHeaderSchemaSchema,
        'paypal-client-metadata-id?': GuidSchema,
      }),
    ),
    sValidator('json', FindEligibleMethodsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/refunds/:refund_id',
    sValidator(
      'param',
      type({
        refund_id: type('string')
          .and(/^[\S\s]*$/)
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
