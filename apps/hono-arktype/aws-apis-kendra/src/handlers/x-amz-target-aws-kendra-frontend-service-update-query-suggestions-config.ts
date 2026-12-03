import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateQuerySuggestionsConfigRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceUpdateQuerySuggestionsConfigHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig',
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
        'x-amz-target': "'AWSKendraFrontendService.UpdateQuerySuggestionsConfig'",
      }),
    ),
    sValidator('json', UpdateQuerySuggestionsConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
