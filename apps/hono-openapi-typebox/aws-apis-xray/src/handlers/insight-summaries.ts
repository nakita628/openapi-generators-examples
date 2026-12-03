import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetInsightSummariesResultSchema,
  InsightStateSchema,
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

export const insightSummariesHandler = new Hono().post(
  '/InsightSummaries',
  describeRoute({
    operationId: 'GetInsightSummaries',
    description:
      'Retrieves the summaries of all insights in the specified group matching the provided filter values.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetInsightSummariesResultSchema)),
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
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
        States: Type.Optional(
          Type.Array(InsightStateSchema, {
            minItems: 0,
            maxItems: 1,
            description: 'The list of insight states. ',
          }),
        ),
        GroupARN: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 400,
            description:
              "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
          }),
        ),
        GroupName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 32,
            description: "The name of the group. Required if the GroupARN isn't provided.",
          }),
        ),
        StartTime: Type.String({
          format: 'date-time',
          description:
            "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
        }),
        EndTime: Type.String({
          format: 'date-time',
          description:
            "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
        }),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description: 'The maximum number of results to display.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({ minLength: 1, maxLength: 2000, description: 'Pagination token.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
