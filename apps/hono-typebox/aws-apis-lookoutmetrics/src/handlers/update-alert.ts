import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  SNSConfigurationSchema,
  LambdaConfigurationSchema,
  MetricNameListSchema,
  DimensionFilterListSchema,
} from '../components'

export const updateAlertHandler = new Hono().post(
  '/UpdateAlert',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      AlertArn: Type.String({
        pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
        maxLength: 256,
        description: 'The ARN of the alert to update.',
      }),
      AlertDescription: Type.Optional(
        Type.String({
          pattern: '.*\\S.*',
          maxLength: 256,
          description: 'A description of the alert.',
        }),
      ),
      AlertSensitivityThreshold: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        }),
      ),
      Action: Type.Optional(
        Type.Object(
          {
            SNSConfiguration: Type.Optional(
              Type.Intersect([
                SNSConfigurationSchema,
                Type.Any({ description: 'A configuration for an Amazon SNS channel.' }),
              ]),
            ),
            LambdaConfiguration: Type.Optional(
              Type.Intersect([
                LambdaConfigurationSchema,
                Type.Any({ description: 'A configuration for an AWS Lambda channel.' }),
              ]),
            ),
          },
          {
            description:
              'A configuration that specifies the action to perform when anomalies are detected.',
          },
        ),
      ),
      AlertFilters: Type.Optional(
        Type.Object(
          {
            MetricList: Type.Optional(
              Type.Intersect([
                MetricNameListSchema,
                Type.Any({ description: 'The list of measures that you want to get alerts for.' }),
              ]),
            ),
            DimensionFilterList: Type.Optional(
              Type.Intersect([
                DimensionFilterListSchema,
                Type.Any({
                  description:
                    'The list of DimensionFilter objects that are used for dimension-based filtering.',
                }),
              ]),
            ),
          },
          { description: 'The configuration of the alert filters.' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
