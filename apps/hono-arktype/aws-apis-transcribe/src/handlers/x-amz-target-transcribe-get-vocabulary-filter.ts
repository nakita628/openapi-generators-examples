import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetVocabularyFilterRequestSchema } from '../components'

export const xAmzTargetTranscribeGetVocabularyFilterHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetVocabularyFilter',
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
      'x-amz-target': "'Transcribe.GetVocabularyFilter'",
    }),
  ),
  sValidator('json', GetVocabularyFilterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
