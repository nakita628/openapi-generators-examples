import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.PutAutoScalingPolicy'",
    }),
  ),
  validator('json', PutAutoScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
