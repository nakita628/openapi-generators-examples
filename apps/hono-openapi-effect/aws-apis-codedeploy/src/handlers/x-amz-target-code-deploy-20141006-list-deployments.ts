import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListDeploymentsOutputSchema)),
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
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentGroupNameExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentGroupDoesNotExistExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentGroupNameRequiredExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidTimeRangeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTimeRangeExceptionSchema)),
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
      '488': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidExternalIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidExternalIdExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
  ),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.ListDeployments'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListDeploymentsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
