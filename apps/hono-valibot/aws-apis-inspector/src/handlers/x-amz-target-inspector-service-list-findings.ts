import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListFindingsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceListFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListFindings',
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
      'x-amz-target': v.literal('InspectorService.ListFindings'),
    }),
  ),
  sValidator('json', ListFindingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
