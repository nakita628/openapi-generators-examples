import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.RemoveAutoScalingPolicy'),
    }),
  ),
  validator('json', RemoveAutoScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
