import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218RegisterEcsClusterHandler } from '../routes'

export const xAmzTargetOpsWorks20130218RegisterEcsClusterHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster',
  postXAmzTargetOpsWorks20130218RegisterEcsClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
