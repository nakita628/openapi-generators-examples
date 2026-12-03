import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListHsmsRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceListHsmsHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListHsms',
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
        'x-amz-target': Schema.Literal('CloudHsmFrontendService.ListHsms'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListHsmsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
