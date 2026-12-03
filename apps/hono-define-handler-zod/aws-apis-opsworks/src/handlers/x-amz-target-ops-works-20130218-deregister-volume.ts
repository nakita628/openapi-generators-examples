import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeregisterVolumeHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeregisterVolumeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeregisterVolume',
  postXAmzTargetOpsWorks20130218DeregisterVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
