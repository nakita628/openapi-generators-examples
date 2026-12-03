import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeAffectedEntitiesRequestSchema } from '../components'

export const xAmzTargetAwsHealth20160804DescribeAffectedEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntities',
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
      'x-amz-target': v.literal('AWSHealth_20160804.DescribeAffectedEntities'),
    }),
  ),
  sValidator('json', DescribeAffectedEntitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
