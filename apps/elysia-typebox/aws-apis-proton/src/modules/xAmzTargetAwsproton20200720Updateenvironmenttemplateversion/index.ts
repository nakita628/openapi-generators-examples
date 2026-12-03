import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DescriptionSchema,
  EnvironmentTemplateVersionSchema,
  EnvironmentTemplateVersionArnSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  StatusMessageSchema,
  TemplateSchemaSchema,
  TemplateVersionPartSchema,
  TemplateVersionStatusSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateEnvironmentTemplateVersionInputSchema,
  UpdateEnvironmentTemplateVersionOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateenvironmenttemplateversionModel } from './model'

export const xAmzTargetAwsproton20200720Updateenvironmenttemplateversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    Description: DescriptionSchema,
    EnvironmentTemplateVersion: EnvironmentTemplateVersionSchema,
    EnvironmentTemplateVersionArn: EnvironmentTemplateVersionArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusMessage: StatusMessageSchema,
    TemplateSchema: TemplateSchemaSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    TemplateVersionStatus: TemplateVersionStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateEnvironmentTemplateVersionInput: UpdateEnvironmentTemplateVersionInputSchema,
    UpdateEnvironmentTemplateVersionOutput: UpdateEnvironmentTemplateVersionOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplateVersion',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720UpdateenvironmenttemplateversionModel.UpdateEnvironmentTemplateVersionHeaders,
      body: 'UpdateEnvironmentTemplateVersionInput',
      response: {
        200: 'UpdateEnvironmentTemplateVersionOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ConflictException',
        484: 'ResourceNotFoundException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Update a major or minor version of an environment template.',
        operationId: 'UpdateEnvironmentTemplateVersion',
      },
    },
  )
