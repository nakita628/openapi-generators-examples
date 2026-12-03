import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  DescriptionSchema,
  DisplayNameSchema,
  EnvironmentTemplateSchema,
  EnvironmentTemplateArnSchema,
  FullTemplateVersionNumberSchema,
  InternalServerExceptionSchema,
  ProvisioningSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateEnvironmentTemplateInputSchema,
  UpdateEnvironmentTemplateOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateenvironmenttemplateModel } from './model'

export const xAmzTargetAwsproton20200720Updateenvironmenttemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    Description: DescriptionSchema,
    DisplayName: DisplayNameSchema,
    EnvironmentTemplate: EnvironmentTemplateSchema,
    EnvironmentTemplateArn: EnvironmentTemplateArnSchema,
    FullTemplateVersionNumber: FullTemplateVersionNumberSchema,
    InternalServerException: InternalServerExceptionSchema,
    Provisioning: ProvisioningSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateEnvironmentTemplateInput: UpdateEnvironmentTemplateInputSchema,
    UpdateEnvironmentTemplateOutput: UpdateEnvironmentTemplateOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsproton20200720UpdateenvironmenttemplateModel.UpdateEnvironmentTemplateHeaders,
    body: 'UpdateEnvironmentTemplateInput',
    response: {
      200: 'UpdateEnvironmentTemplateOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Update an environment template.',
      operationId: 'UpdateEnvironmentTemplate',
    },
  })
