import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartFaceDetectionRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStartFaceDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartFaceDetection',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartFaceDetection'",
    }),
  ),
  sValidator('json', StartFaceDetectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
