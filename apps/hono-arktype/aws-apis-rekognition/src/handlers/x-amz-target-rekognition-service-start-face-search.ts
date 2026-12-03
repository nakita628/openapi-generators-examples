import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartFaceSearchRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStartFaceSearchHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartFaceSearch',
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
      'x-amz-target': "'RekognitionService.StartFaceSearch'",
    }),
  ),
  sValidator('json', StartFaceSearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
