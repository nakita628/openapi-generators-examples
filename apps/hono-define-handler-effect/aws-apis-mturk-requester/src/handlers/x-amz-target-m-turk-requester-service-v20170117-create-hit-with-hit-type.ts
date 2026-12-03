import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117CreateHitWithHitTypeHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType',
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
