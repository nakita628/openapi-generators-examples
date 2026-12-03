import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeResourceRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDescribeResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeResource',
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
        'x-amz-target': Schema.Literal('WorkMailService.DescribeResource'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
