import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidDeploymentConfigNameExceptionSchema,
  DeploymentConfigNameRequiredExceptionSchema,
  DeleteDeploymentConfigInputSchema,
  DeploymentConfigInUseExceptionSchema,
  InvalidOperationExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006DeleteDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentConfig',
  describeRoute({
    operationId: 'DeleteDeploymentConfig',
    description:
      '<p>Deletes a deployment configuration.</p> <note> <p>A deployment configuration cannot be deleted if it is currently in use. Predefined configurations cannot be deleted.</p> </note>',
    responses: {
      '200': { description: 'Success' },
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
        description: 'DeploymentConfigInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentConfigInUseExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.DeleteDeploymentConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteDeploymentConfigInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
