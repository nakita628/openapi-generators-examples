import { t, type UnwrapSchema } from 'elysia'
import {
  DimensionFilterListSchema,
  LambdaConfigurationSchema,
  MetricNameListSchema,
  SNSConfigurationSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreatealertModel = {
  CreateAlertHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAlertBody: t.Object({
    AlertName: t.String({
      pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
      minLength: 1,
      maxLength: 63,
      description: 'The name of the alert.',
    }),
    AlertSensitivityThreshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
      }),
    ),
    AlertDescription: t.Optional(
      t.String({ pattern: '.*\\S.*', maxLength: 256, description: 'A description of the alert.' }),
    ),
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the detector to which the alert is attached.',
    }),
    Action: t.Object(
      {
        SNSConfiguration: t.Optional(t.Intersect([SNSConfigurationSchema, t.Unknown()])),
        LambdaConfiguration: t.Optional(t.Intersect([LambdaConfigurationSchema, t.Unknown()])),
      },
      {
        description:
          'A configuration that specifies the action to perform when anomalies are detected.',
      },
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
      }),
    ),
    AlertFilters: t.Optional(
      t.Object(
        {
          MetricList: t.Optional(t.Intersect([MetricNameListSchema, t.Unknown()])),
          DimensionFilterList: t.Optional(t.Intersect([DimensionFilterListSchema, t.Unknown()])),
        },
        { description: 'The configuration of the alert filters.' },
      ),
    ),
  }),
} as const

export type CreatealertModel = {
  [k in keyof typeof CreatealertModel]: UnwrapSchema<(typeof CreatealertModel)[k]>
}
