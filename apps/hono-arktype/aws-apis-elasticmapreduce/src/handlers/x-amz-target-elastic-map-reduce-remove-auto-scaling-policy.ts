import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RemoveAutoScalingPolicyInputSchema } from '../components'

export const xAmzTargetElasticMapReduceRemoveAutoScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.RemoveAutoScalingPolicy'",
    }),
  ),
  sValidator('json', RemoveAutoScalingPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
