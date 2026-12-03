import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
    postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
