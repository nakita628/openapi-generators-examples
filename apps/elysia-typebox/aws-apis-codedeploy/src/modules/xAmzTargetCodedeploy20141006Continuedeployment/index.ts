import { Elysia, t } from 'elysia'
import {
  ContinueDeploymentInputSchema,
  DeploymentAlreadyCompletedExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  DeploymentIdSchema,
  DeploymentIdRequiredExceptionSchema,
  DeploymentIsNotInReadyStateExceptionSchema,
  DeploymentWaitTypeSchema,
  InvalidDeploymentIdExceptionSchema,
  InvalidDeploymentStatusExceptionSchema,
  InvalidDeploymentWaitTypeExceptionSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ContinuedeploymentModel } from './model'

export const xAmzTargetCodedeploy20141006Continuedeployment = new Elysia()
  .model({
    ContinueDeploymentInput: ContinueDeploymentInputSchema,
    DeploymentAlreadyCompletedException: DeploymentAlreadyCompletedExceptionSchema,
    DeploymentDoesNotExistException: DeploymentDoesNotExistExceptionSchema,
    DeploymentId: DeploymentIdSchema,
    DeploymentIdRequiredException: DeploymentIdRequiredExceptionSchema,
    DeploymentIsNotInReadyStateException: DeploymentIsNotInReadyStateExceptionSchema,
    DeploymentWaitType: DeploymentWaitTypeSchema,
    InvalidDeploymentIdException: InvalidDeploymentIdExceptionSchema,
    InvalidDeploymentStatusException: InvalidDeploymentStatusExceptionSchema,
    InvalidDeploymentWaitTypeException: InvalidDeploymentWaitTypeExceptionSchema,
    UnsupportedActionForDeploymentTypeException: UnsupportedActionForDeploymentTypeExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.ContinueDeployment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006ContinuedeploymentModel.ContinueDeploymentHeaders,
    body: 'ContinueDeploymentInput',
    response: {
      200: t.Void(),
      480: 'DeploymentIdRequiredException',
      481: 'DeploymentDoesNotExistException',
      482: 'DeploymentAlreadyCompletedException',
      483: 'InvalidDeploymentIdException',
      484: 'DeploymentIsNotInReadyStateException',
      485: 'UnsupportedActionForDeploymentTypeException',
      486: 'InvalidDeploymentWaitTypeException',
      487: 'InvalidDeploymentStatusException',
    },
    detail: {
      tags: [],
      description:
        'For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) ',
      operationId: 'ContinueDeployment',
    },
  })
