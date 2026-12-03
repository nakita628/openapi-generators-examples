import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeDocumentRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDescribeDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeDocument',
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
      'x-amz-target': v.literal('AmazonSSM.DescribeDocument'),
    }),
  ),
  sValidator('json', DescribeDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
