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

export const updateMetricSetHandler = new Hono().post(
  '/UpdateMetricSet',
  describeRoute({
    operationId: 'UpdateMetricSet',
    description: 'Updates a dataset.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateMetricSetResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '482': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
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
        MetricSetArn: Type.String({
          pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
          maxLength: 256,
          description: 'The ARN of the dataset to update.',
        }),
        MetricSetDescription: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 256,
            description: "The dataset's description.",
          }),
        ),
        MetricList: Type.Optional(
          Type.Array(MetricSchema, { minItems: 1, description: 'The metric list.' }),
        ),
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
          Type.Array(ColumnNameSchema, { minItems: 1, description: 'The dimension list.' }),
        ),
        MetricSetFrequency: Type.Optional(
          Type.Union(
            [
              Type.Literal('P1D'),
              Type.Literal('PT1H'),
              Type.Literal('PT10M'),
              Type.Literal('PT5M'),
            ],
            { description: "The dataset's interval." },
          ),
        ),
        MetricSource: Type.Optional(
          Type.Object(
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
                  Type.Any({
                    description: 'Details about an Amazon Redshift database datasource.',
                  }),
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
        ),
        DimensionFilterList: Type.Optional(
          Type.Array(MetricSetDimensionFilterSchema, {
            description:
              'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
