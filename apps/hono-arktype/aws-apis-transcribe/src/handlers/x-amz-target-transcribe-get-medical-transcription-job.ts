import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetMedicalTranscriptionJobRequestSchema } from '../components'

export const xAmzTargetTranscribeGetMedicalTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob',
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
      'x-amz-target': "'Transcribe.GetMedicalTranscriptionJob'",
    }),
  ),
  sValidator('json', GetMedicalTranscriptionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
