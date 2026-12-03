import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  DeleteServiceTemplateInputSchema,
  DeleteServiceTemplateOutputSchema,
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
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720DeleteservicetemplateModel } from './model'

export const xAmzTargetAwsproton20200720Deleteservicetemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteServiceTemplateInput: DeleteServiceTemplateInputSchema,
    DeleteServiceTemplateOutput: DeleteServiceTemplateOutputSchema,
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
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.DeleteServiceTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720DeleteservicetemplateModel.DeleteServiceTemplateHeaders,
    body: 'DeleteServiceTemplateInput',
    response: {
      200: 'DeleteServiceTemplateOutput',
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
        'If no other major or minor versions of the service template exist, delete the service template.',
      operationId: 'DeleteServiceTemplate',
    },
  })
