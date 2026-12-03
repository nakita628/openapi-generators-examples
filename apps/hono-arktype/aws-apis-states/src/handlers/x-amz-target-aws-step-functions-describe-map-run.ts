import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeMapRunInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsDescribeMapRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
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
      'x-amz-target': "'AWSStepFunctions.DescribeMapRun'",
    }),
  ),
  sValidator('json', DescribeMapRunInputSchema),
  (c) => { throw new Error('Not implemented') },
)
