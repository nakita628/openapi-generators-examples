import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetInstancesHealthStatusRequestSchema } from '../components'

export const xAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.GetInstancesHealthStatus'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetInstancesHealthStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
