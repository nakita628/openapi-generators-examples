import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CancelServiceInstanceDeploymentInputSchema,
  CancelServiceInstanceDeploymentOutputSchema,
  ConflictExceptionSchema,
  DeploymentStatusSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceInstanceSchema,
  ServiceInstanceArnSchema,
  SpecContentsSchema,
  StatusMessageSchema,
  StringSchema,
  TemplateVersionPartSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720CancelserviceinstancedeploymentModel } from './model'

export const xAmzTargetAwsproton20200720Cancelserviceinstancedeployment = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CancelServiceInstanceDeploymentInput: CancelServiceInstanceDeploymentInputSchema,
    CancelServiceInstanceDeploymentOutput: CancelServiceInstanceDeploymentOutputSchema,
    ConflictException: ConflictExceptionSchema,
    DeploymentStatus: DeploymentStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceInstance: ServiceInstanceSchema,
    ServiceInstanceArn: ServiceInstanceArnSchema,
    SpecContents: SpecContentsSchema,
    StatusMessage: StatusMessageSchema,
    String: StringSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.CancelServiceInstanceDeployment',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720CancelserviceinstancedeploymentModel.CancelServiceInstanceDeploymentHeaders,
      body: 'CancelServiceInstanceDeploymentInput',
      response: {
        200: 'CancelServiceInstanceDeploymentOutput',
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
          '<p>Attempts to cancel a service instance deployment on an <a>UpdateServiceInstance</a> action, if the deployment is <code>IN_PROGRESS</code>. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-svc-instance-update.html">Update a service instance</a> in the <i>Proton User guide</i>.</p> <p>The following list includes potential cancellation scenarios.</p> <ul> <li> <p>If the cancellation attempt succeeds, the resulting deployment state is <code>CANCELLED</code>.</p> </li> <li> <p>If the cancellation attempt fails, the resulting deployment state is <code>FAILED</code>.</p> </li> <li> <p>If the current <a>UpdateServiceInstance</a> action succeeds before the cancellation attempt starts, the resulting deployment state is <code>SUCCEEDED</code> and the cancellation attempt has no effect.</p> </li> </ul>',
        operationId: 'CancelServiceInstanceDeployment',
      },
    },
  )
