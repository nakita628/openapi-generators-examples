import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetDiscoveredResourceCountsRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.GetDiscoveredResourceCounts'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetDiscoveredResourceCountsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
