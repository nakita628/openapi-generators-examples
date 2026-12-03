import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLanguageModelRequestSchema } from '../components'

export const xAmzTargetTranscribeCreateLanguageModelHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateLanguageModel',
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
      'x-amz-target': "'Transcribe.CreateLanguageModel'",
    }),
  ),
  sValidator('json', CreateLanguageModelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
