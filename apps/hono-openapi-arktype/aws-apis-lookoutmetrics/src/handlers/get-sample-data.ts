import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  GetSampleDataResponseSchema,
  ArnSchema,
  TemplatedPathListSchema,
  HistoricalDataPathListSchema,
  FileFormatDescriptorSchema,
} from '../components'

export const getSampleDataHandler = new Hono().post(
  '/GetSampleData',
  describeRoute({
    operationId: 'GetSampleData',
    description: 'Returns a selection of sample records from an Amazon S3 datasource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSampleDataResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '484': {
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
      'S3SourceConfig?': type({
        'RoleArn?': type(ArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the role.'),
        ),
        'TemplatedPathList?': type(TemplatedPathListSchema).and(
          type('unknown').describe('An array of strings containing the list of templated paths.'),
        ),
        'HistoricalDataPathList?': type(HistoricalDataPathListSchema).and(
          type('unknown').describe(
            'An array of strings containing the historical set of data paths.',
          ),
        ),
        'FileFormatDescriptor?': FileFormatDescriptorSchema,
      }).describe('Contains information about the source configuration in Amazon S3.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
