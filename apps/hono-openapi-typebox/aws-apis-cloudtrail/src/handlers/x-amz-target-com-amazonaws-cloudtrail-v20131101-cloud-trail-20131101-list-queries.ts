import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListQueriesResponseSchema,
  ListQueriesRequestSchema,
  InvalidDateRangeExceptionSchema,
  InvalidQueryStatusExceptionSchema,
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

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueriesHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListQueries',
    describeRoute({
      operationId: 'ListQueries',
      description:
        'Returns a list of queries and query statuses for the past seven days. You must specify an ARN value for <code>EventDataStore</code>. Optionally, to shorten the list of results, you can specify a time range, formatted as timestamps, by adding <code>StartTime</code> and <code>EndTime</code> parameters, and a <code>QueryStatus</code> value. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListQueriesResponseSchema)) },
          },
        },
        '480': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventDataStoreARNInvalidExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventDataStoreNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InactiveEventDataStoreExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidDateRangeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidDateRangeExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidMaxResultsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidMaxResultsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidQueryStatusException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidQueryStatusExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema)),
            },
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
          'x-amz-target': Type.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListQueries',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ListQueriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
