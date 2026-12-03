import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CompatibleEnvironmentTemplateSchema,
  CompatibleEnvironmentTemplateListSchema,
  ConflictExceptionSchema,
  DeleteServiceTemplateVersionInputSchema,
  DeleteServiceTemplateVersionOutputSchema,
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
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720DeleteservicetemplateversionModel } from './model'

export const xAmzTargetAwsproton20200720Deleteservicetemplateversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CompatibleEnvironmentTemplate: CompatibleEnvironmentTemplateSchema,
    CompatibleEnvironmentTemplateList: CompatibleEnvironmentTemplateListSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteServiceTemplateVersionInput: DeleteServiceTemplateVersionInputSchema,
    DeleteServiceTemplateVersionOutput: DeleteServiceTemplateVersionOutputSchema,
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
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplateVersion',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720DeleteservicetemplateversionModel.DeleteServiceTemplateVersionHeaders,
      body: 'DeleteServiceTemplateVersionInput',
      response: {
        200: 'DeleteServiceTemplateVersionOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ConflictException',
        484: 'ResourceNotFoundException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "<p>If no other minor versions of a service template exist, delete a major version of the service template if it's not the <code>Recommended</code> version. Delete the <code>Recommended</code> version of the service template if no other major versions or minor versions of the service template exist. A major version of a service template is a version that <i>isn't</i> backwards compatible.</p> <p>Delete a minor version of a service template if it's not the <code>Recommended</code> version. Delete a <code>Recommended</code> minor version of the service template if no other minor versions of the service template exist. A minor version of a service template is a version that's backwards compatible.</p>",
        operationId: 'DeleteServiceTemplateVersion',
      },
    },
  )
