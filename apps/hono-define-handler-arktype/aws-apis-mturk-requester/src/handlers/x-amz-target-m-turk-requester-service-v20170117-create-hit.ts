import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117CreateHITHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117CreateHitHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT',
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
