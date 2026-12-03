import { Elysia } from 'elysia'
import {
  AppIdSchema,
  DeleteAppLaunchConfigurationRequestSchema,
  DeleteAppLaunchConfigurationResponseSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024DeleteapplaunchconfigurationModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Deleteapplaunchconfiguration = new Elysia()
  .model({
    AppId: AppIdSchema,
    DeleteAppLaunchConfigurationRequest: DeleteAppLaunchConfigurationRequestSchema,
    DeleteAppLaunchConfigurationResponse: DeleteAppLaunchConfigurationResponseSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024DeleteapplaunchconfigurationModel.DeleteAppLaunchConfigurationHeaders,
      body: 'DeleteAppLaunchConfigurationRequest',
      response: {
        200: 'DeleteAppLaunchConfigurationResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Deletes the launch configuration for the specified application.',
        operationId: 'DeleteAppLaunchConfiguration',
      },
    },
  )
