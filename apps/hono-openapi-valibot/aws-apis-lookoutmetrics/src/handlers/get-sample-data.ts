import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        S3SourceConfig: v.pipe(
          v.partial(
            v.object({
              RoleArn: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
              ]),
              TemplatedPathList: v.intersect([
                TemplatedPathListSchema,
                v.pipe(
                  v.any(),
                  v.description('An array of strings containing the list of templated paths.'),
                ),
              ]),
              HistoricalDataPathList: v.intersect([
                HistoricalDataPathListSchema,
                v.pipe(
                  v.any(),
                  v.description('An array of strings containing the historical set of data paths.'),
                ),
              ]),
              FileFormatDescriptor: FileFormatDescriptorSchema,
            }),
          ),
          v.description('Contains information about the source configuration in Amazon S3.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
