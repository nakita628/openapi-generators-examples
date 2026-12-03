import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListApplicationsRequestSchema } from '../components'

export const xAmzTargetEc2WindowsBarleyServiceListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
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
      'x-amz-target': v.literal('EC2WindowsBarleyService.ListApplications'),
    }),
  ),
  sValidator('json', ListApplicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
