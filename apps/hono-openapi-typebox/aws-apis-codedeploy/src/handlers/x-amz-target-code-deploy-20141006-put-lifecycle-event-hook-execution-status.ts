import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(PutLifecycleEventHookExecutionStatusOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidLifecycleEventHookExecutionStatusException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(InvalidLifecycleEventHookExecutionStatusExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidLifecycleEventHookExecutionIdException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(InvalidLifecycleEventHookExecutionIdExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'LifecycleEventAlreadyCompletedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LifecycleEventAlreadyCompletedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'DeploymentIdRequiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeploymentIdRequiredExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DeploymentDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeploymentDoesNotExistExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidDeploymentIdException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidDeploymentIdExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedActionForDeploymentTypeException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(UnsupportedActionForDeploymentTypeExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-target': Type.Literal('CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PutLifecycleEventHookExecutionStatusInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
