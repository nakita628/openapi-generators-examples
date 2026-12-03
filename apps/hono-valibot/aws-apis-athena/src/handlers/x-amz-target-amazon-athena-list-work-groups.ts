import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListWorkGroupsInputSchema } from '../components'

export const xAmzTargetAmazonAthenaListWorkGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
  sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonAthena.ListWorkGroups'),
    }),
  ),
  sValidator('json', ListWorkGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
