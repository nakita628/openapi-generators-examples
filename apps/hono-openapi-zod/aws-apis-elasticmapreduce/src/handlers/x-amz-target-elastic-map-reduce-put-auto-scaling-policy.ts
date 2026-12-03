import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.PutAutoScalingPolicy'),
    }),
  ),
  validator('json', PutAutoScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
