import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteRetentionConfigurationRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDeleteRetentionConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration',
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteRetentionConfiguration'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteRetentionConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
