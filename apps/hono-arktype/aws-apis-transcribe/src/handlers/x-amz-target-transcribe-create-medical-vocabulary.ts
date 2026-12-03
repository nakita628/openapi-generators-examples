import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateMedicalVocabularyRequestSchema } from '../components'

export const xAmzTargetTranscribeCreateMedicalVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateMedicalVocabulary',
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
      'x-amz-target': "'Transcribe.CreateMedicalVocabulary'",
    }),
  ),
  sValidator('json', CreateMedicalVocabularyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
