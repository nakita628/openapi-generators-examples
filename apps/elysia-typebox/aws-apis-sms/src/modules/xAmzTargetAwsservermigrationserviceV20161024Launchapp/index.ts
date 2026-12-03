import { Elysia } from 'elysia'
import {
  AppIdSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  LaunchAppRequestSchema,
  LaunchAppResponseSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024LaunchappModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Launchapp = new Elysia()
  .model({
    AppId: AppIdSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LaunchAppRequest: LaunchAppRequestSchema,
    LaunchAppResponse: LaunchAppResponseSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsservermigrationserviceV20161024LaunchappModel.LaunchAppHeaders,
      body: 'LaunchAppRequest',
      response: {
        200: 'LaunchAppResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Launches the specified application as a stack in CloudFormation.',
        operationId: 'LaunchApp',
      },
    },
  )
