import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  OperationNotPermittedExceptionSchema,
  DeleteAppLaunchConfigurationResponseSchema,
  DeleteAppLaunchConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppLaunchConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    describeRoute({
      operationId: 'DeleteAppLaunchConfiguration',
      description: 'Deletes the launch configuration for the specified application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteAppLaunchConfigurationResponseSchema) },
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
        ),
      }),
    ),
    validator('json', DeleteAppLaunchConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
