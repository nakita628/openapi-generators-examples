import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateStreamProcessorRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceUpdateStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.UpdateStreamProcessor',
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
      'x-amz-target': "'RekognitionService.UpdateStreamProcessor'",
    }),
  ),
  sValidator('json', UpdateStreamProcessorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
