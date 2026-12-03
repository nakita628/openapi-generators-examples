import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(BatchGetDeploymentGroupsOutputSchema) } },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApplicationNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': { schema: resolver(InvalidApplicationNameExceptionSchema) },
        },
      },
      '482': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApplicationDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupNameRequiredExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentGroupNameExceptionSchema) },
        },
      },
      '485': {
        description: 'BatchLimitExceededException',
        content: { 'application/json': { schema: resolver(BatchLimitExceededExceptionSchema) } },
      },
      '486': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentConfigDoesNotExistExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.BatchGetDeploymentGroups'",
    }),
  ),
  validator('json', BatchGetDeploymentGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
