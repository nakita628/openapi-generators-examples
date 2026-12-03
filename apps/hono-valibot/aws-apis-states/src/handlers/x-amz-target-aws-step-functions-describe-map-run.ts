import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeMapRunInputSchema } from '../components'

export const xAmzTargetAwsStepFunctionsDescribeMapRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSStepFunctions.DescribeMapRun'),
    }),
  ),
  sValidator('json', DescribeMapRunInputSchema),
  (c) => { throw new Error('Not implemented') },
)
