import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RemoveAutoTerminationPolicyOutputSchema,
  RemoveAutoTerminationPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceRemoveAutoTerminationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
  describeRoute({
    operationId: 'RemoveAutoTerminationPolicy',
    description: 'Removes an auto-termination policy from an Amazon EMR cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RemoveAutoTerminationPolicyOutputSchema) },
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
      'x-amz-target': "'ElasticMapReduce.RemoveAutoTerminationPolicy'",
    }),
  ),
  validator('json', RemoveAutoTerminationPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
