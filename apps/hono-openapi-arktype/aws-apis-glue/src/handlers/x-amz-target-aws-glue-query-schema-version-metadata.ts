import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  EntityNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  QuerySchemaVersionMetadataResponseSchema,
  QuerySchemaVersionMetadataInputSchema,
} from '../components'

export const xAmzTargetAwsGlueQuerySchemaVersionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata',
  describeRoute({
    operationId: 'QuerySchemaVersionMetadata',
    description: 'Queries for the schema version metadata information. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(QuerySchemaVersionMetadataResponseSchema) },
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
      'x-amz-target': "'AWSGlue.QuerySchemaVersionMetadata'",
    }),
  ),
  validator('json', QuerySchemaVersionMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
