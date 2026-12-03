import { t, type UnwrapSchema } from 'elysia'
import { DimensionSchema } from '../../components/schemas'

export const ActionDescribeanomalydetectorsModel = {
  GET_DescribeAnomalyDetectorsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    Namespace: t.Optional(t.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 })),
    MetricName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    Dimensions: t.Optional(t.Array(DimensionSchema, { maxItems: 30 })),
    AnomalyDetectorTypes: t.Optional(
      t.Array(t.UnionEnum(['SINGLE_METRIC', 'METRIC_MATH'], { default: undefined }), {
        maxItems: 2,
      }),
    ),
    Action: t.Literal('DescribeAnomalyDetectors'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_DescribeAnomalyDetectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAnomalyDetectorsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeAnomalyDetectors'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_DescribeAnomalyDetectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeanomalydetectorsModel = {
  [k in keyof typeof ActionDescribeanomalydetectorsModel]: UnwrapSchema<
    (typeof ActionDescribeanomalydetectorsModel)[k]
  >
}
