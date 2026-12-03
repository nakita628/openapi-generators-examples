import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeVolumesHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeVolumesHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeVolumes',
  postXAmzTargetOpsWorks20130218DescribeVolumesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
