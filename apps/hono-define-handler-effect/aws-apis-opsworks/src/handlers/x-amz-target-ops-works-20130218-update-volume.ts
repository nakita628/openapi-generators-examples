import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateVolumeHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateVolumeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateVolume',
  postXAmzTargetOpsWorks20130218UpdateVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
