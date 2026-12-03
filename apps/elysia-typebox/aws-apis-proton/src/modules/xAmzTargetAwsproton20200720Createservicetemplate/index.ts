import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreateServiceTemplateInputSchema,
  CreateServiceTemplateOutputSchema,
  DescriptionSchema,
  DisplayNameSchema,
  FullTemplateVersionNumberSchema,
  InternalServerExceptionSchema,
  ProvisioningSchema,
  ResourceNameSchema,
  ServiceQuotaExceededExceptionSchema,
  ServiceTemplateSchema,
  ServiceTemplateArnSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720CreateservicetemplateModel } from './model'

export const xAmzTargetAwsproton20200720Createservicetemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateServiceTemplateInput: CreateServiceTemplateInputSchema,
    CreateServiceTemplateOutput: CreateServiceTemplateOutputSchema,
    Description: DescriptionSchema,
    DisplayName: DisplayNameSchema,
    FullTemplateVersionNumber: FullTemplateVersionNumberSchema,
    InternalServerException: InternalServerExceptionSchema,
    Provisioning: ProvisioningSchema,
    ResourceName: ResourceNameSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ServiceTemplate: ServiceTemplateSchema,
    ServiceTemplateArn: ServiceTemplateArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.CreateServiceTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720CreateservicetemplateModel.CreateServiceTemplateHeaders,
    body: 'CreateServiceTemplateInput',
    response: {
      200: 'CreateServiceTemplateOutput',
      480: 'ServiceQuotaExceededException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'ConflictException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Create a service template. The administrator creates a service template to define standardized infrastructure and an optional CI/CD service pipeline. Developers, in turn, select the service template from Proton. If the selected service template includes a service pipeline definition, they provide a link to their source code repository. Proton then deploys and manages the infrastructure defined by the selected service template. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-templates.html">Proton templates</a> in the <i>Proton User Guide</i>.',
      operationId: 'CreateServiceTemplate',
    },
  })
