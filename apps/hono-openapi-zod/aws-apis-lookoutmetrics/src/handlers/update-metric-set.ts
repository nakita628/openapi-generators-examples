import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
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
  UpdateMetricSetResponseSchema,
} from '../components'

export const updateMetricSetHandler = new Hono().post(
  '/UpdateMetricSet',
  describeRoute({
    operationId: 'UpdateMetricSet',
    description: 'Updates a dataset.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateMetricSetResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '485': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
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
      MetricSetArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the dataset to update.' }),
      MetricSetDescription: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: "The dataset's description." })
        .exactOptional(),
      MetricList: z
        .array(MetricSchema)
        .min(1)
        .meta({ description: 'The metric list.' })
        .exactOptional(),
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
        .meta({ description: 'The dimension list.' })
        .exactOptional(),
      MetricSetFrequency: z
        .enum(['P1D', 'PT1H', 'PT10M', 'PT5M'])
        .meta({ description: "The dataset's interval." })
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
        .meta({ description: 'Contains information about source data used to generate metrics.' })
        .exactOptional(),
      DimensionFilterList: z
        .array(MetricSetDimensionFilterSchema)
        .meta({
          description:
            'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
