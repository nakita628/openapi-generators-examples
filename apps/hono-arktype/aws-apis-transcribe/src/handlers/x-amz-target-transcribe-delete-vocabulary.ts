import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteVocabularyRequestSchema } from '../components'

export const xAmzTargetTranscribeDeleteVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteVocabulary',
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
      'x-amz-target': "'Transcribe.DeleteVocabulary'",
    }),
  ),
  sValidator('json', DeleteVocabularyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
