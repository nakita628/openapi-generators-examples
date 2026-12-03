import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ComponentSchema,
  ComponentArnSchema,
  ConflictExceptionSchema,
  DeleteComponentInputSchema,
  DeleteComponentOutputSchema,
  DeploymentStatusSchema,
  DescriptionSchema,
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
import { XAmzTargetAwsproton20200720DeletecomponentModel } from './model'

export const xAmzTargetAwsproton20200720Deletecomponent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Component: ComponentSchema,
    ComponentArn: ComponentArnSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteComponentInput: DeleteComponentInputSchema,
    DeleteComponentOutput: DeleteComponentOutputSchema,
    DeploymentStatus: DeploymentStatusSchema,
    Description: DescriptionSchema,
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
  .post('/#X-Amz-Target=AwsProton20200720.DeleteComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720DeletecomponentModel.DeleteComponentHeaders,
    body: 'DeleteComponentInput',
    response: {
      200: 'DeleteComponentOutput',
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
        '<p>Delete an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'DeleteComponent',
    },
  })
