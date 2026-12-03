import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CancelComponentDeploymentInputSchema,
  CancelComponentDeploymentOutputSchema,
  ComponentSchema,
  ComponentArnSchema,
  ConflictExceptionSchema,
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
import { XAmzTargetAwsproton20200720CancelcomponentdeploymentModel } from './model'

export const xAmzTargetAwsproton20200720Cancelcomponentdeployment = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CancelComponentDeploymentInput: CancelComponentDeploymentInputSchema,
    CancelComponentDeploymentOutput: CancelComponentDeploymentOutputSchema,
    Component: ComponentSchema,
    ComponentArn: ComponentArnSchema,
    ConflictException: ConflictExceptionSchema,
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
  .post('/#X-Amz-Target=AwsProton20200720.CancelComponentDeployment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsproton20200720CancelcomponentdeploymentModel.CancelComponentDeploymentHeaders,
    body: 'CancelComponentDeploymentInput',
    response: {
      200: 'CancelComponentDeploymentOutput',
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
        '<p>Attempts to cancel a component deployment (for a component that is in the <code>IN_PROGRESS</code> deployment status).</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'CancelComponentDeployment',
    },
  })
