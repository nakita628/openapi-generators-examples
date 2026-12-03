import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeSecurityConfigurationInputSchema } from '../components'

export const xAmzTargetElasticMapReduceDescribeSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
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
      'x-amz-target': "'ElasticMapReduce.DescribeSecurityConfiguration'",
    }),
  ),
  sValidator('json', DescribeSecurityConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
