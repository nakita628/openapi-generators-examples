import { Elysia } from 'elysia'
import {
  AppIdWithValidationSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  NotificationContextSchema,
  NotifyAppValidationOutputRequestSchema,
  NotifyAppValidationOutputResponseSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
  ValidationIdSchema,
  ValidationStatusSchema,
  ValidationStatusMessageSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024NotifyappvalidationoutputModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Notifyappvalidationoutput = new Elysia()
  .model({
    AppIdWithValidation: AppIdWithValidationSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    NotificationContext: NotificationContextSchema,
    NotifyAppValidationOutputRequest: NotifyAppValidationOutputRequestSchema,
    NotifyAppValidationOutputResponse: NotifyAppValidationOutputResponseSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
    ValidationId: ValidationIdSchema,
    ValidationStatus: ValidationStatusSchema,
    ValidationStatusMessage: ValidationStatusMessageSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024NotifyappvalidationoutputModel.NotifyAppValidationOutputHeaders,
      body: 'NotifyAppValidationOutputRequest',
      response: {
        200: 'NotifyAppValidationOutputResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          'Provides information to Server Migration Service about whether application validation is successful.',
        operationId: 'NotifyAppValidationOutput',
      },
    },
  )
