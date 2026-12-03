import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.RemoveAutoTerminationPolicy'),
    }),
  ),
  validator('json', RemoveAutoTerminationPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
