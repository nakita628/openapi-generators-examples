import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
    postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
