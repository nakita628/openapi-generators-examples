import { t, type UnwrapSchema } from 'elysia'
import {
  DimensionFilterListSchema,
  LambdaConfigurationSchema,
  MetricNameListSchema,
  SNSConfigurationSchema,
} from '../../components/schemas'

export const UpdatealertModel = {
  UpdateAlertHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAlertBody: t.Object({
    AlertArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the alert to update.',
    }),
    AlertDescription: t.Optional(
      t.String({ pattern: '.*\\S.*', maxLength: 256, description: 'A description of the alert.' }),
    ),
    AlertSensitivityThreshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
      }),
    ),
    Action: t.Optional(
      t.Object(
        {
          SNSConfiguration: t.Optional(t.Intersect([SNSConfigurationSchema, t.Unknown()])),
          LambdaConfiguration: t.Optional(t.Intersect([LambdaConfigurationSchema, t.Unknown()])),
        },
        {
          description:
            'A configuration that specifies the action to perform when anomalies are detected.',
        },
      ),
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

export type UpdatealertModel = {
  [k in keyof typeof UpdatealertModel]: UnwrapSchema<(typeof UpdatealertModel)[k]>
}
