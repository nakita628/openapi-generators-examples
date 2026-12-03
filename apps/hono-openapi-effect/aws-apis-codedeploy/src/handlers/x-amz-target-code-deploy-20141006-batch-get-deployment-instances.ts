import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInstanceNameExceptionSchema,
  BatchLimitExceededExceptionSchema,
  BatchGetDeploymentInstancesOutputSchema,
  BatchGetDeploymentInstancesInputSchema,
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InstanceIdRequiredExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  InvalidComputePlatformExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentInstances',
  describeRoute({
    deprecated: true,
    operationId: 'BatchGetDeploymentInstances',
    description:
      '<note> <p> This method works, but is deprecated. Use <code>BatchGetDeploymentTargets</code> instead. </p> </note> <p> Returns an array of one or more instances associated with a deployment. This method works with EC2/On-premises and Lambda compute platforms. The newer <code>BatchGetDeploymentTargets</code> works with all compute platforms. The maximum number of instances that can be returned is 25.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetDeploymentInstancesOutputSchema)),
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
        description: 'DeploymentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InstanceIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceIdRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidDeploymentIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentIdExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidInstanceNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceNameExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'BatchLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.BatchGetDeploymentInstances'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchGetDeploymentInstancesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
