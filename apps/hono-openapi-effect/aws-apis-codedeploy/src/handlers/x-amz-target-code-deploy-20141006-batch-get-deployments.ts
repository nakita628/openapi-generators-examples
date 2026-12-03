import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BatchLimitExceededExceptionSchema,
  DeploymentIdRequiredExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  BatchGetDeploymentsOutputSchema,
  BatchGetDeploymentsInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeployments',
  describeRoute({
    operationId: 'BatchGetDeployments',
    description:
      'Gets information about one or more deployments. The maximum number of deployments that can be returned is 25.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetDeploymentsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'DeploymentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentIdRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidDeploymentIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentIdExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'BatchLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchLimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.BatchGetDeployments'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchGetDeploymentsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
