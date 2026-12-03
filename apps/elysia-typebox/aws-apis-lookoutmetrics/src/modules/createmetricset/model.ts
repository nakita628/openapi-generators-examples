import { t, type UnwrapSchema } from 'elysia'
import {
  AppFlowConfigSchema,
  AthenaSourceConfigSchema,
  CloudWatchConfigSchema,
  ColumnNameSchema,
  DateTimeFormatSchema,
  MetricSchema,
  MetricSetDimensionFilterSchema,
  RDSSourceConfigSchema,
  RedshiftSourceConfigSchema,
  S3SourceConfigSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreatemetricsetModel = {
  CreateMetricSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMetricSetBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the anomaly detector that will use the dataset.',
    }),
    MetricSetName: t.String({
      pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
      minLength: 1,
      maxLength: 63,
      description: 'The name of the dataset.',
    }),
    MetricSetDescription: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 256,
        description: 'A description of the dataset you are creating.',
      }),
    ),
    MetricList: t.Array(MetricSchema, {
      minItems: 1,
      description: 'A list of metrics that the dataset will contain.',
    }),
    Offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 432000,
        description:
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
      }),
    ),
    TimestampColumn: t.Optional(
      t.Object(
        {
          ColumnName: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
          ColumnFormat: t.Optional(t.Intersect([DateTimeFormatSchema, t.Unknown()])),
        },
        {
          description:
            'Contains information about the column used to track time in a source data file.',
        },
      ),
    ),
    DimensionList: t.Optional(
      t.Array(ColumnNameSchema, {
        minItems: 1,
        description: 'A list of the fields you want to treat as dimensions.',
      }),
    ),
    MetricSetFrequency: t.Optional(
      t.UnionEnum(['P1D', 'PT1H', 'PT10M', 'PT5M'], {
        description: 'The frequency with which the source data will be analyzed for anomalies.',
        default: undefined,
      }),
    ),
    MetricSource: t.Object(
      {
        S3SourceConfig: t.Optional(S3SourceConfigSchema),
        AppFlowConfig: t.Optional(t.Intersect([AppFlowConfigSchema, t.Unknown()])),
        CloudWatchConfig: t.Optional(t.Intersect([CloudWatchConfigSchema, t.Unknown()])),
        RDSSourceConfig: t.Optional(t.Intersect([RDSSourceConfigSchema, t.Unknown()])),
        RedshiftSourceConfig: t.Optional(t.Intersect([RedshiftSourceConfigSchema, t.Unknown()])),
        AthenaSourceConfig: t.Optional(t.Intersect([AthenaSourceConfigSchema, t.Unknown()])),
      },
      { description: 'Contains information about source data used to generate metrics.' },
    ),
    Timezone: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        maxLength: 60,
        description: 'The time zone in which your source data was recorded.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
      }),
    ),
    DimensionFilterList: t.Optional(
      t.Array(MetricSetDimensionFilterSchema, {
        description: 'A list of filters that specify which data is kept for anomaly detection.',
      }),
    ),
  }),
} as const

export type CreatemetricsetModel = {
  [k in keyof typeof CreatemetricsetModel]: UnwrapSchema<(typeof CreatemetricsetModel)[k]>
}
