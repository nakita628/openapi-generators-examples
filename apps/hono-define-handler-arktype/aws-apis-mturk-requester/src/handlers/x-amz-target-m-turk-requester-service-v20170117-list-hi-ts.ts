import { Hono } from 'hono'
import { postXAmzTargetMTurkRequesterServiceV20170117ListHITsHandler } from '../routes'

export const xAmzTargetMTurkRequesterServiceV20170117ListHiTsHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs',
  postXAmzTargetMTurkRequesterServiceV20170117ListHITsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
