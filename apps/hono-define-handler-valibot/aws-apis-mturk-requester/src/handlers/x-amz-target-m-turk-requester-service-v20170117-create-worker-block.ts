import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
  postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
