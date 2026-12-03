import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
  PutLifecycleEventHookExecutionStatusOutputSchema,
  PutLifecycleEventHookExecutionStatusInputSchema,
  InvalidLifecycleEventHookExecutionStatusExceptionSchema,
  InvalidLifecycleEventHookExecutionIdExceptionSchema,
  LifecycleEventAlreadyCompletedExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus',
    describeRoute({
      operationId: 'PutLifecycleEventHookExecutionStatus',
      description:
        ' Sets the result of a Lambda validation function. The function validates lifecycle hooks during a deployment that uses the Lambda or Amazon ECS compute platform. For Lambda deployments, the available lifecycle hooks are <code>BeforeAllowTraffic</code> and <code>AfterAllowTraffic</code>. For Amazon ECS deployments, the available lifecycle hooks are <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>AfterAllowTestTraffic</code>, <code>BeforeAllowTraffic</code>, and <code>AfterAllowTraffic</code>. Lambda validation functions return <code>Succeeded</code> or <code>Failed</code>. For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#appspec-hooks-lambda">AppSpec \'hooks\' Section for an Lambda Deployment </a> and <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#appspec-hooks-ecs">AppSpec \'hooks\' Section for an Amazon ECS Deployment</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PutLifecycleEventHookExecutionStatusOutputSchema),
            },
          },
        },
        '480': {
          description: 'InvalidLifecycleEventHookExecutionStatusException',
          content: {
            'application/json': {
              schema: resolver(InvalidLifecycleEventHookExecutionStatusExceptionSchema),
            },
          },
        },
        '481': {
          description: 'InvalidLifecycleEventHookExecutionIdException',
          content: {
            'application/json': {
              schema: resolver(InvalidLifecycleEventHookExecutionIdExceptionSchema),
            },
          },
        },
        '482': {
          description: 'LifecycleEventAlreadyCompletedException',
          content: {
            'application/json': { schema: resolver(LifecycleEventAlreadyCompletedExceptionSchema) },
          },
        },
        '483': {
          description: 'DeploymentIdRequiredException',
          content: {
            'application/json': { schema: resolver(DeploymentIdRequiredExceptionSchema) },
          },
        },
        '484': {
          description: 'DeploymentDoesNotExistException',
          content: {
            'application/json': { schema: resolver(DeploymentDoesNotExistExceptionSchema) },
          },
        },
        '485': {
          description: 'InvalidDeploymentIdException',
          content: { 'application/json': { schema: resolver(InvalidDeploymentIdExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedActionForDeploymentTypeException',
          content: {
            'application/json': {
              schema: resolver(UnsupportedActionForDeploymentTypeExceptionSchema),
            },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus'),
      }),
    ),
    validator('json', PutLifecycleEventHookExecutionStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
