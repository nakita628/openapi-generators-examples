import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartCelebrityRecognitionRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStartCelebrityRecognitionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartCelebrityRecognition',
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
      'x-amz-target': "'RekognitionService.StartCelebrityRecognition'",
    }),
  ),
  sValidator('json', StartCelebrityRecognitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
