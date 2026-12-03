import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetDistributionsRequestSchema } from '../components'

export const xAmzTargetLightsail20161128GetDistributionsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDistributions',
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
        'x-amz-target': Schema.Literal('Lightsail_20161128.GetDistributions'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetDistributionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
