import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101CreateServerHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101CreateServerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer',
  postXAmzTargetOpsWorksCMV20161101CreateServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
