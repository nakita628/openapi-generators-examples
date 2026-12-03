import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSGlue.RemoveSchemaVersionMetadata'",
    }),
  ),
  validator('json', RemoveSchemaVersionMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
