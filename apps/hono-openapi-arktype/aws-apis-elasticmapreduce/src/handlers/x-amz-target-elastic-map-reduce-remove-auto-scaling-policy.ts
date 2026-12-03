import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RemoveAutoScalingPolicyOutputSchema,
  RemoveAutoScalingPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
  describeRoute({
    operationId: 'RemoveAutoScalingPolicy',
    description:
      'Removes an automatic scaling policy from a specified instance group within an EMR cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RemoveAutoScalingPolicyOutputSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.RemoveAutoScalingPolicy'",
    }),
  ),
  validator('json', RemoveAutoScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
