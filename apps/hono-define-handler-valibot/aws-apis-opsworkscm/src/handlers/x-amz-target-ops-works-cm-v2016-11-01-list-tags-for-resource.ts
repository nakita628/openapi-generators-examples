import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101ListTagsForResourceHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource',
  postXAmzTargetOpsWorksCMV20161101ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
