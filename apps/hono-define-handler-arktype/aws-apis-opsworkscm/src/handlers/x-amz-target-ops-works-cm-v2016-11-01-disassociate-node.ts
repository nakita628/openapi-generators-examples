import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101DisassociateNodeHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101DisassociateNodeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode',
  postXAmzTargetOpsWorksCMV20161101DisassociateNodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
