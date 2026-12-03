import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeConnectionsOnInterconnectHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeConnectionsOnInterconnectHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect',
  postXAmzTargetOvertureServiceDescribeConnectionsOnInterconnectHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
