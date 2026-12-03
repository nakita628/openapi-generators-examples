import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeTaskRequestSchema } from '../components'

export const xAmzTargetFmrsServiceDescribeTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeTask',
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
      'x-amz-target': "'FmrsService.DescribeTask'",
    }),
  ),
  sValidator('json', DescribeTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
