import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteLanguageModelRequestSchema } from '../components'

export const xAmzTargetTranscribeDeleteLanguageModelHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteLanguageModel',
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
      'x-amz-target': "'Transcribe.DeleteLanguageModel'",
    }),
  ),
  sValidator('json', DeleteLanguageModelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
