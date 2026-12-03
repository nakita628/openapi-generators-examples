import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProvideAnomalyFeedbackRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceProvideAnomalyFeedbackHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.ProvideAnomalyFeedback'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ProvideAnomalyFeedbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
