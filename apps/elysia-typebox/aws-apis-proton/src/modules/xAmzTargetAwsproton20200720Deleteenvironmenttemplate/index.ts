import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  DeleteEnvironmentTemplateInputSchema,
  DeleteEnvironmentTemplateOutputSchema,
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
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720DeleteenvironmenttemplateModel } from './model'

export const xAmzTargetAwsproton20200720Deleteenvironmenttemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteEnvironmentTemplateInput: DeleteEnvironmentTemplateInputSchema,
    DeleteEnvironmentTemplateOutput: DeleteEnvironmentTemplateOutputSchema,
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
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsproton20200720DeleteenvironmenttemplateModel.DeleteEnvironmentTemplateHeaders,
    body: 'DeleteEnvironmentTemplateInput',
    response: {
      200: 'DeleteEnvironmentTemplateOutput',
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
        'If no other major or minor versions of an environment template exist, delete the environment template.',
      operationId: 'DeleteEnvironmentTemplate',
    },
  })
