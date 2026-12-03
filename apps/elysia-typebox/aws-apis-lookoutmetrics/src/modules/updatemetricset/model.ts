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
} from '../../components/schemas'

export const UpdatemetricsetModel = {
  UpdateMetricSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMetricSetBody: t.Object({
    MetricSetArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the dataset to update.',
    }),
    MetricSetDescription: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 256,
        description: "The dataset's description.",
      }),
    ),
    MetricList: t.Optional(t.Array(MetricSchema, { minItems: 1, description: 'The metric list.' })),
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
      t.Array(ColumnNameSchema, { minItems: 1, description: 'The dimension list.' }),
    ),
    MetricSetFrequency: t.Optional(
      t.UnionEnum(['P1D', 'PT1H', 'PT10M', 'PT5M'], {
        description: "The dataset's interval.",
        default: undefined,
      }),
    ),
    MetricSource: t.Optional(
      t.Object(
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
    ),
    DimensionFilterList: t.Optional(
      t.Array(MetricSetDimensionFilterSchema, {
        description:
          'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
      }),
    ),
  }),
} as const

export type UpdatemetricsetModel = {
  [k in keyof typeof UpdatemetricsetModel]: UnwrapSchema<(typeof UpdatemetricsetModel)[k]>
}
