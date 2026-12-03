import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeConditionalForwardersRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416DescribeConditionalForwardersHandler =
  new Hono().post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders',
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
        'x-amz-target': v.literal('DirectoryService_20150416.DescribeConditionalForwarders'),
      }),
    ),
    sValidator('json', DescribeConditionalForwardersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
