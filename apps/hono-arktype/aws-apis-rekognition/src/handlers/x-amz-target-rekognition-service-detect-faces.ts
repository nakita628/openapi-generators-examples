import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DetectFacesRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDetectFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectFaces',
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
      'x-amz-target': "'RekognitionService.DetectFaces'",
    }),
  ),
  sValidator('json', DetectFacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
