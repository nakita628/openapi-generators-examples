import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHitHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
    postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
