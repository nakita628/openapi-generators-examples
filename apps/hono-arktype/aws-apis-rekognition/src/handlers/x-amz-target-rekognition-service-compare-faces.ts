import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CompareFacesRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceCompareFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CompareFaces',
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
      'x-amz-target': "'RekognitionService.CompareFaces'",
    }),
  ),
  sValidator('json', CompareFacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
