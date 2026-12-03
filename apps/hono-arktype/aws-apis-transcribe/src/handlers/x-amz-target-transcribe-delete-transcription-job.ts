import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteTranscriptionJobRequestSchema } from '../components'

export const xAmzTargetTranscribeDeleteTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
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
      'x-amz-target': "'Transcribe.DeleteTranscriptionJob'",
    }),
  ),
  sValidator('json', DeleteTranscriptionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
