import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeploymentConfigDoesNotExistExceptionSchema,
  InvalidComputePlatformExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  DeploymentConfigNameRequiredExceptionSchema,
  GetDeploymentConfigOutputSchema,
  GetDeploymentConfigInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentConfig',
  describeRoute({
    operationId: 'GetDeploymentConfig',
    description: 'Gets information about a deployment configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetDeploymentConfigOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentConfigNameExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DeploymentConfigNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentConfigNameRequiredExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentConfigDoesNotExistExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidComputePlatformExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.GetDeploymentConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetDeploymentConfigInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
