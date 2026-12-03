import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeActivityInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsDescribeActivityHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeActivity',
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
      'x-amz-target': "'AWSStepFunctions.DescribeActivity'",
    }),
  ),
  sValidator('json', DescribeActivityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
