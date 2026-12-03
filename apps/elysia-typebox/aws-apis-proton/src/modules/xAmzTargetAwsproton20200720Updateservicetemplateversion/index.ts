import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CompatibleEnvironmentTemplateSchema,
  CompatibleEnvironmentTemplateInputSchema,
  CompatibleEnvironmentTemplateInputListSchema,
  CompatibleEnvironmentTemplateListSchema,
  ConflictExceptionSchema,
  DescriptionSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceTemplateSupportedComponentSourceInputListSchema,
  ServiceTemplateSupportedComponentSourceTypeSchema,
  ServiceTemplateVersionSchema,
  ServiceTemplateVersionArnSchema,
  StatusMessageSchema,
  TemplateSchemaSchema,
  TemplateVersionPartSchema,
  TemplateVersionStatusSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateServiceTemplateVersionInputSchema,
  UpdateServiceTemplateVersionOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateservicetemplateversionModel } from './model'

export const xAmzTargetAwsproton20200720Updateservicetemplateversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CompatibleEnvironmentTemplate: CompatibleEnvironmentTemplateSchema,
    CompatibleEnvironmentTemplateInput: CompatibleEnvironmentTemplateInputSchema,
    CompatibleEnvironmentTemplateInputList: CompatibleEnvironmentTemplateInputListSchema,
    CompatibleEnvironmentTemplateList: CompatibleEnvironmentTemplateListSchema,
    ConflictException: ConflictExceptionSchema,
    Description: DescriptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceTemplateSupportedComponentSourceInputList:
      ServiceTemplateSupportedComponentSourceInputListSchema,
    ServiceTemplateSupportedComponentSourceType: ServiceTemplateSupportedComponentSourceTypeSchema,
    ServiceTemplateVersion: ServiceTemplateVersionSchema,
    ServiceTemplateVersionArn: ServiceTemplateVersionArnSchema,
    StatusMessage: StatusMessageSchema,
    TemplateSchema: TemplateSchemaSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    TemplateVersionStatus: TemplateVersionStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateServiceTemplateVersionInput: UpdateServiceTemplateVersionInputSchema,
    UpdateServiceTemplateVersionOutput: UpdateServiceTemplateVersionOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplateVersion',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720UpdateservicetemplateversionModel.UpdateServiceTemplateVersionHeaders,
      body: 'UpdateServiceTemplateVersionInput',
      response: {
        200: 'UpdateServiceTemplateVersionOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ConflictException',
        484: 'ResourceNotFoundException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Update a major or minor version of a service template.',
        operationId: 'UpdateServiceTemplateVersion',
      },
    },
  )
