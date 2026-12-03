import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const emergencyCallingHandler = new Hono().post(
  '/emergency-calling/address',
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
        AwsAccountId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The AWS account ID.',
        }),
        StreetNumber: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
        }),
        StreetInfo: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address street information, such as <code>8th Avenue</code>.',
        }),
        City: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address city, such as <code>Portland</code>.',
        }),
        State: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address state, such as <code>ME</code>.',
        }),
        Country: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address country, such as <code>US</code>. ',
        }),
        PostalCode: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
          description: 'The address postal code, such as <code>04352</code>.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
