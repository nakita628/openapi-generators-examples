import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RemoveManagedScalingPolicyOutputSchema,
  RemoveManagedScalingPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceRemoveManagedScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
  describeRoute({
    operationId: 'RemoveManagedScalingPolicy',
    description: ' Removes a managed scaling policy from a specified EMR cluster. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RemoveManagedScalingPolicyOutputSchema) },
        },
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
      'x-amz-target': v.literal('ElasticMapReduce.RemoveManagedScalingPolicy'),
    }),
  ),
  validator('json', RemoveManagedScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
