import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StartLabelDetectionRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStartLabelDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartLabelDetection',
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
      'x-amz-target': z.literal('RekognitionService.StartLabelDetection'),
    }),
  ),
  sValidator('json', StartLabelDetectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
