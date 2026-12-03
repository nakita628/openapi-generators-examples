import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.RemoveManagedScalingPolicy'",
    }),
  ),
  validator('json', RemoveManagedScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
