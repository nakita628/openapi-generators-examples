import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeLocationNfsRequestSchema } from '../components'

export const xAmzTargetFmrsServiceDescribeLocationNfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationNfs',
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
      'x-amz-target': "'FmrsService.DescribeLocationNfs'",
    }),
  ),
  sValidator('json', DescribeLocationNfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
