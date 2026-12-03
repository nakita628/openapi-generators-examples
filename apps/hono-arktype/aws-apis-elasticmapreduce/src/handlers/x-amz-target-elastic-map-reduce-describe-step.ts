import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeStepInputSchema } from '../components'

export const xAmzTargetElasticMapReduceDescribeStepHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeStep',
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
      'x-amz-target': "'ElasticMapReduce.DescribeStep'",
    }),
  ),
  sValidator('json', DescribeStepInputSchema),
  (c) => { throw new Error('Not implemented') },
)
