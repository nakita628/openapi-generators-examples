import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RemoveRegionRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416RemoveRegionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RemoveRegion',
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.RemoveRegion'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(RemoveRegionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
