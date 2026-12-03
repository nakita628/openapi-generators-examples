import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const transferCertificateHandler = new Hono().patch(
  '/transfer-certificate/:certificateId#targetAwsAccount',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateId: Schema.String.check(
          Schema.isPattern(/(0x)?[a-fA-F0-9]+/),
          Schema.makeFilter((input) => [...input].length === 64, {
            expected: 'a string of 64 characters',
          }),
        ),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        targetAwsAccount: Schema.String.check(
          Schema.isPattern(/[0-9]+/),
          Schema.makeFilter((input) => [...input].length === 12, {
            expected: 'a string of 12 characters',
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
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        transferMessage: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The transfer message.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
