import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeCommandsHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeCommandsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeCommands',
  postXAmzTargetOpsWorks20130218DescribeCommandsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
