import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  SNSConfigurationSchema,
  LambdaConfigurationSchema,
  MetricNameListSchema,
  DimensionFilterListSchema,
} from '../components'

export const updateAlertHandler = new Hono().post(
  '/UpdateAlert',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      AlertArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the alert to update.'),
      ),
      AlertDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(256)),
          v.description('A description of the alert.'),
        ),
      ),
      AlertSensitivityThreshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
        ),
      ),
      Action: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SNSConfiguration: v.intersect([
                SNSConfigurationSchema,
                v.pipe(v.any(), v.description('A configuration for an Amazon SNS channel.')),
              ]),
              LambdaConfiguration: v.intersect([
                LambdaConfigurationSchema,
                v.pipe(v.any(), v.description('A configuration for an AWS Lambda channel.')),
              ]),
            }),
          ),
          v.description(
            'A configuration that specifies the action to perform when anomalies are detected.',
          ),
        ),
      ),
      AlertFilters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              MetricList: v.intersect([
                MetricNameListSchema,
                v.pipe(
                  v.any(),
                  v.description('The list of measures that you want to get alerts for.'),
                ),
              ]),
              DimensionFilterList: v.intersect([
                DimensionFilterListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of DimensionFilter objects that are used for dimension-based filtering.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The configuration of the alert filters.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
