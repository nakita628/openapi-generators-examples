import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  GlueEncryptionExceptionSchema,
  GetDatabasesResponseSchema,
  GetDatabasesRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDatabases',
  describeRoute({
    operationId: 'GetDatabases',
    description: 'Retrieves all databases defined in a given Data Catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDatabasesResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'GlueEncryptionException',
        content: { 'application/json': { schema: resolver(GlueEncryptionExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AWSGlue.GetDatabases'),
    }),
  ),
  validator('json', GetDatabasesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
