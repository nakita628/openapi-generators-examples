import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ClearQuerySuggestionsRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceClearQuerySuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions',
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
      'x-amz-target': "'AWSKendraFrontendService.ClearQuerySuggestions'",
    }),
  ),
  sValidator('json', ClearQuerySuggestionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
