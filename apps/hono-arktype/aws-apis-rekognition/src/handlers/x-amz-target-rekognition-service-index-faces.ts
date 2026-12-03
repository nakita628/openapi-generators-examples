import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IndexFacesRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceIndexFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.IndexFaces',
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
      'x-amz-target': "'RekognitionService.IndexFaces'",
    }),
  ),
  sValidator('json', IndexFacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
