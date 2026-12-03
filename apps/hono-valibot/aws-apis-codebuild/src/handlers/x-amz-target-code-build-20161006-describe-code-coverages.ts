import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeCodeCoveragesInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006DescribeCodeCoveragesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DescribeCodeCoverages',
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
      'x-amz-target': v.literal('CodeBuild_20161006.DescribeCodeCoverages'),
    }),
  ),
  sValidator('json', DescribeCodeCoveragesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
