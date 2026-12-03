import { Elysia, t } from 'elysia'
import {
  DeploymentAlreadyCompletedExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  DeploymentIdSchema,
  DeploymentIdRequiredExceptionSchema,
  DeploymentNotStartedExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  SkipWaitTimeForInstanceTerminationInputSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006SkipwaittimeforinstanceterminationModel } from './model'

export const xAmzTargetCodedeploy20141006Skipwaittimeforinstancetermination = new Elysia()
  .model({
    DeploymentAlreadyCompletedException: DeploymentAlreadyCompletedExceptionSchema,
    DeploymentDoesNotExistException: DeploymentDoesNotExistExceptionSchema,
    DeploymentId: DeploymentIdSchema,
    DeploymentIdRequiredException: DeploymentIdRequiredExceptionSchema,
    DeploymentNotStartedException: DeploymentNotStartedExceptionSchema,
    InvalidDeploymentIdException: InvalidDeploymentIdExceptionSchema,
    SkipWaitTimeForInstanceTerminationInput: SkipWaitTimeForInstanceTerminationInputSchema,
    UnsupportedActionForDeploymentTypeException: UnsupportedActionForDeploymentTypeExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.SkipWaitTimeForInstanceTermination',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006SkipwaittimeforinstanceterminationModel.SkipWaitTimeForInstanceTerminationHeaders,
      body: 'SkipWaitTimeForInstanceTerminationInput',
      response: {
        200: t.Void(),
        480: 'DeploymentIdRequiredException',
        481: 'DeploymentDoesNotExistException',
        482: 'DeploymentAlreadyCompletedException',
        483: 'InvalidDeploymentIdException',
        484: 'DeploymentNotStartedException',
        485: 'UnsupportedActionForDeploymentTypeException',
      },
      detail: {
        tags: [],
        description:
          'In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete.',
        operationId: 'SkipWaitTimeForInstanceTermination',
      },
    },
  )
