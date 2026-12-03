import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.RemoveAutoTerminationPolicy'),
    }),
  ),
  validator('json', RemoveAutoTerminationPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
