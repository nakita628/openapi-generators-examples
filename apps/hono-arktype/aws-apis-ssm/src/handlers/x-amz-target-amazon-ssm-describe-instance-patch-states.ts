import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeInstancePatchStatesRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDescribeInstancePatchStatesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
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
      'x-amz-target': "'AmazonSSM.DescribeInstancePatchStates'",
    }),
  ),
  sValidator('json', DescribeInstancePatchStatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
