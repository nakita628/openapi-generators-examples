import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeInterconnectsHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeInterconnectsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeInterconnects',
  postXAmzTargetOvertureServiceDescribeInterconnectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
