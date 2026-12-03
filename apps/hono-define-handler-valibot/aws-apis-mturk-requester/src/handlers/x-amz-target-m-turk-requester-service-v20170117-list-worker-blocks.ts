import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
  postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
