import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.PutManagedScalingPolicy'),
    }),
  ),
  validator('json', PutManagedScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
