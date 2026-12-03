import { Elysia } from 'elysia'
import {
  CancelDeploymentJobResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CanceldeploymentjobModel } from './model'

export const canceldeploymentjob = new Elysia()
  .model({
    CancelDeploymentJobResponse: CancelDeploymentJobResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/cancelDeploymentJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CanceldeploymentjobModel.CancelDeploymentJobHeaders,
    body: CanceldeploymentjobModel.CancelDeploymentJobBody,
    response: {
      200: 'CancelDeploymentJobResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Cancels the specified deployment job.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      operationId: 'CancelDeploymentJob',
    },
  })
