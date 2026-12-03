import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeInterconnectLoaHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeInterconnectLoaHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeInterconnectLoa',
  postXAmzTargetOvertureServiceDescribeInterconnectLoaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
