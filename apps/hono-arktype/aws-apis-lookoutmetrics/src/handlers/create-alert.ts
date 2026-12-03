import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SNSConfigurationSchema,
  LambdaConfigurationSchema,
  TagValueSchema,
  MetricNameListSchema,
  DimensionFilterListSchema,
} from '../components'

export const createAlertHandler = new Hono().post(
  '/CreateAlert',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      AlertName: type('string')
        .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the alert.'),
      'AlertSensitivityThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
        'An integer from 0 to 100 specifying the alert sensitivity threshold.',
      ),
      'AlertDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the alert.'),
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the detector to which the alert is attached.'),
      Action: type({
        'SNSConfiguration?': type(SNSConfigurationSchema).and(
          type('unknown').describe('A configuration for an Amazon SNS channel.'),
        ),
        'LambdaConfiguration?': type(LambdaConfigurationSchema).and(
          type('unknown').describe('A configuration for an AWS Lambda channel.'),
        ),
      }).describe(
        'A configuration that specifies the action to perform when anomalies are detected.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
      ),
      'AlertFilters?': type({
        'MetricList?': type(MetricNameListSchema).and(
          type('unknown').describe('The list of measures that you want to get alerts for.'),
        ),
        'DimensionFilterList?': type(DimensionFilterListSchema).and(
          type('unknown').describe(
            'The list of DimensionFilter objects that are used for dimension-based filtering.',
          ),
        ),
      }).describe('The configuration of the alert filters.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
