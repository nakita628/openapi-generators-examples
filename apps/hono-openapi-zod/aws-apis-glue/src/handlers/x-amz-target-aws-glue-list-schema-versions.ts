import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  ListSchemaVersionsResponseSchema,
  ListSchemaVersionsInputSchema,
} from '../components'

export const xAmzTargetAwsGlueListSchemaVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListSchemaVersions',
  describeRoute({
    operationId: 'ListSchemaVersions',
    description:
      'Returns a list of schema versions that you have created, with minimal information. Schema versions in Deleted status will not be included in the results. Empty results will be returned if there are no schema versions available.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSchemaVersionsResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSGlue.ListSchemaVersions'),
    }),
  ),
  validator('json', ListSchemaVersionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
