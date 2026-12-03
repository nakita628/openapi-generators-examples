import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListReviewPolicyResultsForHITRequestSchema } from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHitHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT'",
      }),
    ),
    sValidator('json', ListReviewPolicyResultsForHITRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
