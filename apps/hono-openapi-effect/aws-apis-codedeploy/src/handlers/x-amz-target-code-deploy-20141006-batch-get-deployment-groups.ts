import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  BatchLimitExceededExceptionSchema,
  BatchGetDeploymentGroupsOutputSchema,
  BatchGetDeploymentGroupsInputSchema,
  DeploymentGroupNameRequiredExceptionSchema,
  InvalidDeploymentGroupNameExceptionSchema,
  DeploymentConfigDoesNotExistExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentGroups',
  describeRoute({
    operationId: 'BatchGetDeploymentGroups',
    description: 'Gets information about one or more deployment groups.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetDeploymentGroupsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentGroupNameRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentGroupNameExceptionSchema)),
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
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentConfigDoesNotExistExceptionSchema),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.BatchGetDeploymentGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchGetDeploymentGroupsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
