import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListReviewableHiTsHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
  postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
