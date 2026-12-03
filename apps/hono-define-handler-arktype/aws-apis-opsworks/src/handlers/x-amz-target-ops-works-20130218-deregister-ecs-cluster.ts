import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeregisterEcsClusterHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeregisterEcsClusterHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster',
  postXAmzTargetOpsWorks20130218DeregisterEcsClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
