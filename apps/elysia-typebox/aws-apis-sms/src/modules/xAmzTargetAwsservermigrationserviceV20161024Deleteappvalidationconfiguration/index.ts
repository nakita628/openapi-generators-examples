import { Elysia } from 'elysia'
import {
  AppIdWithValidationSchema,
  DeleteAppValidationConfigurationRequestSchema,
  DeleteAppValidationConfigurationResponseSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024DeleteappvalidationconfigurationModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Deleteappvalidationconfiguration =
  new Elysia()
    .model({
      AppIdWithValidation: AppIdWithValidationSchema,
      DeleteAppValidationConfigurationRequest: DeleteAppValidationConfigurationRequestSchema,
      DeleteAppValidationConfigurationResponse: DeleteAppValidationConfigurationResponseSchema,
      InternalError: InternalErrorSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAwsservermigrationserviceV20161024DeleteappvalidationconfigurationModel.DeleteAppValidationConfigurationHeaders,
        body: 'DeleteAppValidationConfigurationRequest',
        response: {
          200: 'DeleteAppValidationConfigurationResponse',
          480: 'UnauthorizedOperationException',
          481: 'InvalidParameterException',
          482: 'MissingRequiredParameterException',
          483: 'InternalError',
          484: 'OperationNotPermittedException',
        },
        detail: {
          tags: [],
          description: 'Deletes the validation configuration for the specified application.',
          operationId: 'DeleteAppValidationConfiguration',
        },
      },
    )
