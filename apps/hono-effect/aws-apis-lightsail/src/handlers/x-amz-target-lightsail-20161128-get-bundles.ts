import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetBundlesRequestSchema } from '../components'

export const xAmzTargetLightsail20161128GetBundlesHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetBundles',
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
        'x-amz-target': Schema.Literal('Lightsail_20161128.GetBundles'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetBundlesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
