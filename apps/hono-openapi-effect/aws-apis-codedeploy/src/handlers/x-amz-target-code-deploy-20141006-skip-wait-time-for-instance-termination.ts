import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  DeploymentNotStartedExceptionSchema,
  DeploymentAlreadyCompletedExceptionSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
  SkipWaitTimeForInstanceTerminationInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeDeploy_20141006.SkipWaitTimeForInstanceTermination',
    describeRoute({
      deprecated: true,
      operationId: 'SkipWaitTimeForInstanceTermination',
      description:
        'In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete.',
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
              schema: resolver(
                Schema.toStandardSchemaV1(DeploymentAlreadyCompletedExceptionSchema),
              ),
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
          description: 'DeploymentNotStartedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentNotStartedExceptionSchema)),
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
          'x-amz-target': Schema.Literal('CodeDeploy_20141006.SkipWaitTimeForInstanceTermination'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SkipWaitTimeForInstanceTerminationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
