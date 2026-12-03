import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeAutomationStepExecutionsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeAutomationStepExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
  postXAmzTargetAmazonSSMDescribeAutomationStepExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
