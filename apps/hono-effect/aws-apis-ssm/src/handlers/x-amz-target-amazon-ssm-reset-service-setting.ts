import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ResetServiceSettingRequestSchema } from '../components'

export const xAmzTargetAmazonSsmResetServiceSettingHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ResetServiceSetting',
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
        'x-amz-target': Schema.Literal('AmazonSSM.ResetServiceSetting'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ResetServiceSettingRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
