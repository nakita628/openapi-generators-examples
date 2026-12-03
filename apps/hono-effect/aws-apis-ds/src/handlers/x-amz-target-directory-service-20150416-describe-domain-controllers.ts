import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeDomainControllersRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416DescribeDomainControllersHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Limit: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.DescribeDomainControllers'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeDomainControllersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
