import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  ContinueDeploymentInputSchema,
  DeploymentAlreadyCompletedExceptionSchema,
  DeploymentIsNotInReadyStateExceptionSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
  InvalidDeploymentWaitTypeExceptionSchema,
  InvalidDeploymentStatusExceptionSchema,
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

export const xAmzTargetCodeDeploy20141006ContinueDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ContinueDeployment',
  describeRoute({
    operationId: 'ContinueDeployment',
    description:
      'For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) ',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'DeploymentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentIdRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DeploymentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DeploymentAlreadyCompletedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentAlreadyCompletedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidDeploymentIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentIdExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DeploymentIsNotInReadyStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentIsNotInReadyStateExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UnsupportedActionForDeploymentTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedActionForDeploymentTypeExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidDeploymentWaitTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentWaitTypeExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidDeploymentStatusException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentStatusExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.ContinueDeployment'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ContinueDeploymentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
