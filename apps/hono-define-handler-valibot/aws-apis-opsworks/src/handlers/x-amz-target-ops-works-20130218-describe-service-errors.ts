import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeServiceErrorsHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeServiceErrorsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors',
  postXAmzTargetOpsWorks20130218DescribeServiceErrorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
