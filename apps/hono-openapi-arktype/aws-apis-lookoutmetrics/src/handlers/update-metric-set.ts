import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      MetricSetArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the dataset to update.'),
      'MetricSetDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The dataset's description."),
      'MetricList?': type(type(MetricSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The metric list.'),
      'Offset?': type('number.integer >= 0 & number.integer <= 432000').describe(
        'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
      ),
      'TimestampColumn?': type({
        'ColumnName?': type(ColumnNameSchema).and(
          type('unknown').describe('The name of the timestamp column.'),
        ),
        'ColumnFormat?': type(DateTimeFormatSchema).and(
          type('unknown').describe('The format of the timestamp column.'),
        ),
      }).describe(
        'Contains information about the column used to track time in a source data file.',
      ),
      'DimensionList?': type(type(ColumnNameSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The dimension list.'),
      'MetricSetFrequency?': type("'P1D' | 'PT1H' | 'PT10M' | 'PT5M'").describe(
        "The dataset's interval.",
      ),
      'MetricSource?': type({
        'S3SourceConfig?': S3SourceConfigSchema,
        'AppFlowConfig?': type(AppFlowConfigSchema).and(
          type('unknown').describe('Details about an AppFlow datasource.'),
        ),
        'CloudWatchConfig?': type(CloudWatchConfigSchema).and(
          type('unknown').describe('Details about an Amazon CloudWatch monitoring datasource.'),
        ),
        'RDSSourceConfig?': type(RDSSourceConfigSchema).and(
          type('unknown').describe(
            'Details about an Amazon Relational Database Service (RDS) datasource.',
          ),
        ),
        'RedshiftSourceConfig?': type(RedshiftSourceConfigSchema).and(
          type('unknown').describe('Details about an Amazon Redshift database datasource.'),
        ),
        'AthenaSourceConfig?': type(AthenaSourceConfigSchema).and(
          type('unknown').describe('Details about an Amazon Athena datasource.'),
        ),
      }).describe('Contains information about source data used to generate metrics.'),
      'DimensionFilterList?': type(MetricSetDimensionFilterSchema)
        .array()
        .describe(
          'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
