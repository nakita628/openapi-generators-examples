import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const actionUpdateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateCustomVerificationEmailTemplate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateName: Schema.String,
          FromEmailAddress: Schema.optionalKey(Schema.String),
          TemplateSubject: Schema.optionalKey(Schema.String),
          TemplateContent: Schema.optionalKey(Schema.String),
          SuccessRedirectionURL: Schema.optionalKey(Schema.String),
          FailureRedirectionURL: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('UpdateCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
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
    '/#Action=UpdateCustomVerificationEmailTemplate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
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
