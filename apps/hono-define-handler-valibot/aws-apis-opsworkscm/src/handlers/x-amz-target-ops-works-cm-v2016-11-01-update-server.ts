import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101UpdateServerHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101UpdateServerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer',
  postXAmzTargetOpsWorksCMV20161101UpdateServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
