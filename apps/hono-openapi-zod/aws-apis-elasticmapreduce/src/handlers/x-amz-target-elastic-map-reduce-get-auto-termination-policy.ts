import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.GetAutoTerminationPolicy'),
    }),
  ),
  validator('json', GetAutoTerminationPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
