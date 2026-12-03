import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  EntityNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  RemoveSchemaVersionMetadataResponseSchema,
  RemoveSchemaVersionMetadataInputSchema,
} from '../components'

export const xAmzTargetAwsGlueRemoveSchemaVersionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata',
  describeRoute({
    operationId: 'RemoveSchemaVersionMetadata',
    description:
      'Removes a key value pair from the schema version metadata for the specified schema version ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RemoveSchemaVersionMetadataResponseSchema) },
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
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSGlue.RemoveSchemaVersionMetadata'),
    }),
  ),
  validator('json', RemoveSchemaVersionMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
