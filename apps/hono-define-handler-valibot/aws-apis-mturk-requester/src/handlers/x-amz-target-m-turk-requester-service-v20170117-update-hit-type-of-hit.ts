import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117UpdateHitTypeOfHitHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
  postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
