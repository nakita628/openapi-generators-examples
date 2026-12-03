import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetCostForecastRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetCostForecastHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.GetCostForecast'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetCostForecastRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
