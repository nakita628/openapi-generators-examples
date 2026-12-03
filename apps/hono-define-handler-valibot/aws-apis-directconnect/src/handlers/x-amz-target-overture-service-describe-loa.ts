import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeLoaHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeLoaHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeLoa',
  postXAmzTargetOvertureServiceDescribeLoaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
