import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetVocabularyRequestSchema } from '../components'

export const xAmzTargetTranscribeGetVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetVocabulary',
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
      'x-amz-target': "'Transcribe.GetVocabulary'",
    }),
  ),
  sValidator('json', GetVocabularyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
