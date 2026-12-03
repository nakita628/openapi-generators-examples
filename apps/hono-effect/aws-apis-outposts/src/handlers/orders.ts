import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LineItemRequestSchema } from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders/:OrderId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrderId: Schema.String.check(
            Schema.isPattern(/oo-[a-f0-9]{17}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostIdentifier: Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ).annotate({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
          LineItems: Schema.Array(LineItemRequestSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(20))
            .annotate({ description: 'The line items that make up the order.' }),
          PaymentOption: Schema.Literals(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT']).annotate(
            { description: 'The payment option.' },
          ),
          PaymentTerm: Schema.optionalKey(
            Schema.Literals(['THREE_YEARS', 'ONE_YEAR']).annotate({
              description: 'The payment terms.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:OrderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrderId: Schema.String.check(
            Schema.isPattern(/oo-[a-f0-9]{17}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
