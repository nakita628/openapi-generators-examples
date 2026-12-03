import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const actionGenerateOrganizationsAccessReportHandler = new Hono()
  .get(
    '/#Action=GenerateOrganizationsAccessReport',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EntityPath: Schema.String.check(
            Schema.isPattern(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/),
            Schema.makeFilter((input) => [...input].length >= 19, {
              expected: 'a string of at least 19 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 427, {
              expected: 'a string of at most 427 characters',
            }),
          ),
          OrganizationsPolicyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^p-[0-9a-zA-Z_]{8,128}$/)),
          ),
          Action: Schema.Literal('GenerateOrganizationsAccessReport'),
          Version: Schema.Literal('2010-05-08'),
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
    '/#Action=GenerateOrganizationsAccessReport',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GenerateOrganizationsAccessReport'),
          Version: Schema.Literal('2010-05-08'),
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
