import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  DescriptionSchema,
  DisplayNameSchema,
  FullTemplateVersionNumberSchema,
  GetServiceTemplateInputSchema,
  GetServiceTemplateOutputSchema,
  InternalServerExceptionSchema,
  ProvisioningSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceTemplateSchema,
  ServiceTemplateArnSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetservicetemplateModel } from './model'

export const xAmzTargetAwsproton20200720Getservicetemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    Description: DescriptionSchema,
    DisplayName: DisplayNameSchema,
    FullTemplateVersionNumber: FullTemplateVersionNumberSchema,
    GetServiceTemplateInput: GetServiceTemplateInputSchema,
    GetServiceTemplateOutput: GetServiceTemplateOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    Provisioning: ProvisioningSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceTemplate: ServiceTemplateSchema,
    ServiceTemplateArn: ServiceTemplateArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetServiceTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetservicetemplateModel.GetServiceTemplateHeaders,
    body: 'GetServiceTemplateInput',
    response: {
      200: 'GetServiceTemplateOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Get detailed data for a service template.',
      operationId: 'GetServiceTemplate',
    },
  })
