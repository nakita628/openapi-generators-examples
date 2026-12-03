import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  DeploymentGroupNameRequiredExceptionSchema,
  InvalidDeploymentGroupNameExceptionSchema,
  InvalidDeploymentStatusExceptionSchema,
  DeploymentGroupDoesNotExistExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDeploymentsOutputSchema,
  ListDeploymentsInputSchema,
  InvalidTimeRangeExceptionSchema,
  InvalidExternalIdExceptionSchema,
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

export const xAmzTargetCodeDeploy20141006ListDeploymentsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeployments',
  describeRoute({
    operationId: 'ListDeployments',
    description:
      'Lists the deployments in a deployment group for an application registered with the IAM user or Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ListDeploymentsOutputSchema)) },
        },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentGroupNameExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupDoesNotExistExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupNameRequiredExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidTimeRangeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTimeRangeExceptionSchema)),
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
      '488': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidExternalIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidExternalIdExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ nextToken: Type.Optional(Type.String()) }))),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.ListDeployments'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListDeploymentsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
