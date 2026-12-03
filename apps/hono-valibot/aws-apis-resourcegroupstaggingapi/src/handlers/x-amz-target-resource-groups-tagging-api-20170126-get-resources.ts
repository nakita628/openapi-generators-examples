import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetResourcesInputSchema } from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126GetResourcesHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources',
  sValidator(
    'query',
    v.partial(v.object({ ResourcesPerPage: v.string(), PaginationToken: v.string() })),
  ),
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
      'x-amz-target': v.literal('ResourceGroupsTaggingAPI_20170126.GetResources'),
    }),
  ),
  sValidator('json', GetResourcesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
