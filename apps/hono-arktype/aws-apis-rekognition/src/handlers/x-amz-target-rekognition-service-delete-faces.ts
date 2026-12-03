import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteFacesRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDeleteFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteFaces',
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
      'x-amz-target': "'RekognitionService.DeleteFaces'",
    }),
  ),
  sValidator('json', DeleteFacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
