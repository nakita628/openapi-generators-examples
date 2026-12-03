import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/capture',
    sValidator(
      'param',
      v.object({
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'paypal-request-id': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description('A unique ID identifying the request header for idempotency purposes.'),
          ),
        ),
        prefer: v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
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
    sValidator('json', CaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/reauthorize',
    sValidator(
      'param',
      v.object({
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'paypal-request-id': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description('A unique ID identifying the request header for idempotency purposes.'),
          ),
        ),
        prefer: v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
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
    sValidator('json', ReauthorizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/void',
    sValidator(
      'param',
      v.object({
        authorization_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(StandardHeaderSchemaSchema),
        'paypal-auth-assertion': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            ),
          ),
        ),
        'paypal-request-id': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description('A unique ID identifying the request header for idempotency purposes.'),
          ),
        ),
        prefer: v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          'return=minimal',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/captures/:capture_id',
    sValidator(
      'param',
      v.object({
        capture_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ authorization: StandardHeaderSchemaSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/captures/:capture_id/refund',
    sValidator(
      'param',
      v.object({
        capture_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'paypal-request-id': v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description('A unique ID identifying the request header for idempotency purposes.'),
          ),
        ),
        prefer: v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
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
    sValidator('json', RefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/find-eligible-methods',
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
          'user-agent': StandardHeaderSchemaSchema,
          'paypal-client-metadata-id': GuidSchema,
        }),
      ),
    ),
    sValidator('json', FindEligibleMethodsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/refunds/:refund_id',
    sValidator(
      'param',
      v.object({
        refund_id: v.pipe(
          v.string(),
          v.regex(/^[\S\s]*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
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
    (c) => { throw new Error('Not implemented') },
  )
