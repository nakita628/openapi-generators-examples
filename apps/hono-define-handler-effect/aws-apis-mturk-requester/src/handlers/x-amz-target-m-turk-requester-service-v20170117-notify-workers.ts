import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117NotifyWorkersHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers',
  postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
