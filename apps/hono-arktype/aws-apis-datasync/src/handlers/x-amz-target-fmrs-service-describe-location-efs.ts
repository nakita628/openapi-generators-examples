import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeLocationEfsRequestSchema } from '../components'

export const xAmzTargetFmrsServiceDescribeLocationEfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationEfs',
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
      'x-amz-target': "'FmrsService.DescribeLocationEfs'",
    }),
  ),
  sValidator('json', DescribeLocationEfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
