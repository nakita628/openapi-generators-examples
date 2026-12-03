import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateHitReviewStatusHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
  postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
