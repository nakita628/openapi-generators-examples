import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartContentModerationRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStartContentModerationHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartContentModeration',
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
      'x-amz-target': "'RekognitionService.StartContentModeration'",
    }),
  ),
  sValidator('json', StartContentModerationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
