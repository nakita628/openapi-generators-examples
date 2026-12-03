import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ConflictExceptionSchema,
  TagValueSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateMetricSetResponseSchema,
  MetricSchema,
  ColumnNameSchema,
  DateTimeFormatSchema,
  S3SourceConfigSchema,
  AppFlowConfigSchema,
  CloudWatchConfigSchema,
  RDSSourceConfigSchema,
  RedshiftSourceConfigSchema,
  AthenaSourceConfigSchema,
  MetricSetDimensionFilterSchema,
} from '../components'

export const createMetricSetHandler = new Hono().post(
  '/CreateMetricSet',
  describeRoute({
    operationId: 'CreateMetricSet',
    description: 'Creates a dataset.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateMetricSetResponseSchema) } },
      },
      '480': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '486': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the anomaly detector that will use the dataset.' }),
      MetricSetName: z
        .string()
        .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .min(1)
        .max(63)
        .meta({ description: 'The name of the dataset.' }),
      MetricSetDescription: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: 'A description of the dataset you are creating.' })
        .exactOptional(),
      MetricList: z
        .array(MetricSchema)
        .min(1)
        .meta({ description: 'A list of metrics that the dataset will contain.' }),
      Offset: z
        .int()
        .min(0)
        .max(432000)
        .meta({
          description:
            'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        })
        .exactOptional(),
      TimestampColumn: z
        .object({
          ColumnName: z
            .intersection(
              ColumnNameSchema,
              z.any().meta({ description: 'The name of the timestamp column.' }),
            )
            .exactOptional(),
          ColumnFormat: z
            .intersection(
              DateTimeFormatSchema,
              z.any().meta({ description: 'The format of the timestamp column.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains information about the column used to track time in a source data file.',
        })
        .exactOptional(),
      DimensionList: z
        .array(ColumnNameSchema)
        .min(1)
        .meta({ description: 'A list of the fields you want to treat as dimensions.' })
        .exactOptional(),
      MetricSetFrequency: z
        .enum(['P1D', 'PT1H', 'PT10M', 'PT5M'])
        .meta({
          description: 'The frequency with which the source data will be analyzed for anomalies.',
        })
        .exactOptional(),
      MetricSource: z
        .object({
          S3SourceConfig: S3SourceConfigSchema.exactOptional(),
          AppFlowConfig: z
            .intersection(
              AppFlowConfigSchema,
              z.any().meta({ description: 'Details about an AppFlow datasource.' }),
            )
            .exactOptional(),
          CloudWatchConfig: z
            .intersection(
              CloudWatchConfigSchema,
              z
                .any()
                .meta({ description: 'Details about an Amazon CloudWatch monitoring datasource.' }),
            )
            .exactOptional(),
          RDSSourceConfig: z
            .intersection(
              RDSSourceConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Details about an Amazon Relational Database Service (RDS) datasource.',
                }),
            )
            .exactOptional(),
          RedshiftSourceConfig: z
            .intersection(
              RedshiftSourceConfigSchema,
              z
                .any()
                .meta({ description: 'Details about an Amazon Redshift database datasource.' }),
            )
            .exactOptional(),
          AthenaSourceConfig: z
            .intersection(
              AthenaSourceConfigSchema,
              z.any().meta({ description: 'Details about an Amazon Athena datasource.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains information about source data used to generate metrics.' }),
      Timezone: z
        .string()
        .regex(/.*\S.*/)
        .max(60)
        .meta({ description: 'The time zone in which your source data was recorded.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
        })
        .exactOptional(),
      DimensionFilterList: z
        .array(MetricSetDimensionFilterSchema)
        .meta({
          description: 'A list of filters that specify which data is kept for anomaly detection.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
