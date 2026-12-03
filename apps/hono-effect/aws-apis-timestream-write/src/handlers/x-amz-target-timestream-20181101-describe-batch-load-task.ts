import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeBatchLoadTaskRequestSchema } from '../components'

export const xAmzTargetTimestream20181101DescribeBatchLoadTaskHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DescribeBatchLoadTask',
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
        'x-amz-target': Schema.Literal('Timestream_20181101.DescribeBatchLoadTask'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeBatchLoadTaskRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
