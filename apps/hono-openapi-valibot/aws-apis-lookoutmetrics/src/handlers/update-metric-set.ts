import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      MetricSetArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the dataset to update.'),
      ),
      MetricSetDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description("The dataset's description."),
        ),
      ),
      MetricList: v.optional(
        v.pipe(v.pipe(v.array(MetricSchema), v.minLength(1)), v.description('The metric list.')),
      ),
      Offset: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(432000)),
          v.description(
            'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
          ),
        ),
      ),
      TimestampColumn: v.optional(
        v.pipe(
          v.partial(
            v.object({
              ColumnName: v.intersect([
                ColumnNameSchema,
                v.pipe(v.any(), v.description('The name of the timestamp column.')),
              ]),
              ColumnFormat: v.intersect([
                DateTimeFormatSchema,
                v.pipe(v.any(), v.description('The format of the timestamp column.')),
              ]),
            }),
          ),
          v.description(
            'Contains information about the column used to track time in a source data file.',
          ),
        ),
      ),
      DimensionList: v.optional(
        v.pipe(
          v.pipe(v.array(ColumnNameSchema), v.minLength(1)),
          v.description('The dimension list.'),
        ),
      ),
      MetricSetFrequency: v.optional(
        v.pipe(
          v.picklist(['P1D', 'PT1H', 'PT10M', 'PT5M']),
          v.description("The dataset's interval."),
        ),
      ),
      MetricSource: v.optional(
        v.pipe(
          v.partial(
            v.object({
              S3SourceConfig: S3SourceConfigSchema,
              AppFlowConfig: v.intersect([
                AppFlowConfigSchema,
                v.pipe(v.any(), v.description('Details about an AppFlow datasource.')),
              ]),
              CloudWatchConfig: v.intersect([
                CloudWatchConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Details about an Amazon CloudWatch monitoring datasource.'),
                ),
              ]),
              RDSSourceConfig: v.intersect([
                RDSSourceConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Details about an Amazon Relational Database Service (RDS) datasource.',
                  ),
                ),
              ]),
              RedshiftSourceConfig: v.intersect([
                RedshiftSourceConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Details about an Amazon Redshift database datasource.'),
                ),
              ]),
              AthenaSourceConfig: v.intersect([
                AthenaSourceConfigSchema,
                v.pipe(v.any(), v.description('Details about an Amazon Athena datasource.')),
              ]),
            }),
          ),
          v.description('Contains information about source data used to generate metrics.'),
        ),
      ),
      DimensionFilterList: v.optional(
        v.pipe(
          v.array(MetricSetDimensionFilterSchema),
          v.description(
            'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
