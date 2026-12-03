import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListOperationsRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515ListOperationsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxItems: Schema.optionalKey(Schema.String),
        Marker: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.ListOperations'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListOperationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
