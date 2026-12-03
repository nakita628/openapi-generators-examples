import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.RemoveManagedScalingPolicy'),
    }),
  ),
  validator('json', RemoveManagedScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
