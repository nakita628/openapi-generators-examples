import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeMetricFiltersRequestSchema } from '../components'

export const xAmzTargetLogs20140328DescribeMetricFiltersHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('Logs_20140328.DescribeMetricFilters'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeMetricFiltersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
