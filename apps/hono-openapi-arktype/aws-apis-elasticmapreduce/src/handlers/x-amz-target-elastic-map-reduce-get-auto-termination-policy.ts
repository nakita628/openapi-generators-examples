import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GetAutoTerminationPolicyOutputSchema,
  GetAutoTerminationPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceGetAutoTerminationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
  describeRoute({
    operationId: 'GetAutoTerminationPolicy',
    description: 'Returns the auto-termination policy for an Amazon EMR cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetAutoTerminationPolicyOutputSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.GetAutoTerminationPolicy'",
    }),
  ),
  validator('json', GetAutoTerminationPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
