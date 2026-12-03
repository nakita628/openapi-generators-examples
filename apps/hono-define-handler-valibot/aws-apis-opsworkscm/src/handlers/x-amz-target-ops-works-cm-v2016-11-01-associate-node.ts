import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101AssociateNodeHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101AssociateNodeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode',
  postXAmzTargetOpsWorksCMV20161101AssociateNodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
