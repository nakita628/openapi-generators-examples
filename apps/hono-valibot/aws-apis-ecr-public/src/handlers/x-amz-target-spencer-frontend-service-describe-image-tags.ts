import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeImageTagsRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServiceDescribeImageTagsHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('SpencerFrontendService.DescribeImageTags'),
    }),
  ),
  sValidator('json', DescribeImageTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
