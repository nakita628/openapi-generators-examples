import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StartTaskExecutionRequestSchema } from '../components'

export const xAmzTargetFmrsServiceStartTaskExecutionHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.StartTaskExecution',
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
      'x-amz-target': z.literal('FmrsService.StartTaskExecution'),
    }),
  ),
  sValidator('json', StartTaskExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
