import { Elysia } from 'elysia'
import {
  AppIdSchema,
  GenerateChangeSetRequestSchema,
  GenerateChangeSetResponseSchema,
  InternalErrorSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  OutputFormatSchema,
  S3BucketNameSchema,
  S3KeyNameSchema,
  S3LocationSchema,
  UnauthorizedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsservermigrationserviceV20161024GeneratechangesetModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Generatechangeset = new Elysia()
  .model({
    AppId: AppIdSchema,
    GenerateChangeSetRequest: GenerateChangeSetRequestSchema,
    GenerateChangeSetResponse: GenerateChangeSetResponseSchema,
    InternalError: InternalErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    OutputFormat: OutputFormatSchema,
    S3BucketName: S3BucketNameSchema,
    S3KeyName: S3KeyNameSchema,
    S3Location: S3LocationSchema,
    UnauthorizedOperationException: UnauthorizedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024GeneratechangesetModel.GenerateChangeSetHeaders,
      body: 'GenerateChangeSetRequest',
      response: {
        200: 'GenerateChangeSetResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          'Generates a target change set for a currently launched stack and writes it to an Amazon S3 object in the customer’s Amazon S3 bucket.',
        operationId: 'GenerateChangeSet',
      },
    },
  )
