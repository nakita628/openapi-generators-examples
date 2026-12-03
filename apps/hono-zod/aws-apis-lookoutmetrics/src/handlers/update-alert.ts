import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      AlertArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the alert to update.' }),
      AlertDescription: z
        .string()
        .regex(/.*\S.*/)
        .max(256)
        .meta({ description: 'A description of the alert.' })
        .exactOptional(),
      AlertSensitivityThreshold: z
        .int()
        .min(0)
        .max(100)
        .meta({
          description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        })
        .exactOptional(),
      Action: z
        .object({
          SNSConfiguration: z
            .intersection(
              SNSConfigurationSchema,
              z.any().meta({ description: 'A configuration for an Amazon SNS channel.' }),
            )
            .exactOptional(),
          LambdaConfiguration: z
            .intersection(
              LambdaConfigurationSchema,
              z.any().meta({ description: 'A configuration for an AWS Lambda channel.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A configuration that specifies the action to perform when anomalies are detected.',
        })
        .exactOptional(),
      AlertFilters: z
        .object({
          MetricList: z
            .intersection(
              MetricNameListSchema,
              z
                .any()
                .meta({ description: 'The list of measures that you want to get alerts for.' }),
            )
            .exactOptional(),
          DimensionFilterList: z
            .intersection(
              DimensionFilterListSchema,
              z
                .any()
                .meta({
                  description:
                    'The list of DimensionFilter objects that are used for dimension-based filtering.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The configuration of the alert filters.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
