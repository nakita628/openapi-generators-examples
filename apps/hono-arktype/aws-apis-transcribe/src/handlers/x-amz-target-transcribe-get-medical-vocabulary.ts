import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetMedicalVocabularyRequestSchema } from '../components'

export const xAmzTargetTranscribeGetMedicalVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetMedicalVocabulary',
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
      'x-amz-target': "'Transcribe.GetMedicalVocabulary'",
    }),
  ),
  sValidator('json', GetMedicalVocabularyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
