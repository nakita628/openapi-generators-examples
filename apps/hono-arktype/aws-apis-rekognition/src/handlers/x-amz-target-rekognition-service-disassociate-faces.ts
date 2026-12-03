import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateFacesRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceDisassociateFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DisassociateFaces',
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
      'x-amz-target': "'RekognitionService.DisassociateFaces'",
    }),
  ),
  sValidator('json', DisassociateFacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
