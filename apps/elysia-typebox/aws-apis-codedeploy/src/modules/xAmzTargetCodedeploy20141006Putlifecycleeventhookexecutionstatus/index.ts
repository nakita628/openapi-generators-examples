import { Elysia } from 'elysia'
import {
  DeploymentDoesNotExistExceptionSchema,
  DeploymentIdSchema,
  DeploymentIdRequiredExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  InvalidLifecycleEventHookExecutionIdExceptionSchema,
  InvalidLifecycleEventHookExecutionStatusExceptionSchema,
  LifecycleEventAlreadyCompletedExceptionSchema,
  LifecycleEventHookExecutionIdSchema,
  LifecycleEventStatusSchema,
  PutLifecycleEventHookExecutionStatusInputSchema,
  PutLifecycleEventHookExecutionStatusOutputSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006PutlifecycleeventhookexecutionstatusModel } from './model'

export const xAmzTargetCodedeploy20141006Putlifecycleeventhookexecutionstatus = new Elysia()
  .model({
    DeploymentDoesNotExistException: DeploymentDoesNotExistExceptionSchema,
    DeploymentId: DeploymentIdSchema,
    DeploymentIdRequiredException: DeploymentIdRequiredExceptionSchema,
    InvalidDeploymentIdException: InvalidDeploymentIdExceptionSchema,
    InvalidLifecycleEventHookExecutionIdException:
      InvalidLifecycleEventHookExecutionIdExceptionSchema,
    InvalidLifecycleEventHookExecutionStatusException:
      InvalidLifecycleEventHookExecutionStatusExceptionSchema,
    LifecycleEventAlreadyCompletedException: LifecycleEventAlreadyCompletedExceptionSchema,
    LifecycleEventHookExecutionId: LifecycleEventHookExecutionIdSchema,
    LifecycleEventStatus: LifecycleEventStatusSchema,
    PutLifecycleEventHookExecutionStatusInput: PutLifecycleEventHookExecutionStatusInputSchema,
    PutLifecycleEventHookExecutionStatusOutput: PutLifecycleEventHookExecutionStatusOutputSchema,
    UnsupportedActionForDeploymentTypeException: UnsupportedActionForDeploymentTypeExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006PutlifecycleeventhookexecutionstatusModel.PutLifecycleEventHookExecutionStatusHeaders,
      body: 'PutLifecycleEventHookExecutionStatusInput',
      response: {
        200: 'PutLifecycleEventHookExecutionStatusOutput',
        480: 'InvalidLifecycleEventHookExecutionStatusException',
        481: 'InvalidLifecycleEventHookExecutionIdException',
        482: 'LifecycleEventAlreadyCompletedException',
        483: 'DeploymentIdRequiredException',
        484: 'DeploymentDoesNotExistException',
        485: 'InvalidDeploymentIdException',
        486: 'UnsupportedActionForDeploymentTypeException',
      },
      detail: {
        tags: [],
        description:
          ' Sets the result of a Lambda validation function. The function validates lifecycle hooks during a deployment that uses the Lambda or Amazon ECS compute platform. For Lambda deployments, the available lifecycle hooks are <code>BeforeAllowTraffic</code> and <code>AfterAllowTraffic</code>. For Amazon ECS deployments, the available lifecycle hooks are <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>AfterAllowTestTraffic</code>, <code>BeforeAllowTraffic</code>, and <code>AfterAllowTraffic</code>. Lambda validation functions return <code>Succeeded</code> or <code>Failed</code>. For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#appspec-hooks-lambda">AppSpec \'hooks\' Section for an Lambda Deployment </a> and <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#appspec-hooks-ecs">AppSpec \'hooks\' Section for an Amazon ECS Deployment</a>.',
        operationId: 'PutLifecycleEventHookExecutionStatus',
      },
    },
  )
