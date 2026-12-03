import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetTimeSeriesServiceStatisticsResultSchema,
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

export const timeSeriesServiceStatisticsHandler = new Hono().post(
  '/TimeSeriesServiceStatistics',
  describeRoute({
    operationId: 'GetTimeSeriesServiceStatistics',
    description: 'Get an aggregation of service statistics defined by a specific time range.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetTimeSeriesServiceStatisticsResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ThrottledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottledExceptionSchema)) },
        },
      },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ NextToken: Type.Optional(Type.String()) }))),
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
        StartTime: Type.String({
          format: 'date-time',
          description: 'The start of the time frame for which to aggregate statistics.',
        }),
        EndTime: Type.String({
          format: 'date-time',
          description: 'The end of the time frame for which to aggregate statistics.',
        }),
        GroupName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 32,
            description: 'The case-sensitive name of the group for which to pull statistics from.',
          }),
        ),
        GroupARN: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 400,
            description:
              'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
          }),
        ),
        EntitySelectorExpression: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 500,
            description:
              'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
          }),
        ),
        Period: Type.Optional(Type.Integer({ description: 'Aggregation period in seconds.' })),
        ForecastStatistics: Type.Optional(
          Type.Boolean({
            description:
              'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
          }),
        ),
        NextToken: Type.Optional(Type.String({ description: 'Pagination token.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
