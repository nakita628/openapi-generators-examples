import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListActivityTypesInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceListActivityTypesHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListActivityTypes',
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
      'x-amz-target': z.literal('SimpleWorkflowService.ListActivityTypes'),
    }),
  ),
  sValidator('json', ListActivityTypesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
