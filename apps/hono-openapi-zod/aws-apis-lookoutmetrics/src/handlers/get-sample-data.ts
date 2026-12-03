import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      S3SourceConfig: z
        .object({
          RoleArn: z
            .intersection(
              ArnSchema,
              z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
            )
            .exactOptional(),
          TemplatedPathList: z
            .intersection(
              TemplatedPathListSchema,
              z
                .any()
                .meta({
                  description: 'An array of strings containing the list of templated paths.',
                }),
            )
            .exactOptional(),
          HistoricalDataPathList: z
            .intersection(
              HistoricalDataPathListSchema,
              z
                .any()
                .meta({
                  description: 'An array of strings containing the historical set of data paths.',
                }),
            )
            .exactOptional(),
          FileFormatDescriptor: FileFormatDescriptorSchema.exactOptional(),
        })
        .meta({ description: 'Contains information about the source configuration in Amazon S3.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
