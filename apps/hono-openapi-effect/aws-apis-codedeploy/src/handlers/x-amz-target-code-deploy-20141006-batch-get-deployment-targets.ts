import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(BatchGetDeploymentTargetsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidDeploymentIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentIdExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DeploymentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentIdRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DeploymentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DeploymentNotStartedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentNotStartedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DeploymentTargetIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentTargetIdRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidDeploymentTargetIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentTargetIdExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'DeploymentTargetDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentTargetDoesNotExistExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'DeploymentTargetListSizeExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentTargetListSizeExceededExceptionSchema),
            ),
          },
        },
      },
      '488': {
        description: 'InstanceDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceDoesNotExistExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.BatchGetDeploymentTargets'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchGetDeploymentTargetsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
