import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101RestoreServerHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101RestoreServerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer',
  postXAmzTargetOpsWorksCMV20161101RestoreServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
