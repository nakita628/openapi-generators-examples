import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHitHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
    postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
