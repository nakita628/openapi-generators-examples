import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetDefaultRetentionPolicyRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceGetDefaultRetentionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy',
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
        'x-amz-target': Schema.Literal('WorkMailService.GetDefaultRetentionPolicy'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetDefaultRetentionPolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
