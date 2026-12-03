import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartDeploymentRequestSchema,
  StartDeploymentResponseSchema,
  UUIDSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerStartdeploymentModel } from './model'

export const xAmzTargetApprunnerStartdeployment = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartDeploymentRequest: StartDeploymentRequestSchema,
    StartDeploymentResponse: StartDeploymentResponseSchema,
    UUID: UUIDSchema,
  })
  .post('/#X-Amz-Target=AppRunner.StartDeployment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerStartdeploymentModel.StartDeploymentHeaders,
    body: 'StartDeploymentRequest',
    response: {
      200: 'StartDeploymentResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        "<p>Initiate a manual deployment of the latest commit in a source code repository or the latest image in a source image repository to an App Runner service.</p> <p>For a source code repository, App Runner retrieves the commit and builds a Docker image. For a source image repository, App Runner retrieves the latest Docker image. In both cases, App Runner then deploys the new image to your service and starts a new container instance.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
      operationId: 'StartDeployment',
    },
  })
