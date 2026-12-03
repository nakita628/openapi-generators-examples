import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117DeleteHITHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117DeleteHitHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT',
  postXAmzTargetMTurkRequesterServiceV20170117DeleteHITHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
