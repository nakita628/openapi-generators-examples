import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  AlreadyExistsExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  EntityNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  PutSchemaVersionMetadataResponseSchema,
  PutSchemaVersionMetadataInputSchema,
} from '../components'

export const xAmzTargetAwsGluePutSchemaVersionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
  describeRoute({
    operationId: 'PutSchemaVersionMetadata',
    description:
      'Puts the metadata key value pair for a specified schema version ID. A maximum of 10 key value pairs will be allowed per schema version. They can be added over one or more calls.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutSchemaVersionMetadataResponseSchema) },
        },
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
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '483': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': { schema: resolver(ResourceNumberLimitExceededExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AWSGlue.PutSchemaVersionMetadata'),
    }),
  ),
  validator('json', PutSchemaVersionMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
