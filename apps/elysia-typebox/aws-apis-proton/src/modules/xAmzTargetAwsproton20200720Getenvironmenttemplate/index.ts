import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  DescriptionSchema,
  DisplayNameSchema,
  EnvironmentTemplateSchema,
  EnvironmentTemplateArnSchema,
  FullTemplateVersionNumberSchema,
  GetEnvironmentTemplateInputSchema,
  GetEnvironmentTemplateOutputSchema,
  InternalServerExceptionSchema,
  ProvisioningSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetenvironmenttemplateModel } from './model'

export const xAmzTargetAwsproton20200720Getenvironmenttemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    Description: DescriptionSchema,
    DisplayName: DisplayNameSchema,
    EnvironmentTemplate: EnvironmentTemplateSchema,
    EnvironmentTemplateArn: EnvironmentTemplateArnSchema,
    FullTemplateVersionNumber: FullTemplateVersionNumberSchema,
    GetEnvironmentTemplateInput: GetEnvironmentTemplateInputSchema,
    GetEnvironmentTemplateOutput: GetEnvironmentTemplateOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    Provisioning: ProvisioningSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetEnvironmentTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetenvironmenttemplateModel.GetEnvironmentTemplateHeaders,
    body: 'GetEnvironmentTemplateInput',
    response: {
      200: 'GetEnvironmentTemplateOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Get detailed data for an environment template.',
      operationId: 'GetEnvironmentTemplate',
    },
  })
