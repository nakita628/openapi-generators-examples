import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  CancelServicePipelineDeploymentInputSchema,
  CancelServicePipelineDeploymentOutputSchema,
  ConflictExceptionSchema,
  DeploymentStatusSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServicePipelineSchema,
  SpecContentsSchema,
  StatusMessageSchema,
  TemplateVersionPartSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720CancelservicepipelinedeploymentModel } from './model'

export const xAmzTargetAwsproton20200720Cancelservicepipelinedeployment = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    CancelServicePipelineDeploymentInput: CancelServicePipelineDeploymentInputSchema,
    CancelServicePipelineDeploymentOutput: CancelServicePipelineDeploymentOutputSchema,
    ConflictException: ConflictExceptionSchema,
    DeploymentStatus: DeploymentStatusSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServicePipeline: ServicePipelineSchema,
    SpecContents: SpecContentsSchema,
    StatusMessage: StatusMessageSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.CancelServicePipelineDeployment',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720CancelservicepipelinedeploymentModel.CancelServicePipelineDeploymentHeaders,
      body: 'CancelServicePipelineDeploymentInput',
      response: {
        200: 'CancelServicePipelineDeploymentOutput',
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
          '<p>Attempts to cancel a service pipeline deployment on an <a>UpdateServicePipeline</a> action, if the deployment is <code>IN_PROGRESS</code>. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-svc-pipeline-update.html">Update a service pipeline</a> in the <i>Proton User guide</i>.</p> <p>The following list includes potential cancellation scenarios.</p> <ul> <li> <p>If the cancellation attempt succeeds, the resulting deployment state is <code>CANCELLED</code>.</p> </li> <li> <p>If the cancellation attempt fails, the resulting deployment state is <code>FAILED</code>.</p> </li> <li> <p>If the current <a>UpdateServicePipeline</a> action succeeds before the cancellation attempt starts, the resulting deployment state is <code>SUCCEEDED</code> and the cancellation attempt has no effect.</p> </li> </ul>',
        operationId: 'CancelServicePipelineDeployment',
      },
    },
  )
