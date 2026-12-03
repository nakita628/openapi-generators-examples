import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeParameterGroupsRequestSchema } from '../components'

export const xAmzTargetAmazonDaxv3DescribeParameterGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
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
      'x-amz-target': "'AmazonDAXV3.DescribeParameterGroups'",
    }),
  ),
  sValidator('json', DescribeParameterGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
