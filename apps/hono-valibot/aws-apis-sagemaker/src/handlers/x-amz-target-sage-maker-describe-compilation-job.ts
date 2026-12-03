import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeCompilationJobRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeCompilationJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeCompilationJob',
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
      'x-amz-target': v.literal('SageMaker.DescribeCompilationJob'),
    }),
  ),
  sValidator('json', DescribeCompilationJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
