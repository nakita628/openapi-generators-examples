import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateVocabularyRequestSchema } from '../components'

export const xAmzTargetTranscribeCreateVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateVocabulary',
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
      'x-amz-target': "'Transcribe.CreateVocabulary'",
    }),
  ),
  sValidator('json', CreateVocabularyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
