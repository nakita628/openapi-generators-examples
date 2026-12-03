import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101UpdateServerEngineAttributesHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes',
  postXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
