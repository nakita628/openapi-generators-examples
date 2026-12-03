import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeRouterConfigurationHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeRouterConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeRouterConfiguration',
  postXAmzTargetOvertureServiceDescribeRouterConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
