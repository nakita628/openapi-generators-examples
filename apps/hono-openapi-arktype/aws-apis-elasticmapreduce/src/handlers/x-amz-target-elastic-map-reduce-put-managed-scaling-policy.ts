import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PutManagedScalingPolicyOutputSchema,
  PutManagedScalingPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReducePutManagedScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy',
  describeRoute({
    operationId: 'PutManagedScalingPolicy',
    description:
      'Creates or updates a managed scaling policy for an Amazon EMR cluster. The managed scaling policy defines the limits for resources, such as EC2 instances that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutManagedScalingPolicyOutputSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.PutManagedScalingPolicy'",
    }),
  ),
  validator('json', PutManagedScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
