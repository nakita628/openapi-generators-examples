import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteCallAnalyticsCategoryRequestSchema } from '../components'

export const xAmzTargetTranscribeDeleteCallAnalyticsCategoryHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory',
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
      'x-amz-target': "'Transcribe.DeleteCallAnalyticsCategory'",
    }),
  ),
  sValidator('json', DeleteCallAnalyticsCategoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
