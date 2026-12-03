import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(ListDeploymentsOutputSchema) } },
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
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentGroupNameExceptionSchema) },
        },
      },
      '484': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupDoesNotExistExceptionSchema) },
        },
      },
      '485': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupNameRequiredExceptionSchema) },
        },
      },
      '486': {
        description: 'InvalidTimeRangeException',
        content: { 'application/json': { schema: resolver(InvalidTimeRangeExceptionSchema) } },
      },
      '487': {
        description: 'InvalidDeploymentStatusException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentStatusExceptionSchema) },
        },
      },
      '488': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '489': {
        description: 'InvalidExternalIdException',
        content: { 'application/json': { schema: resolver(InvalidExternalIdExceptionSchema) } },
      },
      '490': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ nextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeDeploy_20141006.ListDeployments'),
    }),
  ),
  validator('json', ListDeploymentsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
