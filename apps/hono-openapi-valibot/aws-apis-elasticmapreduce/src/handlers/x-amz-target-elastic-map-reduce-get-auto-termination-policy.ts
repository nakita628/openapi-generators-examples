import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.GetAutoTerminationPolicy'),
    }),
  ),
  validator('json', GetAutoTerminationPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
