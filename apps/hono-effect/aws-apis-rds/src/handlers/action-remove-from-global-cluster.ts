import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const actionRemoveFromGlobalClusterHandler = new Hono()
  .get(
    '/#Action=RemoveFromGlobalCluster',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalClusterIdentifier: Schema.optionalKey(Schema.String),
          DbClusterIdentifier: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('RemoveFromGlobalCluster'),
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
    '/#Action=RemoveFromGlobalCluster',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RemoveFromGlobalCluster'),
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
