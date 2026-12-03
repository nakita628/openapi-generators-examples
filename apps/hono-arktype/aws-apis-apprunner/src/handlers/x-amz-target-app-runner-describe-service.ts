import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeServiceRequestSchema } from '../components'

export const xAmzTargetAppRunnerDescribeServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeService',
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
      'x-amz-target': "'AppRunner.DescribeService'",
    }),
  ),
  sValidator('json', DescribeServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
