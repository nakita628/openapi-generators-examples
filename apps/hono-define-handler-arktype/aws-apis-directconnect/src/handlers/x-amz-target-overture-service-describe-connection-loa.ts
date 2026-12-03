import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeConnectionLoaHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeConnectionLoaHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeConnectionLoa',
  postXAmzTargetOvertureServiceDescribeConnectionLoaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
