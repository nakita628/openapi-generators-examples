import { Elysia } from 'elysia'
import {
  DeploymentAlreadyCompletedExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  DeploymentGroupDoesNotExistExceptionSchema,
  DeploymentIdSchema,
  DeploymentIdRequiredExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  MessageSchema,
  NullableBooleanSchema,
  StopDeploymentInputSchema,
  StopDeploymentOutputSchema,
  StopStatusSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006StopdeploymentModel } from './model'

export const xAmzTargetCodedeploy20141006Stopdeployment = new Elysia()
  .model({
    DeploymentAlreadyCompletedException: DeploymentAlreadyCompletedExceptionSchema,
    DeploymentDoesNotExistException: DeploymentDoesNotExistExceptionSchema,
    DeploymentGroupDoesNotExistException: DeploymentGroupDoesNotExistExceptionSchema,
    DeploymentId: DeploymentIdSchema,
    DeploymentIdRequiredException: DeploymentIdRequiredExceptionSchema,
    InvalidDeploymentIdException: InvalidDeploymentIdExceptionSchema,
    Message: MessageSchema,
    NullableBoolean: NullableBooleanSchema,
    StopDeploymentInput: StopDeploymentInputSchema,
    StopDeploymentOutput: StopDeploymentOutputSchema,
    StopStatus: StopStatusSchema,
    UnsupportedActionForDeploymentTypeException: UnsupportedActionForDeploymentTypeExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.StopDeployment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006StopdeploymentModel.StopDeploymentHeaders,
    body: 'StopDeploymentInput',
    response: {
      200: 'StopDeploymentOutput',
      480: 'DeploymentIdRequiredException',
      481: 'DeploymentDoesNotExistException',
      482: 'DeploymentGroupDoesNotExistException',
      483: 'DeploymentAlreadyCompletedException',
      484: 'InvalidDeploymentIdException',
      485: 'UnsupportedActionForDeploymentTypeException',
    },
    detail: {
      tags: [],
      description: 'Attempts to stop an ongoing deployment.',
      operationId: 'StopDeployment',
    },
  })
