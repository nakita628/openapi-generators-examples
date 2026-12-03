import { t, type UnwrapSchema } from 'elysia'

export const DescribemetricsetModel = {
  DescribeMetricSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeMetricSetBody: t.Object({
    MetricSetArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the dataset.',
    }),
  }),
} as const

export type DescribemetricsetModel = {
  [k in keyof typeof DescribemetricsetModel]: UnwrapSchema<(typeof DescribemetricsetModel)[k]>
}
