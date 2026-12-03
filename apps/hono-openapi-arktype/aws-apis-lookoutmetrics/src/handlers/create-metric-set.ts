import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the anomaly detector that will use the dataset.'),
      MetricSetName: type('string')
        .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the dataset.'),
      'MetricSetDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the dataset you are creating.'),
      MetricList: type(type(MetricSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('A list of metrics that the dataset will contain.'),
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
        .describe('A list of the fields you want to treat as dimensions.'),
      'MetricSetFrequency?': type("'P1D' | 'PT1H' | 'PT10M' | 'PT5M'").describe(
        'The frequency with which the source data will be analyzed for anomalies.',
      ),
      MetricSource: type({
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
      'Timezone?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe('The time zone in which your source data was recorded.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
      ),
      'DimensionFilterList?': type(MetricSetDimensionFilterSchema)
        .array()
        .describe('A list of filters that specify which data is kept for anomaly detection.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
