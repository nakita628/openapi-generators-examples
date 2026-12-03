import { t, type UnwrapSchema } from 'elysia'

export const GetdataqualitymetricsModel = {
  GetDataQualityMetricsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDataQualityMetricsBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description:
        'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
    }),
    MetricSetArn: t.Optional(
      t.String({
        pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
        maxLength: 256,
        description: 'The Amazon Resource Name (ARN) of a specific data quality metric set.',
      }),
    ),
  }),
} as const

export type GetdataqualitymetricsModel = {
  [k in keyof typeof GetdataqualitymetricsModel]: UnwrapSchema<
    (typeof GetdataqualitymetricsModel)[k]
  >
}
