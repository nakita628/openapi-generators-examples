import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateLogGroupRequestSchema } from '../components'

export const xAmzTargetLogs20140328CreateLogGroupHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.CreateLogGroup',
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
      'x-amz-target': z.literal('Logs_20140328.CreateLogGroup'),
    }),
  ),
  sValidator('json', CreateLogGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
