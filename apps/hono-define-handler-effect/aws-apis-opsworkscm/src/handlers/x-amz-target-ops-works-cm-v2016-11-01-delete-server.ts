import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101DeleteServerHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101DeleteServerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer',
  postXAmzTargetOpsWorksCMV20161101DeleteServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
