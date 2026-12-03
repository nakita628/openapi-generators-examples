import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101ExportServerEngineAttributeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
  postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
