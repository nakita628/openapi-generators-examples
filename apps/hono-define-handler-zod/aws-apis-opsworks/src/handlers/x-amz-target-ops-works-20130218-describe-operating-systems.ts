import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeOperatingSystemsHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeOperatingSystemsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems',
  postXAmzTargetOpsWorks20130218DescribeOperatingSystemsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
