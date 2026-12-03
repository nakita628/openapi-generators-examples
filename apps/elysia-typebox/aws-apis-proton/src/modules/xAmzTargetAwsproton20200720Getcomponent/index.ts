import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ComponentSchema,
  ComponentArnSchema,
  DeploymentStatusSchema,
  DescriptionSchema,
  GetComponentInputSchema,
  GetComponentOutputSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  SpecContentsSchema,
  StatusMessageSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetcomponentModel } from './model'

export const xAmzTargetAwsproton20200720Getcomponent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Component: ComponentSchema,
    ComponentArn: ComponentArnSchema,
    DeploymentStatus: DeploymentStatusSchema,
    Description: DescriptionSchema,
    GetComponentInput: GetComponentInputSchema,
    GetComponentOutput: GetComponentOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SpecContents: SpecContentsSchema,
    StatusMessage: StatusMessageSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetcomponentModel.GetComponentHeaders,
    body: 'GetComponentInput',
    response: {
      200: 'GetComponentOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Get detailed data for a component.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'GetComponent',
    },
  })
