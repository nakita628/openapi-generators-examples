import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeUpdateDirectoryRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416DescribeUpdateDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory',
  sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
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
      'x-amz-target': v.literal('DirectoryService_20150416.DescribeUpdateDirectory'),
    }),
  ),
  sValidator('json', DescribeUpdateDirectoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
