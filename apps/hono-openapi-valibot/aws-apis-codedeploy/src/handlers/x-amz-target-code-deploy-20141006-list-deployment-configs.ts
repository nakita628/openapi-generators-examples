import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('CodeDeploy_20141006.ListDeploymentConfigs'),
    }),
  ),
  validator('json', ListDeploymentConfigsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
