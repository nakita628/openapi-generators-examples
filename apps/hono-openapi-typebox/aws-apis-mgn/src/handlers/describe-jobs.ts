import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  DescribeJobsResponseSchema,
  ISO8601DatetimeStringSchema,
  DescribeJobsRequestFiltersJobIDsSchema,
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

export const describeJobsHandler = new Hono().post(
  '/DescribeJobs',
  describeRoute({
    operationId: 'DescribeJobs',
    description:
      'Returns a list of Jobs. Use the JobsID and fromDate and toData filters to limit which jobs are returned. The response is sorted by creationDataTime - latest date first. Jobs are normally created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DescribeJobsResponseSchema)) },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UninitializedAccountExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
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
        filters: Type.Optional(
          Type.Object(
            {
              fromDate: Type.Optional(
                Type.Intersect([
                  ISO8601DatetimeStringSchema,
                  Type.Any({ description: 'Request to describe Job log filters by date.' }),
                ]),
              ),
              jobIDs: Type.Optional(
                Type.Intersect([
                  DescribeJobsRequestFiltersJobIDsSchema,
                  Type.Any({ description: 'Request to describe Job log filters by job ID.' }),
                ]),
              ),
              toDate: Type.Optional(
                Type.Intersect([
                  ISO8601DatetimeStringSchema,
                  Type.Any({ description: 'Request to describe job log items by last date.' }),
                ]),
              ),
            },
            { description: 'Request to describe Job log filters.' },
          ),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description: 'Request to describe job log items by max results.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description: 'Request to describe job log items by next token.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
