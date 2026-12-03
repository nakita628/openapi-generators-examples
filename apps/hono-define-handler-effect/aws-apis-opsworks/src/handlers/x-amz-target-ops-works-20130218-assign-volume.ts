import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218AssignVolumeHandler } from '../routes'

export const xAmzTargetOpsWorks20130218AssignVolumeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.AssignVolume',
  postXAmzTargetOpsWorks20130218AssignVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
