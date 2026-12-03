import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListTagsForResourceRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.ListTagsForResource',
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
      'x-amz-target': v.literal('SWBExternalService.ListTagsForResource'),
    }),
  ),
  sValidator('json', ListTagsForResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
