import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(PutLifecycleEventHookExecutionStatusOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidLifecycleEventHookExecutionStatusException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidLifecycleEventHookExecutionStatusExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidLifecycleEventHookExecutionIdException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidLifecycleEventHookExecutionIdExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'LifecycleEventAlreadyCompletedException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(LifecycleEventAlreadyCompletedExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'DeploymentIdRequiredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentIdRequiredExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DeploymentDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentDoesNotExistExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidDeploymentIdException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentIdExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedActionForDeploymentTypeException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnsupportedActionForDeploymentTypeExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PutLifecycleEventHookExecutionStatusInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
