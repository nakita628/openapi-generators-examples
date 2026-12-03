import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEndpointsMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
  sValidator('query', type({ 'MaxRecords?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeEndpoints'",
    }),
  ),
  sValidator('json', DescribeEndpointsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
