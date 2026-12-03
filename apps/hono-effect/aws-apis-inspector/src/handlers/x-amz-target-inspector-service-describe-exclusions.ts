import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeExclusionsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceDescribeExclusionsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeExclusions',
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
        'x-amz-target': Schema.Literal('InspectorService.DescribeExclusions'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeExclusionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
