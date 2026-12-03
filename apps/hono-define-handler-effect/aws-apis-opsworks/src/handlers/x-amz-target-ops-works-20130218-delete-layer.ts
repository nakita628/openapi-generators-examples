import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeleteLayerHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeleteLayerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeleteLayer',
  postXAmzTargetOpsWorks20130218DeleteLayerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
