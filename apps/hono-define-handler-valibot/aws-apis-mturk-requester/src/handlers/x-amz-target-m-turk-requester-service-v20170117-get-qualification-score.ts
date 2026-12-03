import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
  postXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
