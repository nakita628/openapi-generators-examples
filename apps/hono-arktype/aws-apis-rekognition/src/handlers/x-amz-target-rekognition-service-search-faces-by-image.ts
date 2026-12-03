import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SearchFacesByImageRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceSearchFacesByImageHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.SearchFacesByImage',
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
      'x-amz-target': "'RekognitionService.SearchFacesByImage'",
    }),
  ),
  sValidator('json', SearchFacesByImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
