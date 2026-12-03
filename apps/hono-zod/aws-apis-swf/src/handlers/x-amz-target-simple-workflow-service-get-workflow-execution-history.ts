import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetWorkflowExecutionHistoryInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.GetWorkflowExecutionHistory',
  sValidator(
    'query',
    z.object({
      maximumPageSize: z.string().exactOptional(),
      nextPageToken: z.string().exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SimpleWorkflowService.GetWorkflowExecutionHistory'),
    }),
  ),
  sValidator('json', GetWorkflowExecutionHistoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
