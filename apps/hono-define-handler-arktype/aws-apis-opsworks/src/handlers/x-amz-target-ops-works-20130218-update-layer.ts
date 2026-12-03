import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateLayerHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateLayerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateLayer',
  postXAmzTargetOpsWorks20130218UpdateLayerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
