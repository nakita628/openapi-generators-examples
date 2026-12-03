import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218RegisterVolumeHandler } from '../routes'

export const xAmzTargetOpsWorks20130218RegisterVolumeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.RegisterVolume',
  postXAmzTargetOpsWorks20130218RegisterVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
