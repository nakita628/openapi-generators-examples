import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CompatibleEnvironmentTemplateSchema,
  CompatibleEnvironmentTemplateListSchema,
  DescriptionSchema,
  GetServiceTemplateVersionInputSchema,
  GetServiceTemplateVersionOutputSchema,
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
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetservicetemplateversionModel } from './model'

export const xAmzTargetAwsproton20200720Getservicetemplateversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CompatibleEnvironmentTemplate: CompatibleEnvironmentTemplateSchema,
    CompatibleEnvironmentTemplateList: CompatibleEnvironmentTemplateListSchema,
    Description: DescriptionSchema,
    GetServiceTemplateVersionInput: GetServiceTemplateVersionInputSchema,
    GetServiceTemplateVersionOutput: GetServiceTemplateVersionOutputSchema,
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
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetServiceTemplateVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsproton20200720GetservicetemplateversionModel.GetServiceTemplateVersionHeaders,
    body: 'GetServiceTemplateVersionInput',
    response: {
      200: 'GetServiceTemplateVersionOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Get detailed data for a major or minor version of a service template.',
      operationId: 'GetServiceTemplateVersion',
    },
  })
