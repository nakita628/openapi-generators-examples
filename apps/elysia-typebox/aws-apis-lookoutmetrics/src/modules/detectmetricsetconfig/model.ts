import { t, type UnwrapSchema } from 'elysia'
import { AutoDetectionS3SourceConfigSchema } from '../../components/schemas'

export const DetectmetricsetconfigModel = {
  DetectMetricSetConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DetectMetricSetConfigBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'An anomaly detector ARN.',
    }),
    AutoDetectionMetricSource: t.Object(
      { S3SourceConfig: t.Optional(t.Intersect([AutoDetectionS3SourceConfigSchema, t.Unknown()])) },
      { description: 'An auto detection metric source.' },
    ),
  }),
} as const

export type DetectmetricsetconfigModel = {
  [k in keyof typeof DetectmetricsetconfigModel]: UnwrapSchema<
    (typeof DetectmetricsetconfigModel)[k]
  >
}
