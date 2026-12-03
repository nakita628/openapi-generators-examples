import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateLunaClientRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceCreateLunaClientHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient',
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
        'x-amz-target': Schema.Literal('CloudHsmFrontendService.CreateLunaClient'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateLunaClientRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
