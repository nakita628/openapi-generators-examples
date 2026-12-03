import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeActivationsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeActivationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeActivations',
  postXAmzTargetAmazonSSMDescribeActivationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
