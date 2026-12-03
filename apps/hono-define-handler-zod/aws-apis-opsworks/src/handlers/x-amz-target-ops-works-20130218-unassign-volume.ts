import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UnassignVolumeHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UnassignVolumeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UnassignVolume',
  postXAmzTargetOpsWorks20130218UnassignVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
