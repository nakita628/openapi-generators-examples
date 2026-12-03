import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117GetHITHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117GetHitHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT',
  postXAmzTargetMTurkRequesterServiceV20170117GetHITHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
