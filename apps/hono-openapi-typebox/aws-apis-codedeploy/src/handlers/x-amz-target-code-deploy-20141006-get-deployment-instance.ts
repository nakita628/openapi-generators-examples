import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInstanceNameExceptionSchema,
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InstanceIdRequiredExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  InvalidComputePlatformExceptionSchema,
  InstanceDoesNotExistExceptionSchema,
  GetDeploymentInstanceOutputSchema,
  GetDeploymentInstanceInputSchema,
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

export const xAmzTargetCodeDeploy20141006GetDeploymentInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentInstance',
  describeRoute({
    deprecated: true,
    operationId: 'GetDeploymentInstance',
    description: 'Gets information about an instance as part of a deployment.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetDeploymentInstanceOutputSchema)),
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
        description: 'InstanceIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstanceIdRequiredExceptionSchema)),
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
        description: 'InstanceDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstanceDoesNotExistExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidInstanceNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInstanceNameExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidComputePlatformExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.GetDeploymentInstance'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetDeploymentInstanceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
