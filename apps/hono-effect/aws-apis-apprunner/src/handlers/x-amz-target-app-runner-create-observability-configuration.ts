import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateObservabilityConfigurationRequestSchema } from '../components'

export const xAmzTargetAppRunnerCreateObservabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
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
        'x-amz-target': Schema.Literal('AppRunner.CreateObservabilityConfiguration'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateObservabilityConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
