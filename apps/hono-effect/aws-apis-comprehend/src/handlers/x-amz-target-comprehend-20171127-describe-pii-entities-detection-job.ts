import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribePiiEntitiesDetectionJobRequestSchema } from '../components'

export const xAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribePiiEntitiesDetectionJob',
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
        'x-amz-target': Schema.Literal('Comprehend_20171127.DescribePiiEntitiesDetectionJob'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribePiiEntitiesDetectionJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
