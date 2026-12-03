import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StartAccessLoggingInputSchema } from '../components'

export const xAmzTargetMediaStore20170901StartAccessLoggingHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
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
      'x-amz-target': z.literal('MediaStore_20170901.StartAccessLogging'),
    }),
  ),
  sValidator('json', StartAccessLoggingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
