import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetInstanceProfileRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623GetInstanceProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetInstanceProfile',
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
        'x-amz-target': Schema.Literal('DeviceFarm_20150623.GetInstanceProfile'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetInstanceProfileRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
