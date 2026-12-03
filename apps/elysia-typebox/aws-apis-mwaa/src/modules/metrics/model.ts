import { t, type UnwrapSchema } from 'elysia'
import { MetricDatumSchema } from '../../components/schemas'

export const MetricsModel = {
  PublishMetricsParams: t.Object({
    EnvironmentName: t.String({ pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$', minLength: 1, maxLength: 80 }),
  }),
  PublishMetricsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PublishMetricsBody: t.Object({
    MetricData: t.Array(MetricDatumSchema, {
      description:
        ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
    }),
  }),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
