import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StartPersonTrackingRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStartPersonTrackingHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartPersonTracking',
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
      'x-amz-target': z.literal('RekognitionService.StartPersonTracking'),
    }),
  ),
  sValidator('json', StartPersonTrackingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
