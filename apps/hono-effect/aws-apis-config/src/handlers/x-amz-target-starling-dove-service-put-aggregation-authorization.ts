import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PutAggregationAuthorizationRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServicePutAggregationAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization',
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
        'x-amz-target': Schema.Literal('StarlingDoveService.PutAggregationAuthorization'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PutAggregationAuthorizationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
