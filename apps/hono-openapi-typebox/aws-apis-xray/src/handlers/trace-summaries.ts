import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetTraceSummariesResultSchema,
  SamplingStrategyNameSchema,
  NullableDoubleSchema,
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

export const traceSummariesHandler = new Hono().post(
  '/TraceSummaries',
  describeRoute({
    operationId: 'GetTraceSummaries',
    description:
      '<p>Retrieves IDs and annotations for traces available for a specified time frame using an optional filter. To get the full traces, pass the trace IDs to <code>BatchGetTraces</code>.</p> <p>A filter expression can target traced requests that hit specific service nodes or edges, have errors, or come from a known user. For example, the following filter expression targets traces that pass through <code>api.example.com</code>:</p> <p> <code>service("api.example.com")</code> </p> <p>This filter expression finds traces that have an annotation named <code>account</code> with the value <code>12345</code>:</p> <p> <code>annotation.account = "12345"</code> </p> <p>For a full list of indexed fields and keywords that you can use in filter expressions, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-console-filters.html">Using Filter Expressions</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetTraceSummariesResultSchema)),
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
          description: 'The start of the time frame for which to retrieve traces.',
        }),
        EndTime: Type.String({
          format: 'date-time',
          description: 'The end of the time frame for which to retrieve traces.',
        }),
        TimeRangeType: Type.Optional(
          Type.Union([Type.Literal('TraceId'), Type.Literal('Event')], {
            description:
              'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
          }),
        ),
        Sampling: Type.Optional(
          Type.Boolean({
            description:
              'Set to <code>true</code> to get summaries for only a subset of available traces.',
          }),
        ),
        SamplingStrategy: Type.Optional(
          Type.Object(
            {
              Name: Type.Optional(
                Type.Intersect([
                  SamplingStrategyNameSchema,
                  Type.Any({ description: 'The name of a sampling rule.' }),
                ]),
              ),
              Value: Type.Optional(
                Type.Intersect([
                  NullableDoubleSchema,
                  Type.Any({ description: 'The value of a sampling rule.' }),
                ]),
              ),
            },
            { description: 'The name and value of a sampling rule to apply to a trace summary.' },
          ),
        ),
        FilterExpression: Type.Optional(
          Type.String({
            description:
              'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              'Specify the pagination token returned by a previous request to retrieve the next page of results.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
