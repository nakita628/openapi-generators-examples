import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListClosedWorkflowExecutionsInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions',
  sValidator(
    'query',
    v.partial(v.object({ maximumPageSize: v.string(), nextPageToken: v.string() })),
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
      'x-amz-target': v.literal('SimpleWorkflowService.ListClosedWorkflowExecutions'),
    }),
  ),
  sValidator('json', ListClosedWorkflowExecutionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
