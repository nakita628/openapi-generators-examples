import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101UntagResourceHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource',
  postXAmzTargetOpsWorksCMV20161101UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
