import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const violationsHandler = new Hono().post(
  '/violations/verification-state/:violationId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        violationId: Schema.String.check(
          Schema.isPattern(/[a-zA-Z0-9\-]+/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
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
        verificationState: Schema.Literals([
          'FALSE_POSITIVE',
          'BENIGN_POSITIVE',
          'TRUE_POSITIVE',
          'UNKNOWN',
        ]).annotate({ description: 'The verification state of the violation.' }),
        verificationStateDescription: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[^\p{Cntrl}]*/u),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description:
              'The description of the verification state of the violation (detect alarm).',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
