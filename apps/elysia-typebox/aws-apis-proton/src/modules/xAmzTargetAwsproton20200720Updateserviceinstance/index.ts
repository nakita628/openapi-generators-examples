import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientTokenSchema,
  ConflictExceptionSchema,
  DeploymentStatusSchema,
  DeploymentUpdateTypeSchema,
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
  UpdateServiceInstanceInputSchema,
  UpdateServiceInstanceOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateserviceinstanceModel } from './model'

export const xAmzTargetAwsproton20200720Updateserviceinstance = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientToken: ClientTokenSchema,
    ConflictException: ConflictExceptionSchema,
    DeploymentStatus: DeploymentStatusSchema,
    DeploymentUpdateType: DeploymentUpdateTypeSchema,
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
    UpdateServiceInstanceInput: UpdateServiceInstanceInputSchema,
    UpdateServiceInstanceOutput: UpdateServiceInstanceOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.UpdateServiceInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720UpdateserviceinstanceModel.UpdateServiceInstanceHeaders,
    body: 'UpdateServiceInstanceInput',
    response: {
      200: 'UpdateServiceInstanceOutput',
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
        '<p>Update a service instance.</p> <p>There are a few modes for updating a service instance. The <code>deploymentType</code> field defines the mode.</p> <note> <p>You can\'t update a service instance while its deployment status, or the deployment status of a component attached to it, is <code>IN_PROGRESS</code>.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p> </note>',
      operationId: 'UpdateServiceInstance',
    },
  })
