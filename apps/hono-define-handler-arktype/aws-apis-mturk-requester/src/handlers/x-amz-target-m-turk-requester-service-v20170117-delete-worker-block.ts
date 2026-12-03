import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock',
  postXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
