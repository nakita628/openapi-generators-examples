import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetManagedScalingPolicyOutputSchema,
  GetManagedScalingPolicyInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceGetManagedScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
  describeRoute({
    operationId: 'GetManagedScalingPolicy',
    description: 'Fetches the attached managed scaling policy for an Amazon EMR cluster. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetManagedScalingPolicyOutputSchema) } },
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
      'x-amz-target': z.literal('ElasticMapReduce.GetManagedScalingPolicy'),
    }),
  ),
  validator('json', GetManagedScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
