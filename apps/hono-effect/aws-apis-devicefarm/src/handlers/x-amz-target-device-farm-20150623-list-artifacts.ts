import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListArtifactsRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623ListArtifactsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListArtifacts',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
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
        'x-amz-target': Schema.Literal('DeviceFarm_20150623.ListArtifacts'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListArtifactsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
