import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  DescriptionSchema,
  DisplayNameSchema,
  FullTemplateVersionNumberSchema,
  InternalServerExceptionSchema,
  ProvisioningSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceTemplateSchema,
  ServiceTemplateArnSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateServiceTemplateInputSchema,
  UpdateServiceTemplateOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateservicetemplateModel } from './model'

export const xAmzTargetAwsproton20200720Updateservicetemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    Description: DescriptionSchema,
    DisplayName: DisplayNameSchema,
    FullTemplateVersionNumber: FullTemplateVersionNumberSchema,
    InternalServerException: InternalServerExceptionSchema,
    Provisioning: ProvisioningSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceTemplate: ServiceTemplateSchema,
    ServiceTemplateArn: ServiceTemplateArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateServiceTemplateInput: UpdateServiceTemplateInputSchema,
    UpdateServiceTemplateOutput: UpdateServiceTemplateOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.UpdateServiceTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720UpdateservicetemplateModel.UpdateServiceTemplateHeaders,
    body: 'UpdateServiceTemplateInput',
    response: {
      200: 'UpdateServiceTemplateOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Update a service template.',
      operationId: 'UpdateServiceTemplate',
    },
  })
