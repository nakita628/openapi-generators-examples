import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeLanguageModelRequestSchema } from '../components'

export const xAmzTargetTranscribeDescribeLanguageModelHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DescribeLanguageModel',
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
      'x-amz-target': "'Transcribe.DescribeLanguageModel'",
    }),
  ),
  sValidator('json', DescribeLanguageModelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
