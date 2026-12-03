import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117CreateHitTypeHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType',
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
