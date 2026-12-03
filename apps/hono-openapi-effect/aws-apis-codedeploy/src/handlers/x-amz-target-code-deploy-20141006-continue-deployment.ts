import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        description: 'DeploymentAlreadyCompletedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentAlreadyCompletedExceptionSchema)),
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
        description: 'DeploymentIsNotInReadyStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentIsNotInReadyStateExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UnsupportedActionForDeploymentTypeException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(UnsupportedActionForDeploymentTypeExceptionSchema),
            ),
          },
        },
      },
      '486': {
        description: 'InvalidDeploymentWaitTypeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentWaitTypeExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidDeploymentStatusException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentStatusExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.ContinueDeployment'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ContinueDeploymentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
