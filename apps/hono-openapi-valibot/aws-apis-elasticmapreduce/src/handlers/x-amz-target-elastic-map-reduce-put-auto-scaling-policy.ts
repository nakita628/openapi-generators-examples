import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PutAutoScalingPolicyOutputSchema, PutAutoScalingPolicyInputSchema } from '../components'

export const xAmzTargetElasticMapReducePutAutoScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy',
  describeRoute({
    operationId: 'PutAutoScalingPolicy',
    description:
      'Creates or updates an automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutAutoScalingPolicyOutputSchema) } },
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
      'x-amz-target': v.literal('ElasticMapReduce.PutAutoScalingPolicy'),
    }),
  ),
  validator('json', PutAutoScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
