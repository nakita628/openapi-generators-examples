import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  DeploymentNotStartedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidInstanceStatusExceptionSchema,
  InvalidInstanceTypeExceptionSchema,
  InvalidDeploymentInstanceTypeExceptionSchema,
  ListDeploymentTargetsOutputSchema,
  ListDeploymentTargetsInputSchema,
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

export const xAmzTargetCodeDeploy20141006ListDeploymentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentTargets',
  describeRoute({
    operationId: 'ListDeploymentTargets',
    description: ' Returns an array of target IDs that are associated a deployment. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListDeploymentTargetsOutputSchema)),
          },
        },
      },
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
        description: 'DeploymentNotStartedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentNotStartedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidDeploymentIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentIdExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidInstanceStatusException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInstanceStatusExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidInstanceTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInstanceTypeExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidDeploymentInstanceTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentInstanceTypeExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.ListDeploymentTargets'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListDeploymentTargetsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
