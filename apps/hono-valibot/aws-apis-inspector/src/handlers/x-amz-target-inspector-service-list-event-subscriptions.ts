import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListEventSubscriptionsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceListEventSubscriptionsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListEventSubscriptions',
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
      'x-amz-target': v.literal('InspectorService.ListEventSubscriptions'),
    }),
  ),
  sValidator('json', ListEventSubscriptionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
