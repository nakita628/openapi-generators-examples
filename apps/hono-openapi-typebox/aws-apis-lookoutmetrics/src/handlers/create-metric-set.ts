import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const createMetricSetHandler = new Hono().post(
  '/CreateMetricSet',
  describeRoute({
    operationId: 'CreateMetricSet',
    description: 'Creates a dataset.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateMetricSetResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ConflictException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        AnomalyDetectorArn: Type.String({
          pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
          maxLength: 256,
          description: 'The ARN of the anomaly detector that will use the dataset.',
        }),
        MetricSetName: Type.String({
          pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
          minLength: 1,
          maxLength: 63,
          description: 'The name of the dataset.',
        }),
        MetricSetDescription: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 256,
            description: 'A description of the dataset you are creating.',
          }),
        ),
        MetricList: Type.Array(MetricSchema, {
          minItems: 1,
          description: 'A list of metrics that the dataset will contain.',
        }),
        Offset: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 432000,
            description:
              'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
          }),
        ),
        TimestampColumn: Type.Optional(
          Type.Object(
            {
              ColumnName: Type.Optional(
                Type.Intersect([
                  ColumnNameSchema,
                  Type.Any({ description: 'The name of the timestamp column.' }),
                ]),
              ),
              ColumnFormat: Type.Optional(
                Type.Intersect([
                  DateTimeFormatSchema,
                  Type.Any({ description: 'The format of the timestamp column.' }),
                ]),
              ),
            },
            {
              description:
                'Contains information about the column used to track time in a source data file.',
            },
          ),
        ),
        DimensionList: Type.Optional(
          Type.Array(ColumnNameSchema, {
            minItems: 1,
            description: 'A list of the fields you want to treat as dimensions.',
          }),
        ),
        MetricSetFrequency: Type.Optional(
          Type.Union(
            [
              Type.Literal('P1D'),
              Type.Literal('PT1H'),
              Type.Literal('PT10M'),
              Type.Literal('PT5M'),
            ],
            {
              description:
                'The frequency with which the source data will be analyzed for anomalies.',
            },
          ),
        ),
        MetricSource: Type.Object(
          {
            S3SourceConfig: Type.Optional(S3SourceConfigSchema),
            AppFlowConfig: Type.Optional(
              Type.Intersect([
                AppFlowConfigSchema,
                Type.Any({ description: 'Details about an AppFlow datasource.' }),
              ]),
            ),
            CloudWatchConfig: Type.Optional(
              Type.Intersect([
                CloudWatchConfigSchema,
                Type.Any({
                  description: 'Details about an Amazon CloudWatch monitoring datasource.',
                }),
              ]),
            ),
            RDSSourceConfig: Type.Optional(
              Type.Intersect([
                RDSSourceConfigSchema,
                Type.Any({
                  description:
                    'Details about an Amazon Relational Database Service (RDS) datasource.',
                }),
              ]),
            ),
            RedshiftSourceConfig: Type.Optional(
              Type.Intersect([
                RedshiftSourceConfigSchema,
                Type.Any({ description: 'Details about an Amazon Redshift database datasource.' }),
              ]),
            ),
            AthenaSourceConfig: Type.Optional(
              Type.Intersect([
                AthenaSourceConfigSchema,
                Type.Any({ description: 'Details about an Amazon Athena datasource.' }),
              ]),
            ),
          },
          { description: 'Contains information about source data used to generate metrics.' },
        ),
        Timezone: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            maxLength: 60,
            description: 'The time zone in which your source data was recorded.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
          }),
        ),
        DimensionFilterList: Type.Optional(
          Type.Array(MetricSetDimensionFilterSchema, {
            description: 'A list of filters that specify which data is kept for anomaly detection.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
