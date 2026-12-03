import { Elysia } from 'elysia'
import {
  AppIdSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  TerminateAppRequestSchema,
  TerminateAppResponseSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024TerminateappModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Terminateapp = new Elysia()
  .model({
    AppId: AppIdSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    TerminateAppRequest: TerminateAppRequestSchema,
    TerminateAppResponse: TerminateAppResponseSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsservermigrationserviceV20161024TerminateappModel.TerminateAppHeaders,
      body: 'TerminateAppRequest',
      response: {
        200: 'TerminateAppResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Terminates the stack for the specified application.',
        operationId: 'TerminateApp',
      },
    },
  )
