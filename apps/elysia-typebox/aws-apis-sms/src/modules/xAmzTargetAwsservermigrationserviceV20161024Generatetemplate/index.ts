import { Elysia } from 'elysia'
import {
  AppIdSchema,
  GenerateTemplateRequestSchema,
  GenerateTemplateResponseSchema,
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
import { XAmzTargetAwsservermigrationserviceV20161024GeneratetemplateModel } from './model'

export const xAmzTargetAwsservermigrationserviceV20161024Generatetemplate = new Elysia()
  .model({
    AppId: AppIdSchema,
    GenerateTemplateRequest: GenerateTemplateRequestSchema,
    GenerateTemplateResponse: GenerateTemplateResponseSchema,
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
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsservermigrationserviceV20161024GeneratetemplateModel.GenerateTemplateHeaders,
      body: 'GenerateTemplateRequest',
      response: {
        200: 'GenerateTemplateResponse',
        480: 'UnauthorizedOperationException',
        481: 'InvalidParameterException',
        482: 'MissingRequiredParameterException',
        483: 'InternalError',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          'Generates an CloudFormation template based on the current launch configuration and writes it to an Amazon S3 object in the customer’s Amazon S3 bucket.',
        operationId: 'GenerateTemplate',
      },
    },
  )
