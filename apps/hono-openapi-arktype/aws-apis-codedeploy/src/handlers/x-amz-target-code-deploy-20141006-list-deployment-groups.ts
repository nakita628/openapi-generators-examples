import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDeploymentGroupsOutputSchema,
  ListDeploymentGroupsInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListDeploymentGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentGroups',
  describeRoute({
    operationId: 'ListDeploymentGroups',
    description:
      'Lists the deployment groups for an application registered with the IAM user or Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDeploymentGroupsOutputSchema) } },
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
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodeDeploy_20141006.ListDeploymentGroups'",
    }),
  ),
  validator('json', ListDeploymentGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
