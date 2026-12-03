import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101TagResourceHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource',
  postXAmzTargetOpsWorksCMV20161101TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
