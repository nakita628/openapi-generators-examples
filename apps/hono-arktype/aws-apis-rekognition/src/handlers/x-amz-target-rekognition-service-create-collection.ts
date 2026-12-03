import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateCollectionRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceCreateCollectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateCollection',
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
      'x-amz-target': "'RekognitionService.CreateCollection'",
    }),
  ),
  sValidator('json', CreateCollectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
