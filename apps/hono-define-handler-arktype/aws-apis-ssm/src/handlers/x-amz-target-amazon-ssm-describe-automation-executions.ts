import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeAutomationExecutionsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeAutomationExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions',
  postXAmzTargetAmazonSSMDescribeAutomationExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
