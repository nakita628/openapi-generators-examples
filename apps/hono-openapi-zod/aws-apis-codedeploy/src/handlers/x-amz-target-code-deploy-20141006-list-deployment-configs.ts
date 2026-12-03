import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidNextTokenExceptionSchema,
  ListDeploymentConfigsOutputSchema,
  ListDeploymentConfigsInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListDeploymentConfigsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentConfigs',
  describeRoute({
    operationId: 'ListDeploymentConfigs',
    description:
      'Lists the deployment configurations with the IAM user or Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDeploymentConfigsOutputSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', z.object({ nextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('CodeDeploy_20141006.ListDeploymentConfigs'),
    }),
  ),
  validator('json', ListDeploymentConfigsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
