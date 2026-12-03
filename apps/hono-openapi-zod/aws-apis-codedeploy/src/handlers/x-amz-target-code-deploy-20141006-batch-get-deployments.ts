import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeDeploy_20141006.BatchGetDeployments'),
    }),
  ),
  validator('json', BatchGetDeploymentsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
