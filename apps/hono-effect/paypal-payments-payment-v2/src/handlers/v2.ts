import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'A unique ID identifying the request header for idempotency purposes.',
            }),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/reauthorize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'A unique ID identifying the request header for idempotency purposes.',
            }),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReauthorizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/authorizations/:authorization_id/void',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'A unique ID identifying the request header for idempotency purposes.',
            }),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/captures/:capture_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capture_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(StandardHeaderSchemaSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/captures/:capture_id/refund',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capture_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description: 'A unique ID identifying the request header for idempotency purposes.',
            }),
          ),
          prefer: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/find-eligible-methods',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
          'user-agent': Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FindEligibleMethodsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/refunds/:refund_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refund_id: Schema.String.check(
            Schema.isPattern(/^[\S\s]*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
          'paypal-auth-assertion': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
