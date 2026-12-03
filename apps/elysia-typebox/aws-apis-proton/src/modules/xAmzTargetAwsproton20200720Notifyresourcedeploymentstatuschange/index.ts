import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  DeploymentIdSchema,
  InternalServerExceptionSchema,
  NotifyResourceDeploymentStatusChangeInputSchema,
  NotifyResourceDeploymentStatusChangeInputOutputsListSchema,
  NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema,
  NotifyResourceDeploymentStatusChangeOutputSchema,
  OutputSchema,
  OutputKeySchema,
  OutputValueStringSchema,
  ResourceDeploymentStatusSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720NotifyresourcedeploymentstatuschangeModel } from './model'

export const xAmzTargetAwsproton20200720Notifyresourcedeploymentstatuschange = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    DeploymentId: DeploymentIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    NotifyResourceDeploymentStatusChangeInput: NotifyResourceDeploymentStatusChangeInputSchema,
    NotifyResourceDeploymentStatusChangeInputOutputsList:
      NotifyResourceDeploymentStatusChangeInputOutputsListSchema,
    NotifyResourceDeploymentStatusChangeInputStatusMessageString:
      NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema,
    NotifyResourceDeploymentStatusChangeOutput: NotifyResourceDeploymentStatusChangeOutputSchema,
    Output: OutputSchema,
    OutputKey: OutputKeySchema,
    OutputValueString: OutputValueStringSchema,
    ResourceDeploymentStatus: ResourceDeploymentStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.NotifyResourceDeploymentStatusChange',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720NotifyresourcedeploymentstatuschangeModel.NotifyResourceDeploymentStatusChangeHeaders,
      body: 'NotifyResourceDeploymentStatusChangeInput',
      response: {
        200: 'NotifyResourceDeploymentStatusChangeOutput',
        480: 'ServiceQuotaExceededException',
        481: 'ValidationException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'ConflictException',
        485: 'ResourceNotFoundException',
        486: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Notify Proton of status changes to a provisioned resource when you use self-managed provisioning.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a> in the <i>Proton User Guide</i>.</p>',
        operationId: 'NotifyResourceDeploymentStatusChange',
      },
    },
  )
