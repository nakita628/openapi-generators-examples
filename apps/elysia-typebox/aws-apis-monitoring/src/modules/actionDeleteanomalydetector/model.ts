import { t, type UnwrapSchema } from 'elysia'
import {
  AnomalyDetectorMetricStatSchema,
  DimensionSchema,
  DimensionsSchema,
  MetricDataQueriesSchema,
  MetricNameSchema,
  NamespaceSchema,
} from '../../components/schemas'

export const ActionDeleteanomalydetectorModel = {
  GET_DeleteAnomalyDetectorQuery: t.Object({
    Namespace: t.Optional(t.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 })),
    MetricName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    Dimensions: t.Optional(t.Array(DimensionSchema, { maxItems: 30 })),
    Stat: t.Optional(
      t.String({
        pattern:
          '(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)',
        maxLength: 50,
      }),
    ),
    SingleMetricAnomalyDetector: t.Optional(
      t.ObjectString(
        {
          Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
          MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
          Dimensions: t.Optional(t.Intersect([DimensionsSchema, t.Unknown()])),
          Stat: t.Optional(t.Intersect([AnomalyDetectorMetricStatSchema, t.Unknown()])),
        },
        {
          description:
            'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
        },
      ),
    ),
    MetricMathAnomalyDetector: t.Optional(
      t.ObjectString(
        { MetricDataQueries: t.Optional(t.Intersect([MetricDataQueriesSchema, t.Unknown()])) },
        {
          description:
            'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
        },
      ),
    ),
    Action: t.Literal('DeleteAnomalyDetector'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_DeleteAnomalyDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteAnomalyDetectorQuery: t.Object({
    Action: t.Literal('DeleteAnomalyDetector'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_DeleteAnomalyDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteanomalydetectorModel = {
  [k in keyof typeof ActionDeleteanomalydetectorModel]: UnwrapSchema<
    (typeof ActionDeleteanomalydetectorModel)[k]
  >
}
