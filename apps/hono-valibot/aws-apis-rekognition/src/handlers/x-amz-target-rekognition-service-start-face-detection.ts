import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartFaceDetectionRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStartFaceDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartFaceDetection',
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
      'x-amz-target': v.literal('RekognitionService.StartFaceDetection'),
    }),
  ),
  sValidator('json', StartFaceDetectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
