import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const actionAuthorizeDbSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeDBSecurityGroupIngress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBSecurityGroupName: Schema.String,
          CIDRIP: Schema.optionalKey(Schema.String),
          EC2SecurityGroupName: Schema.optionalKey(Schema.String),
          EC2SecurityGroupId: Schema.optionalKey(Schema.String),
          EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('AuthorizeDBSecurityGroupIngress'),
          Version: Schema.Literal('2014-10-31'),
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
    '/#Action=AuthorizeDBSecurityGroupIngress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AuthorizeDBSecurityGroupIngress'),
          Version: Schema.Literal('2014-10-31'),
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
