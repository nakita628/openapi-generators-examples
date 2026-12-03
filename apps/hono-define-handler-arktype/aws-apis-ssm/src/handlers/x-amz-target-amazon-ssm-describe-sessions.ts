import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeSessionsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeSessionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeSessions',
  postXAmzTargetAmazonSSMDescribeSessionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
