import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeInstanceAssociationsStatusRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDescribeInstanceAssociationsStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.DescribeInstanceAssociationsStatus'",
    }),
  ),
  sValidator('json', DescribeInstanceAssociationsStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
