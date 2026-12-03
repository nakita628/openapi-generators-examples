import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListLoggingConfigurationsRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128ListLoggingConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListLoggingConfigurations',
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
        'x-amz-target': Schema.Literal('AWSWAF_Regional_20161128.ListLoggingConfigurations'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListLoggingConfigurationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
