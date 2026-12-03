import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAliasRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416CreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateAlias',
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.CreateAlias'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateAliasRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
