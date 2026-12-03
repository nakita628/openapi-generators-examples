import { Elysia } from 'elysia'
import {
  AppIdSchema,
  DeleteAppReplicationConfigurationRequestSchema,
  DeleteAppReplicationConfigurationResponseSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024DeleteappreplicationconfigurationModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Deleteappreplicationconfiguration =
  new Elysia()
    .model({
      AppId: AppIdSchema,
      DeleteAppReplicationConfigurationRequest: DeleteAppReplicationConfigurationRequestSchema,
      DeleteAppReplicationConfigurationResponse: DeleteAppReplicationConfigurationResponseSchema,
      InternalError: InternalErrorSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAwsservermigrationserviceV20161024DeleteappreplicationconfigurationModel.DeleteAppReplicationConfigurationHeaders,
        body: 'DeleteAppReplicationConfigurationRequest',
        response: {
          200: 'DeleteAppReplicationConfigurationResponse',
          480: 'UnauthorizedOperationException',
          481: 'InvalidParameterException',
          482: 'MissingRequiredParameterException',
          483: 'InternalError',
          484: 'OperationNotPermittedException',
        },
        detail: {
          tags: [],
          description: 'Deletes the replication configuration for the specified application.',
          operationId: 'DeleteAppReplicationConfiguration',
        },
      },
    )
