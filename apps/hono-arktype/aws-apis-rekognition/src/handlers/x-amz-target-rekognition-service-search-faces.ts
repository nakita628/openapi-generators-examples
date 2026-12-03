import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SearchFacesRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceSearchFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.SearchFaces',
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
      'x-amz-target': "'RekognitionService.SearchFaces'",
    }),
  ),
  sValidator('json', SearchFacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
