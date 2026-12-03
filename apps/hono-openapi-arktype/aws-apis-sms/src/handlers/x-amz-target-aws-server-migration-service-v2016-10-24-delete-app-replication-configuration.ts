import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  OperationNotPermittedExceptionSchema,
  DeleteAppReplicationConfigurationResponseSchema,
  DeleteAppReplicationConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppReplicationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
    describeRoute({
      operationId: 'DeleteAppReplicationConfiguration',
      description: 'Deletes the replication configuration for the specified application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DeleteAppReplicationConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'MissingRequiredParameterException',
          content: {
            'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalError',
          content: { 'application/json': { schema: resolver(InternalErrorSchema) } },
        },
        '484': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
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
        'x-amz-target': "'AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration'",
      }),
    ),
    validator('json', DeleteAppReplicationConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
