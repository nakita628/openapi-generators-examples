import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(BatchGetDeploymentsOutputSchema) } },
      },
      '480': {
        description: 'DeploymentIdRequiredException',
        content: { 'application/json': { schema: resolver(DeploymentIdRequiredExceptionSchema) } },
      },
      '481': {
        description: 'InvalidDeploymentIdException',
        content: { 'application/json': { schema: resolver(InvalidDeploymentIdExceptionSchema) } },
      },
      '482': {
        description: 'BatchLimitExceededException',
        content: { 'application/json': { schema: resolver(BatchLimitExceededExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('CodeDeploy_20141006.BatchGetDeployments'),
    }),
  ),
  validator('json', BatchGetDeploymentsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
