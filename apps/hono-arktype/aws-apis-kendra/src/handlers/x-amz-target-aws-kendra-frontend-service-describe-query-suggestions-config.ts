import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeQuerySuggestionsConfigRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDescribeQuerySuggestionsConfigHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig',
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
        'x-amz-target': "'AWSKendraFrontendService.DescribeQuerySuggestionsConfig'",
      }),
    ),
    sValidator('json', DescribeQuerySuggestionsConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
