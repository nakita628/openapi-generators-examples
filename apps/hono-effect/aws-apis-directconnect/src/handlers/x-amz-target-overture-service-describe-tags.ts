import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeTagsRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDescribeTagsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeTags',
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
        'x-amz-target': Schema.Literal('OvertureService.DescribeTags'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeTagsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
