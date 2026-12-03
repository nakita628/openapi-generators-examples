import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescriptionSchema,
  EnvironmentTemplateVersionSchema,
  EnvironmentTemplateVersionArnSchema,
  GetEnvironmentTemplateVersionInputSchema,
  GetEnvironmentTemplateVersionOutputSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  StatusMessageSchema,
  TemplateSchemaSchema,
  TemplateVersionPartSchema,
  TemplateVersionStatusSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetenvironmenttemplateversionModel } from './model'

export const xAmzTargetAwsproton20200720Getenvironmenttemplateversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Description: DescriptionSchema,
    EnvironmentTemplateVersion: EnvironmentTemplateVersionSchema,
    EnvironmentTemplateVersionArn: EnvironmentTemplateVersionArnSchema,
    GetEnvironmentTemplateVersionInput: GetEnvironmentTemplateVersionInputSchema,
    GetEnvironmentTemplateVersionOutput: GetEnvironmentTemplateVersionOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusMessage: StatusMessageSchema,
    TemplateSchema: TemplateSchemaSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    TemplateVersionStatus: TemplateVersionStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplateVersion',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720GetenvironmenttemplateversionModel.GetEnvironmentTemplateVersionHeaders,
      body: 'GetEnvironmentTemplateVersionInput',
      response: {
        200: 'GetEnvironmentTemplateVersionOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Get detailed data for a major or minor version of an environment template.',
        operationId: 'GetEnvironmentTemplateVersion',
      },
    },
  )
