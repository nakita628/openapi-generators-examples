import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218CreateLayerHandler } from '../routes'

export const xAmzTargetOpsWorks20130218CreateLayerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.CreateLayer',
  postXAmzTargetOpsWorks20130218CreateLayerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
