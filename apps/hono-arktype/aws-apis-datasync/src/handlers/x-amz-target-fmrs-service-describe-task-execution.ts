import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeTaskExecutionRequestSchema } from '../components'

export const xAmzTargetFmrsServiceDescribeTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeTaskExecution',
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
      'x-amz-target': "'FmrsService.DescribeTaskExecution'",
    }),
  ),
  sValidator('json', DescribeTaskExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
