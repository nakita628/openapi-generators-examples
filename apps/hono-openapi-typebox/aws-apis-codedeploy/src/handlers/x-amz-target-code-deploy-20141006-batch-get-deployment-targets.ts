import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  BatchGetDeploymentTargetsOutputSchema,
  BatchGetDeploymentTargetsInputSchema,
  DeploymentNotStartedExceptionSchema,
  DeploymentTargetIdRequiredExceptionSchema,
  InvalidDeploymentTargetIdExceptionSchema,
  DeploymentTargetDoesNotExistExceptionSchema,
  DeploymentTargetListSizeExceededExceptionSchema,
  InstanceDoesNotExistExceptionSchema,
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

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentTargets',
  describeRoute({
    operationId: 'BatchGetDeploymentTargets',
    description:
      "<p> Returns an array of one or more targets associated with a deployment. This method works with all compute types and should be used instead of the deprecated <code>BatchGetDeploymentInstances</code>. The maximum number of targets that can be returned is 25.</p> <p> The type of targets returned depends on the deployment's compute platform or deployment method: </p> <ul> <li> <p> <b>EC2/On-premises</b>: Information about Amazon EC2 instance targets. </p> </li> <li> <p> <b>Lambda</b>: Information about Lambda functions targets. </p> </li> <li> <p> <b>Amazon ECS</b>: Information about Amazon ECS service targets. </p> </li> <li> <p> <b>CloudFormation</b>: Information about targets of blue/green deployments initiated by a CloudFormation stack update.</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BatchGetDeploymentTargetsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidDeploymentIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentIdExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DeploymentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentIdRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DeploymentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DeploymentNotStartedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentNotStartedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DeploymentTargetIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentTargetIdRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidDeploymentTargetIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentTargetIdExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'DeploymentTargetDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentTargetDoesNotExistExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'DeploymentTargetListSizeExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentTargetListSizeExceededExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InstanceDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstanceDoesNotExistExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.BatchGetDeploymentTargets'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(BatchGetDeploymentTargetsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
