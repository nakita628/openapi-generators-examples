import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.RemoveAutoScalingPolicy'),
    }),
  ),
  validator('json', RemoveAutoScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
